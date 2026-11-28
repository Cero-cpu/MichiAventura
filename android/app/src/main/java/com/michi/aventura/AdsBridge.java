package com.michi.aventura;

import android.app.Activity;
import android.os.SystemClock;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.FrameLayout;

import com.google.android.gms.ads.AdListener;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Anuncios de AdMob para el juego (que corre en un WebView).
 * El juego los usa desde JavaScript con el objeto global {@code MichiAds}.
 * Los IDs vienen de BuildConfig (ver app/build.gradle): en debug siempre son los de prueba de Google.
 */
final class AdsBridge {
    private static final String TAG = "MichiAds";

    private final Activity act;
    private final WebView web;
    private final FrameLayout root;
    private final ConsentInformation consent;
    private final AtomicBoolean started = new AtomicBoolean(false);

    private AdView banner;
    private boolean bannerWanted = false, bannerLoaded = false;
    private InterstitialAd interstitial;
    private RewardedAd rewarded;
    private boolean loadingInter = false, loadingReward = false;
    private long lastInterstitial = 0;
    private View cover; // capa negra sobre el juego mientras hay un anuncio a pantalla completa

    /** Tapa el juego con negro: la zona de la cámara/barras que el anuncio no cubre se ve negra y no el juego. */
    private void showCover() {
        if (cover == null) { cover = new View(act); cover.setBackgroundColor(0xFF000000); cover.setClickable(true); }
        if (cover.getParent() == null) root.addView(cover, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
    }
    private void hideCover() { if (cover != null && cover.getParent() != null) root.removeView(cover); }

    AdsBridge(Activity act, WebView web, FrameLayout root) {
        this.act = act;
        this.web = web;
        this.root = root;
        this.consent = UserMessagingPlatform.getConsentInformation(act);
    }

    /** Pide el consentimiento (UMP) si hace falta y luego arranca AdMob. */
    void start() {
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        consent.requestConsentInfoUpdate(act, params,
                () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(act, err -> {
                    if (err != null) Log.w(TAG, "consentimiento: " + err.getMessage());
                    initAds();
                }),
                err -> {
                    Log.w(TAG, "info de consentimiento: " + err.getMessage());
                    initAds();
                });
        // si ya hay consentimiento de una sesión anterior, no esperes
        initAds();
    }

    private void initAds() {
        if (!consent.canRequestAds() || !started.compareAndSet(false, true)) return;
        new Thread(() -> {
            // Público 13+ (incluye 13-15): solo anuncios con clasificación máxima PG, sin afectar a otras apps de la cuenta
            MobileAds.setRequestConfiguration(MobileAds.getRequestConfiguration().toBuilder()
                    .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_PG)
                    .build());
            MobileAds.initialize(act, s -> act.runOnUiThread(() -> {
                setupBanner();
                loadInterstitial();
                loadRewarded();
            }));
        }).start();
    }

    // ---------- banner (solo en la portada) ----------
    private void setupBanner() {
        banner = new AdView(act);
        banner.setAdSize(AdSize.BANNER); // 320x50: cabe bajo el menú sin tapar botones
        banner.setAdUnitId(BuildConfig.ADMOB_BANNER_ID);
        banner.setVisibility(View.GONE);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT,
                Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        root.addView(banner, lp);
        banner.setAdListener(new AdListener() {
            @Override public void onAdLoaded() { bannerLoaded = true; applyBanner(); }
            @Override public void onAdFailedToLoad(LoadAdError e) { bannerLoaded = false; applyBanner(); }
        });
        banner.loadAd(new AdRequest.Builder().build());
    }

    private void applyBanner() {
        if (banner != null) banner.setVisibility(bannerWanted && bannerLoaded ? View.VISIBLE : View.GONE);
    }

