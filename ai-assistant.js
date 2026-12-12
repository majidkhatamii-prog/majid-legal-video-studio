(() => {
"use strict";
if (window.__majidAiStudioGuideV1) return;
window.__majidAiStudioGuideV1 = true;

const root = document.querySelector("main .panel:first-child");
const heading = root && root.querySelector("h2");
if (!root || !heading) return;

const style = document.createElement("style");
style.textContent = [
  "#aiWriter{border:1px solid #d9cba9;background:#fbf8f0;border-radius:12px;padding:12px 14px;margin:12px 0}",
  "#aiWriter h3{font-size:13px;color:#172b4b;margin:0 0 5px}",
  "#aiWriter p{font-size:12px;line-height:1.9;color:#657184;margin:0}"
].join("");
document.head.append(style);

const guide = document.createElement("section");
guide.id = "aiWriter";
guide.innerHTML =
  "<h3>روش ورود سناریو</h3>" +
  "<p>اگر متن خام پرونده داری، ابتدا آن را برای تبدیل به روایت حقوقی جذاب و دقیق در ChatGPT آماده کن؛ سپس روایت نهایی را در کادر سناریو قرار بده. هر خط یک صحنه می‌شود. عنوان و موضوع پیشنهادی هر اسلاید در فهرست تصاویر نمایش داده می‌شود و قابل ویرایش است. این نسخه بدون API نمی‌تواند خودش داخل سایت داستان حقوقی تولید کند.</p>";
heading.insertAdjacentElement("afterend", guide);

// خلاصه‌های متنی روی تصویر حذف شده‌اند؛ تصویر هر صحنه بدون کادر خلاصه نمایش داده می‌شود.
window.drawLegalSceneOverlay = function () {};
})();