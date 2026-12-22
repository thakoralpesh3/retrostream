package com.retrostream.app;

import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import com.getcapacitor.BridgeWebViewClient;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {
    private View customView;
    private WebChromeClient.CustomViewCallback customViewCallback;
    private FrameLayout fullscreenContainer;
    private int originalSystemUiVisibility;
    private boolean ageGatePassedThisLaunch = false;

    private static final List<String> PREFERRED_EXTERNAL_BROWSERS = Arrays.asList(
        "com.android.chrome",
        "com.chrome.beta",
        "com.chrome.dev",
        "com.sec.android.app.sbrowser",
        "org.mozilla.firefox",
        "org.mozilla.fenix",
        "com.brave.browser",
        "com.microsoft.emmx",
        "com.opera.browser",
        "com.opera.mini.native",
        "com.duckduckgo.mobile.android",
        "com.vivaldi.browser",
        "com.kiwibrowser.browser",
        "org.chromium.chrome",
        "com.tcl.browser",
        "com.tv.browser.open",
        "com.amazon.cloud9"
    );

    private static final Set<String> EXCLUDED_INTERNAL_HANDLERS = new HashSet<>(Arrays.asList(
        "android",
        "com.android.htmlviewer",
        "com.google.android.webview",
        "com.android.webview",
        "com.google.android.googlequicksearchbox",
        "com.github.android"
    ));

    private String findExternalBrowserPackage(PackageManager pm) {
        String self = getPackageName();
        Set<String> appBrowsers = new HashSet<>();
        Intent browserCat = new Intent(Intent.ACTION_MAIN);
        browserCat.addCategory(Intent.CATEGORY_APP_BROWSER);
        List<ResolveInfo> browserList = pm.queryIntentActivities(browserCat, PackageManager.MATCH_ALL);
        for (ResolveInfo ri : browserList) {
            if (ri != null && ri.activityInfo != null) {
                String pkg = ri.activityInfo.packageName;
                if (pkg != null && !pkg.equals(self) && !EXCLUDED_INTERNAL_HANDLERS.contains(pkg)) {
                    appBrowsers.add(pkg);
                }
            }
        }

        Intent probe = new Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com"));
        probe.addCategory(Intent.CATEGORY_BROWSABLE);
        ResolveInfo best = pm.resolveActivity(probe, PackageManager.MATCH_DEFAULT_ONLY);
        if (best != null && best.activityInfo != null) {
            String pkg = best.activityInfo.packageName;
            if (pkg != null && !pkg.equals(self) && !EXCLUDED_INTERNAL_HANDLERS.contains(pkg)
                    && (appBrowsers.contains(pkg) || PREFERRED_EXTERNAL_BROWSERS.contains(pkg))) {
                return pkg;
            }
        }

        Set<String> viewHandlers = new HashSet<>();
        List<ResolveInfo> list = pm.queryIntentActivities(probe, PackageManager.MATCH_ALL);
        for (ResolveInfo ri : list) {
            if (ri != null && ri.activityInfo != null) {
                String pkg = ri.activityInfo.packageName;
                if (pkg != null && !pkg.equals(self) && !EXCLUDED_INTERNAL_HANDLERS.contains(pkg)) {
                    viewHandlers.add(pkg);
                }
            }
        }

        for (String pref : PREFERRED_EXTERNAL_BROWSERS) {
            if (appBrowsers.contains(pref) || viewHandlers.contains(pref)) {
                return pref;
            }
        }
        for (String pkg : appBrowsers) {
            if (viewHandlers.isEmpty() || viewHandlers.contains(pkg)) {
                return pkg;
            }
        }
        for (String pkg : viewHandlers) {
            return pkg;
        }
        return null;
    }

    public class RetroNativeBridge {
        @JavascriptInterface
        public String getAppInfo() {
            JSONObject obj = new JSONObject();
            try {
                PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
                obj.put("versionName", pi.versionName != null ? pi.versionName : "1.2.5");
                obj.put("versionCode", pi.getLongVersionCode());
                obj.put("packageName", getPackageName());
                obj.put("variant", "smartphone");
            } catch (Exception ignored) {}
            return obj.toString();
        }

        @JavascriptInterface
        public void enterFullscreenOrientation() {
            runOnUiThread(() -> {
                setImmersiveFullscreen(true);
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
            });
        }

        @JavascriptInterface
        public void exitFullscreenOrientation() {
            runOnUiThread(() -> {
                setImmersiveFullscreen(false);
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
            });
        }

        @JavascriptInterface
        public boolean openExternalUrl(String url) {
            if (url == null) return false;
            String trimmed = url.trim();
            if (!trimmed.startsWith("https://") && !trimmed.startsWith("http://")) return false;
            PackageManager pm = getPackageManager();
            String browserPkg = findExternalBrowserPackage(pm);
            final Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(trimmed));
            intent.addCategory(Intent.CATEGORY_BROWSABLE);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED);
            if (browserPkg != null) {
                intent.setPackage(browserPkg);
            }
            final boolean hasHandler = browserPkg != null || intent.resolveActivity(pm) != null;
            runOnUiThread(() -> {
                try {
                    startActivity(intent);
                } catch (Exception e) {
                    try {
                        Intent fallback = new Intent(Intent.ACTION_VIEW, Uri.parse(trimmed));
                        fallback.addCategory(Intent.CATEGORY_BROWSABLE);
                        Intent chooser = Intent.createChooser(fallback, "Download in external browser");
                        chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(chooser);
                    } catch (Exception ignored) {}
                }
            });
            return hasHandler;
        }

        @JavascriptInterface
        public void reloadPage() {
            runOnUiThread(() -> {
                WebView wv = getBridge().getWebView();
                if (wv != null) {
                    wv.stopLoading();
                    wv.reload();
                }
            });
        }

        @JavascriptInterface
        public void setAgeGatePassed(boolean passed) {
            ageGatePassedThisLaunch = passed;
        }

        @JavascriptInterface
        public boolean isAgeGatePassed() {
            return ageGatePassedThisLaunch;
        }

        @JavascriptInterface
        public void saveState(String key, String value) {
            if (key == null || key.trim().isEmpty()) return;
            getSharedPreferences("retrostream_prefs", MODE_PRIVATE)
                .edit()
                .putString(key, value != null ? value : "")
                .apply();
        }

        @JavascriptInterface
        public String loadState(String key) {
            if (key == null || key.trim().isEmpty()) return "";
            return getSharedPreferences("retrostream_prefs", MODE_PRIVATE)
                .getString(key, "");
        }
    }

    private void setImmersiveFullscreen(boolean enable) {
        View decor = getWindow().getDecorView();
        if (enable) {
            originalSystemUiVisibility = decor.getSystemUiVisibility();
            decor.setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            );
        } else {
            decor.setSystemUiVisibility(originalSystemUiVisibility);
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView wv = getBridge().getWebView();
        if (wv != null) {
            wv.setBackgroundColor(Color.parseColor("#030712"));
            wv.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_YES);
            WebSettings ws = wv.getSettings();
            ws.setMediaPlaybackRequiresUserGesture(false);
            ws.setDomStorageEnabled(true);
            ws.setJavaScriptEnabled(true);
            ws.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
            ws.setSupportMultipleWindows(false);
            ws.setJavaScriptCanOpenWindowsAutomatically(false);
            wv.setFocusable(true);
            wv.setFocusableInTouchMode(true);
            wv.addJavascriptInterface(new RetroNativeBridge(), "RetroNative");
            wv.requestFocus();

            wv.setDownloadListener((url, userAgent, contentDisposition, mimetype, contentLength) -> {
                new RetroNativeBridge().openExternalUrl(url);
            });

            wv.setWebViewClient(new BridgeWebViewClient(getBridge()) {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    if (request != null && request.isForMainFrame() && request.getUrl() != null) {
                        String u = request.getUrl().toString();
                        String lower = u.toLowerCase();
                        if (lower.endsWith(".apk") || lower.contains("github.com/") || lower.contains("githubusercontent.com/")) {
                            new RetroNativeBridge().openExternalUrl(u);
                            return true;
                        }
                    }
                    return super.shouldOverrideUrlLoading(view, request);
                }
            });

            wv.setWebChromeClient(new BridgeWebChromeClient(getBridge()) {
                @Override
                public void onShowCustomView(View view, CustomViewCallback callback) {
                    if (customView != null) {
                        onHideCustomView();
                    }
                    customView = view;
                    customViewCallback = callback;
                    ViewGroup decor = (ViewGroup) getWindow().getDecorView();
                    setImmersiveFullscreen(true);

                    fullscreenContainer = new FrameLayout(MainActivity.this);
                    fullscreenContainer.setBackgroundColor(Color.BLACK);
                    fullscreenContainer.setFocusable(true);
                    fullscreenContainer.setFocusableInTouchMode(true);
                    fullscreenContainer.addView(view, new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                    ));
                    decor.addView(fullscreenContainer, new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                    ));
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                    fullscreenContainer.requestFocus();
                }

                @Override
                public void onHideCustomView() {
                    if (customView == null) return;
                    ViewGroup decor = (ViewGroup) getWindow().getDecorView();
                    if (fullscreenContainer != null) {
                        decor.removeView(fullscreenContainer);
                        fullscreenContainer = null;
                    }
                    setImmersiveFullscreen(false);
                    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                    if (customViewCallback != null) {
                        customViewCallback.onCustomViewHidden();
                        customViewCallback = null;
                    }
                    customView = null;
                    WebView webView = getBridge().getWebView();
                    if (webView != null) webView.requestFocus();
                }
            });
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        WebView wv = getBridge().getWebView();
        if (wv != null && customView == null) {
            wv.requestFocus();
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        int code = event.getKeyCode();
        if (code == KeyEvent.KEYCODE_BACK && event.getAction() == KeyEvent.ACTION_UP) {
            if (customView != null) {
                WebView wv = getBridge().getWebView();
                if (wv != null && wv.getWebChromeClient() != null) {
                    wv.getWebChromeClient().onHideCustomView();
                }
                return true;
            }
            WebView wv = getBridge().getWebView();
            if (wv != null) {
                wv.evaluateJavascript("(function(){ return window.__retroHandleBack ? window.__retroHandleBack() : 'EXIT'; })();", val -> {
                    if (val == null || val.contains("EXIT")) {
                        runOnUiThread(() -> finish());
                    }
                });
                return true;
            }
        }
        if (event.getAction() == KeyEvent.ACTION_DOWN && (
                code == KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE ||
                code == KeyEvent.KEYCODE_MEDIA_PLAY ||
                code == KeyEvent.KEYCODE_MEDIA_PAUSE ||
                code == KeyEvent.KEYCODE_MEDIA_FAST_FORWARD ||
                code == KeyEvent.KEYCODE_MEDIA_REWIND ||
                code == KeyEvent.KEYCODE_MEDIA_NEXT ||
                code == KeyEvent.KEYCODE_MEDIA_PREVIOUS)) {
            WebView wv = getBridge().getWebView();
            if (wv != null) {
                wv.evaluateJavascript("window.__retroMediaKey && window.__retroMediaKey(" + code + ");", null);
                return true;
            }
        }
        return super.dispatchKeyEvent(event);
    }
}
