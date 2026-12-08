package io.github.lucky7lee.daybible2u;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.Toast;

import androidx.annotation.NonNull;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

import java.io.IOException;
import java.io.InputStream;
import java.util.Locale;

public class MainActivity extends Activity {

    private static final String APP_START_URL = "https://appassets.androidplatform.net/assets/index.html";
    private static final int REQ_CAMERA_PERMISSION = 1001;
    private static final int REQ_FILE_CHOOSER = 1002;
    private static final int REQ_APP_UPDATE = 1003;
    private static final long INTERSTITIAL_COOLDOWN_MS = 60_000L; // 전면 광고 최소 60초 간격

    // =========================================================================
    // Google AdMob Production Ad Unit IDs (DayBible2U)
    // =========================================================================
    private static final String ADMOB_BANNER_UNIT_ID = "ca-app-pub-6785485516818041/2498517199";
    private static final String ADMOB_INTERSTITIAL_UNIT_ID = "ca-app-pub-6785485516818041/3620027176";
    private static final String ADMOB_REWARDED_UNIT_ID = "ca-app-pub-6785485516818041/6030568093";

    private WebView webView;
    private FrameLayout bannerContainer;
    private AdView bannerAdView;
    private InterstitialAd interstitialAd;
    private RewardedAd rewardedAd;
    private AppUpdateManager appUpdateManager;
    private boolean hasCheckedUpdateThisLaunch = false;
    private boolean isLoadingInterstitial = false;
    private boolean isLoadingRewarded = false;
    private long lastInterstitialShownAt = 0L;
    private long lastBackPressTime = 0L;

    // 카메라 런타임 권한 및 사진 파일 선택 콜백 보관
    private PermissionRequest pendingWebPermissionRequest = null;
    private ValueCallback<Uri[]> fileUploadCallback = null;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        try {
            requestWindowFeature(Window.FEATURE_NO_TITLE);
        } catch (Exception ignored) {
        }
        super.onCreate(savedInstanceState);

        try {
            Window window = getWindow();
            if (window != null) {
                window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                window.setStatusBarColor(Color.parseColor("#070B19"));
                window.setNavigationBarColor(Color.parseColor("#070B19"));
                window.getDecorView().setBackgroundColor(Color.parseColor("#070B19"));
            }
        } catch (Exception ignored) {
        }