    // ---------- intersticial ----------
    private void loadInterstitial() {
        if (loadingInter || interstitial != null || !consent.canRequestAds()) return;
        loadingInter = true;
        InterstitialAd.load(act, BuildConfig.ADMOB_INTERSTITIAL_ID, new AdRequest.Builder().build(),
                new InterstitialAdLoadCallback() {
                    @Override public void onAdLoaded(InterstitialAd ad) { interstitial = ad; loadingInter = false; }
                    @Override public void onAdFailedToLoad(LoadAdError e) { interstitial = null; loadingInter = false; }
                });
    }

    // ---------- bonificado ----------
    private void loadRewarded() {
        if (loadingReward || rewarded != null || !consent.canRequestAds()) return;
        loadingReward = true;
        RewardedAd.load(act, BuildConfig.ADMOB_REWARDED_ID, new AdRequest.Builder().build(),
                new RewardedAdLoadCallback() {
                    @Override public void onAdLoaded(RewardedAd ad) { rewarded = ad; loadingReward = false; }
                    @Override public void onAdFailedToLoad(LoadAdError e) { rewarded = null; loadingReward = false; }
                });
    }

    private void js(String code) {
        act.runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    void destroy() {
        if (banner != null) banner.destroy();
    }

    // ================= API para JavaScript =================

    @JavascriptInterface
    public void setBanner(boolean show) {
        act.runOnUiThread(() -> { bannerWanted = show; applyBanner(); });
    }

    @JavascriptInterface
    public boolean rewardedReady() { return rewarded != null; }

    /** Muestra un intersticial si hay uno cargado y pasaron al menos {@code minGapSec} segundos. */
    @JavascriptInterface
    public void showInterstitial(int minGapSec) {
        act.runOnUiThread(() -> {
            long now = SystemClock.elapsedRealtime();
            if (interstitial == null || now - lastInterstitial < minGapSec * 1000L) { loadInterstitial(); return; }
            InterstitialAd ad = interstitial;
            interstitial = null;
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override public void onAdDismissedFullScreenContent() { hideCover(); loadInterstitial(); }
                @Override public void onAdFailedToShowFullScreenContent(com.google.android.gms.ads.AdError e) { hideCover(); loadInterstitial(); }
            });
            lastInterstitial = now;
            ad.setImmersiveMode(true); // sin barras del sistema (pantalla completa real)
            showCover();
            ad.show(act);
        });
    }

    /** Muestra un bonificado; al cerrar llama a window.__adReward(tag, ganó). */
    @JavascriptInterface
    public void showRewarded(String tag) {
        final String t = tag == null ? "" : tag.replaceAll("[^a-zA-Z0-9_]", "");
        act.runOnUiThread(() -> {
            if (rewarded == null) { loadRewarded(); js("window.__adReward&&__adReward('" + t + "',false)"); return; }
            RewardedAd ad = rewarded;
            rewarded = null;
            final boolean[] earned = {false};
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override public void onAdDismissedFullScreenContent() {
                    hideCover();
                    js("window.__adReward&&__adReward('" + t + "'," + earned[0] + ")");
                    loadRewarded();
                }
                @Override public void onAdFailedToShowFullScreenContent(com.google.android.gms.ads.AdError e) {
                    hideCover();
                    js("window.__adReward&&__adReward('" + t + "',false)");
                    loadRewarded();
                }
            });
            ad.setImmersiveMode(true);
            showCover();
            ad.show(act, item -> earned[0] = true);
        });
    }

    @JavascriptInterface
    public boolean privacyOptionsRequired() {
        return consent.getPrivacyOptionsRequirementStatus()
                == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
    }

    /** Formulario para que el usuario cambie su consentimiento (obligatorio en la UE). */
    @JavascriptInterface
    public void showPrivacyOptions() {
        act.runOnUiThread(() -> UserMessagingPlatform.showPrivacyOptionsForm(act, err -> {
            if (err != null) Log.w(TAG, "opciones de privacidad: " + err.getMessage());
        }));
    }
}
