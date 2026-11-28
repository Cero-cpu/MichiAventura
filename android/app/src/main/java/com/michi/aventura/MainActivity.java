package com.michi.aventura;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

/**
 * Michi Aventura: el juego (HTML/JS) corre dentro de un WebView a pantalla completa,
 * en horizontal, sin internet. El HTML vive en app/src/main/assets/index.html.
 */
public class MainActivity extends Activity {

    private static final String URL = "file:///android_asset/index.html";
    private WebView web;
    private AdsBridge ads;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setupWebView();
        immersive();
        // Android 13+: atrás (botón o gesto) llega por OnBackInvokedDispatcher.
        // Con targetSdk 36, onBackPressed() ya no se llama en Android 16.
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }
    }

    private void setupWebView() {
        web = new WebView(this);
        web.setBackgroundColor(0xFF0C1236);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);                 // guarda progreso, tienda y récord (localStorage)
        s.setMediaPlaybackRequiresUserGesture(false); // música y efectos (WebAudio)
        s.setAllowFileAccess(true);                   // assets del APK
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // el juego no navega fuera de los assets: los enlaces web (política, créditos)
                // se abren en el navegador del teléfono
                Uri u = request.getUrl();
                if (u.toString().startsWith("file:///android_asset/")) return false;
                String sc = u.getScheme();
                if ("https".equals(sc) || "http".equals(sc) || "mailto".equals(sc)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u));
                    } catch (ActivityNotFoundException ignored) { }
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // si el proceso del WebView muere, reinicia la actividad en vez de cerrar la app
                recreate();
                return true;
            }
        });

        // WebView a pantalla completa + capa encima para el banner de AdMob
        FrameLayout root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);
        ads = new AdsBridge(this, web, root);
        web.addJavascriptInterface(ads, "MichiAds");
        web.loadUrl(URL);
        ads.start();
    }

    /** Modo inmersivo: sin barras de sistema (deslizar desde el borde las muestra un momento). */
    @SuppressWarnings("deprecation")
    private void immersive() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
    }

    /**
     * Botón atrás: en el título sale de la app; en cualquier otra pantalla envía "Escape" al juego
     * (pausa en partida, "volver" en menús).
     */
    /** Android 12 o anterior (en 13+ se usa OnBackInvokedDispatcher, registrado en onCreate). */
    @Override
    @SuppressLint("GestureBackNavigation")
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        handleBack();
    }

    private void handleBack() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("(window.__infoOpen&&window.__infoOpen())?'esc':(typeof state!=='undefined'&&state==='title'&&!paused)?'exit':'esc'", value -> {
            if (value != null && value.contains("exit")) {
                finish();
            } else {
                web.evaluateJavascript(
                        "window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))", null);
            }
        });
    }

    @Override
    protected void onPause() {
        // pausa la partida y suspende la música ANTES de congelar el WebView
        web.evaluateJavascript("window.__michiHide&&window.__michiHide()", null);
        super.onPause();
        web.onPause();
        // OJO: NO usar web.pauseTimers(). Es global para TODOS los WebView de la app,
        // incluidos los de AdMob: al abrir un anuncio a pantalla completa esta actividad
        // pasa a onPause y el anuncio quedaba congelado (sin cuenta atrás ni botón X).
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.resumeTimers(); // por si una versión anterior los dejó pausados
        web.onResume();
        web.evaluateJavascript("window.__michiShow&&window.__michiShow()", null);
        immersive();
    }

    @Override
    protected void onDestroy() {
        if (ads != null) ads.destroy();
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
