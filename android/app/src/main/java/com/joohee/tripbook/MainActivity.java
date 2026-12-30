package com.joohee.tripbook;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/** 여행가계부 웹앱(GitHub Pages)을 그대로 여는 안드로이드 앱.
 *  앱 주소를 열기 때문에 웹앱을 고치면 APK를 다시 설치하지 않아도 새 버전이 들어온다.
 *  한 번 열면 서비스 워커가 저장해 두어 인터넷 없이도 열린다. */
public class MainActivity extends Activity {
    static final String HOME = "https://policegogo13-maker.github.io/tripbook/";
    static final String HOST = "policegogo13-maker.github.io";
    static final int PICK = 7;
    WebView web;
    ValueCallback<Uri[]> pending;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setAllowFileAccess(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setSupportMultipleWindows(false);
        s.setUserAgentString(s.getUserAgentString() + " TripbookAndroid/1.0");
        web.addJavascriptInterface(new Bridge(), "TripbookAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/tripbook")) return false;
                openOutside(u); return true;
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadData("<html><body style='font:18px sans-serif;padding:40px 24px;color:#333'><h2>인터넷에 연결해 주세요</h2><p>처음 한 번은 인터넷이 필요해요. 한 번 열고 나면 인터넷 없이도 쓸 수 있어요.</p><p><a href='" + HOME + "'>다시 열기</a></p></body></html>", "text/html; charset=utf-8", "utf-8");
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (pending != null) pending.onReceiveValue(null);
                pending = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                String[] acc = p.getAcceptTypes();
                boolean image = acc != null && acc.length > 0 && acc[0] != null && acc[0].startsWith("image");
                i.setType(image ? "image/*" : "*/*");
                try { startActivityForResult(Intent.createChooser(i, image ? "사진 고르기" : "파일 고르기"), PICK); }
                catch (ActivityNotFoundException e) { pending = null; return false; }
                return true;
            }
        });
        if (b != null) web.restoreState(b); else web.loadUrl(HOME);
    }

    void openOutside(Uri u) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
        catch (ActivityNotFoundException e) { Toast.makeText(this, "열 수 있는 앱이 없어요", Toast.LENGTH_SHORT).show(); }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        if (req == PICK && pending != null) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    ClipData c = data.getClipData(); r = new Uri[c.getItemCount()];
                    for (int k = 0; k < c.getItemCount(); k++) r[k] = c.getItemAt(k).getUri();
                } else if (data.getData() != null) r = new Uri[]{data.getData()};
            }
            pending.onReceiveValue(r); pending = null;
        } else super.onActivityResult(req, res, data);
    }

    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    /** 웹앱에서 부르는 기능: 파일 저장·공유, 복사 */
    class Bridge {
        @JavascriptInterface public void saveFile(String name, String mime, String b64) {
            final String safe = name.replaceAll("[\\\\/:*?\"<>|]", "_");
            try {
                byte[] data = Base64.decode(b64, Base64.DEFAULT);
                // 1) 다운로드 폴더에 저장
                boolean saved = false; Uri shareUri = null;
                try {
                    if (Build.VERSION.SDK_INT >= 29) {
                        ContentValues cv = new ContentValues();
                        cv.put(MediaStore.MediaColumns.DISPLAY_NAME, safe);
                        cv.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                        cv.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/여행가계부");
                        Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                        if (u != null) { try (OutputStream os = getContentResolver().openOutputStream(u)) { os.write(data); } saved = true; shareUri = u; }
                    } else {
                        File d = new File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "");
                        d.mkdirs(); try (FileOutputStream fo = new FileOutputStream(new File(d, safe))) { fo.write(data); } saved = true;
                    }
                } catch (Exception ignore) {}
                // 2) 카톡·드라이브 등으로 보낼 수 있게 공유 창 열기 (안드로이드 10 이상)
                final Uri share = shareUri;
                final boolean ok = saved;
                runOnUiThread(() -> {
                    Toast.makeText(MainActivity.this, ok ? "다운로드/여행가계부 폴더에 저장했어요" : "저장하지 못했어요", Toast.LENGTH_LONG).show();
                    if (share == null) return;
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType(mime); i.putExtra(Intent.EXTRA_STREAM, share);
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    try { startActivity(Intent.createChooser(i, safe + " 보내기")); } catch (Exception ignore) {}
                });
            } catch (Exception e) {
                runOnUiThread(() -> Toast.makeText(MainActivity.this, "저장하지 못했어요", Toast.LENGTH_SHORT).show());
            }
        }
        @JavascriptInterface public void copy(String text) {
            ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("여행가계부", text));
        }
        @JavascriptInterface public String version() { return "1.0"; }
    }
}
