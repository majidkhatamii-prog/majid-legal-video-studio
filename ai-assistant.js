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
  "<p>سناریو را فقط یک‌بار در کادر اصلی پایین وارد کن. عنوان ویدئو را در کادر عنوان بنویس. هر خط از سناریو یک صحنه می‌شود؛ خلاصه جداگانه‌ای لازم نیست بنویسی. این نسخه هنوز متن حقوقی را با هوش مصنوعی تولید نمی‌کند؛ متن واردشده را برای ساخت ویدئو به صحنه‌ها تقسیم می‌کند.</p>";
heading.insertAdjacentElement("afterend", guide);

// خلاصه‌های متنی روی تصویر حذف شده‌اند؛ تصویر هر صحنه بدون کادر خلاصه نمایش داده می‌شود.
window.drawLegalSceneOverlay = function () {};
})();