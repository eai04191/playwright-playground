import { test } from "@playwright/test";

// スクリーンショットを撮りたいWebページのURL
const TARGET_URL = "http://localhost:8080/function/";

// スクリーンショットを撮りたい要素のCSSセレクタ
const TARGET_SELECTOR = "section.function";

// テストしたいデバイスの画面サイズを定義
const defaultHeight = 1700;
const VIEWPORTS = {
    "560w": { width: 560, height: defaultHeight },
    "1000w": { width: 1000, height: defaultHeight },
    "1001w": { width: 1001, height: defaultHeight },
    "1440w": { width: 1440, height: defaultHeight },
    "1441w": { width: 1441, height: defaultHeight },
    "1920w": { width: 1920, height: defaultHeight },
};

// test.describeで処理をグループ化
test.describe(`レスポンシブデザインのスクリーンショット撮影`, () => {
    // for...inループで各デバイスを順番に処理
    for (const deviceName in VIEWPORTS) {
        test(`デバイス: ${deviceName} で撮影`, async ({ page }) => {
            // 指定した画面サイズに設定
            await page.setViewportSize(VIEWPORTS[deviceName]);

            // 指定したURLにアクセス
            await page.goto(TARGET_URL, { waitUntil: "domcontentloaded" });

            // 念のため少し待機
            await page.waitForTimeout(1000);

            // 指定した要素が画面に入るまでスクロール
            const targetElement = page.locator(TARGET_SELECTOR);
            await targetElement.scrollIntoViewIfNeeded();

            // スクリーンショットを撮影して保存
            await page.screenshot({
                path: `out/${deviceName}.png`,
                // fullPage: true,
            });
        });
    }
});