        LinearLayout rootLayout = new LinearLayout(this);
        rootLayout.setOrientation(LinearLayout.VERTICAL);
        rootLayout.setBackgroundColor(Color.parseColor("#070B19"));
        rootLayout.setFitsSystemWindows(true);
        rootLayout.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        // 1. 상단 WebView (남은 공간 전체 차지)
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#070B19"));
        webView.setHorizontalScrollBarEnabled(false);
        webView.setVerticalScrollBarEnabled(false);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        // 두 손가락 확대(Pinch-to-Zoom) 지원 (화면 줌 버튼은 숨김)
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setTextZoom(100);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        // JS ↔ Android 네이티브 광고 브릿지 등록
        webView.addJavascriptInterface(new DayBibleBridge(), "DayBibleAndroid");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) {
                    return null;
                }
                Uri uri = request.getUrl();
                if ("appassets.androidplatform.net".equals(uri.getHost())) {
                    String path = uri.getPath();
                    if (path != null && path.startsWith("/assets/")) {
                        String assetPath = path.substring("/assets/".length());
                        if (assetPath.isEmpty()) {
                            assetPath = "index.html";
                        }
                        try {
                            InputStream is = getAssets().open(assetPath);
                            String mimeType = guessMimeType(assetPath);
                            String encoding = mimeType.startsWith("text/") || mimeType.contains("javascript") || mimeType.contains("json") || mimeType.contains("xml")
                                    ? "UTF-8" : null;
                            return new WebResourceResponse(mimeType, encoding, is);
                        } catch (IOException ignored) {
                        }
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return false;
                Uri uri = request.getUrl();
                String host = uri.getHost();
                if ("appassets.androidplatform.net".equals(host)) {
                    return false;
                }
                // 외부 링크(Google AI Studio, 개인정보처리방침 등)는 시스템 브라우저로 열기
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    startActivity(intent);
                    return true;
                } catch (Exception ignored) {
                    return false;
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            // 카메라 얼굴 스캔(getUserMedia) 권한 요청 처리
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    String[] resources = request.getResources();
                    boolean needsCamera = false;
                    for (String res : resources) {
                        if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(res)) {
                            needsCamera = true;
                            break;
                        }
                    }
                    if (!needsCamera) {
                        request.grant(resources);
                        return;
                    }
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M &&
                            checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                        pendingWebPermissionRequest = request;
                        requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_CAMERA_PERMISSION);
                    } else {
                        request.grant(resources);
                    }
                });
            }

            // 사진 파일 업로드(<input type="file">) 처리
            @Override
            public boolean onShowFileChooser(
                    WebView webView,
                    ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams fileChooserParams
            ) {
                if (fileUploadCallback != null) {
                    fileUploadCallback.onReceiveValue(null);
                }
                fileUploadCallback = filePathCallback;

                try {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("image/*");
                    startActivityForResult(Intent.createChooser(intent, "Select Photo"), REQ_FILE_CHOOSER);
                    return true;
                } catch (Exception e) {
                    fileUploadCallback = null;
                    return false;
                }
            }
        });

        LinearLayout.LayoutParams webParams = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1.0f
        );
        rootLayout.addView(webView, webParams);

        // 2. 하단 Google AdMob 고정 배너 컨테이너
        bannerContainer = new FrameLayout(this);
        bannerContainer.setBackgroundColor(Color.parseColor("#070B19"));
        LinearLayout.LayoutParams bannerParams = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        );
        rootLayout.addView(bannerContainer, bannerParams);

        setContentView(rootLayout);

        // 웹 앱 로드
        webView.loadUrl(APP_START_URL);

        // Google AdMob SDK 초기화 및 배너·전면 광고 로드
        initAdMob();

        // Google Play 공식 인앱 업데이트 자동 확인 (새 버전 출시 시 즉시 구글 플레이 업데이트 화면 표시)
        initAndCheckAppUpdate();
    }

    /**
     * Google Play In-App Updates (영구 반영):
     * 앱 실행 시 Google Play에 새 버전이 등록되어 있으면 공식 Google Play 업데이트 화면을 즉시 띄워
     * 사용자가 스토어에서 직접 검색할 필요 없이 바로 업데이트를 진행할 수 있도록 합니다.
     */
    private void initAndCheckAppUpdate() {
        if (hasCheckedUpdateThisLaunch) return;
        hasCheckedUpdateThisLaunch = true;
        try {
            appUpdateManager = AppUpdateManagerFactory.create(this);
            appUpdateManager.getAppUpdateInfo().addOnSuccessListener(appUpdateInfo -> {
                if (isFinishing() || isDestroyed()) return;
                if (appUpdateInfo.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE) {
                    if (appUpdateInfo.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE)) {
                        startImmediatePlayUpdate(appUpdateInfo);
                    } else {
                        // IMMEDIATE가 허용되지 않는 특수 환경에서는 구글 플레이 업데이트 페이지로 바로 안내
                        openPlayStoreUpdatePage();
                    }
                }
            });
        } catch (Exception ignored) {
            // Play 스토어가 없는 기기나 로컬 APK 테스트 환경에서도 안전하게 무시
        }
    }

    private void startImmediatePlayUpdate(AppUpdateInfo appUpdateInfo) {
        try {
            appUpdateManager.startUpdateFlowForResult(
                    appUpdateInfo,
                    this,
                    AppUpdateOptions.newBuilder(AppUpdateType.IMMEDIATE).build(),
                    REQ_APP_UPDATE
            );
        } catch (Exception ignored) {
            openPlayStoreUpdatePage();
        }
    }

    private void openPlayStoreUpdatePage() {
        try {
            Intent marketIntent = new Intent(
                    Intent.ACTION_VIEW,
                    Uri.parse("market://details?id=" + getPackageName())
            );
            marketIntent.setPackage("com.android.vending");
            startActivity(marketIntent);
        } catch (Exception e) {
            try {
                Intent webIntent = new Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://play.google.com/store/apps/details?id=" + getPackageName())
                );
                startActivity(webIntent);
            } catch (Exception ignored) {
            }
        }
    }

    private void initAdMob() {
        try {
            MobileAds.initialize(this, initializationStatus -> runOnUiThread(() -> {
                loadBannerAd();
                loadInterstitialAd();
                loadRewardedAd();
            }));
        } catch (Exception ignored) {
        }
    }

    private AdSize getAdaptiveBannerSize() {
        DisplayMetrics metrics = getResources().getDisplayMetrics();
        int adWidth = (int) (metrics.widthPixels / metrics.density);
        if (adWidth <= 0) adWidth = 320;
        return AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, adWidth);
    }

    private void loadBannerAd() {
        if (bannerContainer == null) return;
        try {
            bannerContainer.removeAllViews();
            bannerAdView = new AdView(this);
            bannerAdView.setAdUnitId(ADMOB_BANNER_UNIT_ID);
            bannerAdView.setAdSize(getAdaptiveBannerSize());

            FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT,
                    ViewGroup.LayoutParams.WRAP_CONTENT,
                    Gravity.CENTER
            );
            bannerContainer.addView(bannerAdView, lp);
            bannerAdView.loadAd(new AdRequest.Builder().build());
        } catch (Exception ignored) {
        }
    }

    private void loadInterstitialAd() {
        if (isLoadingInterstitial || interstitialAd != null) return;
        isLoadingInterstitial = true;
        try {
            AdRequest adRequest = new AdRequest.Builder().build();
            InterstitialAd.load(
                    this,
                    ADMOB_INTERSTITIAL_UNIT_ID,
                    adRequest,
                    new InterstitialAdLoadCallback() {
                        @Override
                        public void onAdLoaded(@NonNull InterstitialAd ad) {
                            interstitialAd = ad;
                            isLoadingInterstitial = false;
                        }

                        @Override
                        public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                            interstitialAd = null;
                            isLoadingInterstitial = false;
                        }
                    }
            );
        } catch (Exception ignored) {
            isLoadingInterstitial = false;
        }
    }

    private void showInterstitialIfReady() {
        runOnUiThread(() -> {
            long now = System.currentTimeMillis();
            if (now - lastInterstitialShownAt < INTERSTITIAL_COOLDOWN_MS) {
                return;
            }
            if (interstitialAd != null) {
                lastInterstitialShownAt = now;
                interstitialAd.setFullScreenContentCallback(new FullScreenContentCallback() {
                    @Override
                    public void onAdDismissedFullScreenContent() {
                        interstitialAd = null;
                        loadInterstitialAd();
                    }

                    @Override
                    public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                        interstitialAd = null;
                        loadInterstitialAd();
                    }
                });
                interstitialAd.show(MainActivity.this);
            } else {
                loadInterstitialAd();
            }
        });
    }

    private void loadRewardedAd() {
        if (isLoadingRewarded || rewardedAd != null) return;
        isLoadingRewarded = true;
        try {
            AdRequest adRequest = new AdRequest.Builder().build();
            RewardedAd.load(
                    this,
                    ADMOB_REWARDED_UNIT_ID,
                    adRequest,
                    new RewardedAdLoadCallback() {
                        @Override
                        public void onAdLoaded(@NonNull RewardedAd ad) {
                            rewardedAd = ad;
                            isLoadingRewarded = false;
                        }

                        @Override
                        public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                            rewardedAd = null;
                            isLoadingRewarded = false;
                        }
                    }
            );
        } catch (Exception ignored) {
            isLoadingRewarded = false;
        }
    }

    private void notifyWebReward(final boolean earned) {
        runOnUiThread(() -> {
            if (webView == null) return;
            String js = earned
                    ? "window.__onDayBibleRewardEarned && window.__onDayBibleRewardEarned();"
                    : "window.__onDayBibleRewardCancelled && window.__onDayBibleRewardCancelled();";
            webView.evaluateJavascript(js, null);
        });
    }

    private void showRewardedAd() {
        runOnUiThread(() -> {
            if (rewardedAd != null) {
                final boolean[] earnedFlag = {false};
                rewardedAd.setFullScreenContentCallback(new FullScreenContentCallback() {
                    @Override
                    public void onAdDismissedFullScreenContent() {
                        rewardedAd = null;
                        loadRewardedAd();
                        notifyWebReward(earnedFlag[0]);
                    }

                    @Override
                    public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                        rewardedAd = null;
                        loadRewardedAd();
                        notifyWebReward(true); // 광고 표시 실패 시 사용자 경험 보호를 위해 잠금 해제
                    }
                });
                rewardedAd.show(MainActivity.this, rewardItem -> {
                    earnedFlag[0] = true;
                });
            } else {
                // 광고가 아직 로드되지 않았거나 오프라인인 경우 재로드 시도 후 잠금 해제 폴백
                loadRewardedAd();
                notifyWebReward(true);
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_CAMERA_PERMISSION && pendingWebPermissionRequest != null) {
            PermissionRequest req = pendingWebPermissionRequest;
            pendingWebPermissionRequest = null;
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                req.grant(req.getResources());
            } else {
                req.deny();
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE_CHOOSER && fileUploadCallback != null) {
            Uri[] results = null;
            if (resultCode == Activity.RESULT_OK && data != null) {
                Uri uri = data.getData();
                if (uri != null) {
                    results = new Uri[]{uri};
                }
            }
            fileUploadCallback.onReceiveValue(results);
            fileUploadCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        long now = System.currentTimeMillis();
        if (now - lastBackPressTime < 2000) {
            super.onBackPressed();
        } else {
            lastBackPressTime = now;
            String deviceLang = Locale.getDefault().getLanguage().toLowerCase(Locale.US);
            String msg;
            if (deviceLang.startsWith("ko")) {
                msg = "한 번 더 누르면 앱이 종료됩니다.";
            } else if (deviceLang.startsWith("es")) {
                msg = "Pulsa atrás otra vez para salir.";
            } else if (deviceLang.startsWith("fr")) {
                msg = "Appuyez encore une fois pour quitter.";
            } else if (deviceLang.startsWith("ru")) {
                msg = "Нажмите ещё раз для выхода.";
            } else {
                msg = "Press back again to exit.";
            }
            Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onPause() {
        if (bannerAdView != null) bannerAdView.pause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (bannerAdView != null) bannerAdView.resume();
        // 진행 중이던 Google Play 즉시 업데이트가 백그라운드 전환으로 중단된 경우 자동 재개
        if (appUpdateManager != null) {
            try {
                appUpdateManager.getAppUpdateInfo().addOnSuccessListener(appUpdateInfo -> {
                    if (isFinishing() || isDestroyed()) return;
                    if (appUpdateInfo.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) {
                        startImmediatePlayUpdate(appUpdateInfo);
                    }
                });
            } catch (Exception ignored) {
            }
        }
    }

    @Override
    protected void onDestroy() {
        if (bannerAdView != null) bannerAdView.destroy();
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    private String guessMimeType(String path) {
        String lower = path.toLowerCase(Locale.US);
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".wasm")) return "application/wasm";
        if (lower.endsWith(".txt")) return "text/plain";
        return "application/octet-stream";
    }

    private class DayBibleBridge {
        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        @JavascriptInterface
        public void showInterstitial() {
            showInterstitialIfReady();
        }

        @JavascriptInterface
        public void showRewardedAd() {
            MainActivity.this.showRewardedAd();
        }
    }
}
