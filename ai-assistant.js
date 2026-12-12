(() => {
"use strict";
if (window.__majidAiStudioGuideV2) return;
window.__majidAiStudioGuideV2 = true;

const root = document.querySelector("main .panel:first-child");
const heading = root && root.querySelector("h2");
const script = document.getElementById("script");
if (!root || !heading || !script) return;

const style = document.createElement("style");
style.textContent = `
#legalStoryStudio{border:1px solid #d8c69e;background:linear-gradient(145deg,#fbf8f0,#fff);border-radius:15px;padding:15px;margin:14px 0 18px}
#legalStoryStudio h3{font-size:15px;color:#172b4b;margin:0 0 5px}
#legalStoryStudio .story-intro{font-size:12px;line-height:2;color:#657184;margin:0 0 10px}
#legalStoryStudio .story-modes{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}
#legalStoryStudio button{margin:0;padding:9px 12px;font-size:12px}
#legalStoryStudio button.story-active{background:linear-gradient(135deg,#176447,#21815b);color:white}
#legalStoryStudio .story-pane{padding:10px;border:1px solid #e8e0d1;background:#fff;border-radius:11px;margin-top:8px}
#legalStoryStudio textarea{min-height:145px;font-size:13px;line-height:2}
#legalStoryStudio .story-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
#legalStoryStudio .story-status{font-size:11px;line-height:1.9;color:#526174;margin:8px 0 0;min-height:20px}
#legalStoryStudio .story-note{font-size:11px;line-height:1.9;background:#f5f0e4;border-right:3px solid #c7a45e;padding:8px 10px;border-radius:7px;margin-top:9px;color:#62563f}
#legalStoryStudio[hidden],#legalStoryStudio [hidden]{display:none!important}
`;
document.head.append(style);

const box = document.createElement("section");
box.id = "legalStoryStudio";
box.innerHTML = `
  <h3>استودیوی داستان‌سازی حقوقی</h3>
  <p class="story-intro">متن خام پرونده را بده تا بر اساس واقعیت‌های آن، روایت حقوقی جذاب و مناسب ریلز آماده کنی؛ یا اگر داستان آماده داری، مستقیم از حالت دستی استفاده کن.</p>
  <div class="story-modes">
    <button type="button" class="story-active" id="storyModeAI">روایت‌سازی از پرونده</button>
    <button type="button" class="alt" id="storyModeManual">ورود دستی داستان</button>
  </div>
  <div id="storyAIPane" class="story-pane">
    <label for="rawLegalCase">متن خام پرونده / شرح اتفاقات</label>
    <textarea id="rawLegalCase" placeholder="اتفاقات پرونده را با جزئیاتی که می‌دانی بنویس؛ چه کسی چه کاری کرد، اختلاف از کجا شروع شد و نتیجه یا وضعیت پرونده چیست؟"></textarea>
    <div class="story-actions">
      <button type="button" id="copyLegalStoryPrompt">آماده‌سازی دستور روایت‌سازی</button>
      <button type="button" class="alt" id="openChatGPTStory">بازکردن ChatGPT</button>
    </div>
    <label for="legalStoryResult">روایت نهایی تولیدشده</label>
    <textarea id="legalStoryResult" placeholder="روایتی را که در ChatGPT آماده شد، اینجا بچسبان؛ سپس آن را به سناریوی ویدئو منتقل کن."></textarea>
    <div class="story-actions">
      <button type="button" id="useLegalStory">انتقال روایت به سناریوی ویدئو</button>
      <button type="button" class="alt" id="copyLegalStoryResult">کپی روایت</button>
    </div>
    <p class="story-status" id="legalStoryStatus" role="status" aria-live="polite"></p>
    <div class="story-note">نکته شفاف: چون سایت به API هوش مصنوعی متصل نیست، تولید متن داخل خود سایت به‌صورت خودکار ممکن نیست. این بخش متن پرونده و دستور حرفه‌ای را آماده و به ChatGPT منتقل می‌کند؛ بعد روایت نهایی را اینجا وارد می‌کنی. هیچ هزینه یا کلید API لازم نیست.</div>
  </div>
  <div id="storyManualPane" class="story-pane" hidden>
    <p class="story-intro">در حالت دستی، سناریوی آماده را در کادر اصلی «سناریو» وارد کن. این بخش فقط حالت دستی را فعال می‌کند و متن تو را تغییر نمی‌دهد.</p>
    <button type="button" id="activateManualStory">رفتن به کادر سناریو</button>
  </div>
`;
heading.insertAdjacentElement("afterend", box);

const $ = id => document.getElementById(id);
const status = message => { $("legalStoryStatus").textContent = message; };
const promptText = () => {
  const facts = $("rawLegalCase").value.trim();
  if (!facts) return "";
  return `تو نویسنده و تحلیلگر روایت‌های حقوقی ایران هستی. وظیفه‌ات تبدیل شرح خام یک پرونده به یک روایت داستانی جذاب برای ویدئوی حقوقی کوتاه (حداکثر ۹۰ ثانیه) است.

قواعد الزامی:
۱) فقط از واقعیت‌هایی استفاده کن که در متن پرونده آمده‌اند. هیچ شخص، گفت‌وگو، مدرک، تاریخ، مبلغ، ماده قانونی، رأی یا نتیجه‌ای را جعل نکن.
۲) اگر جزئیات مهمی نامعلوم است، آن را حدس نزن؛ روایت را طوری بنویس که آن خلأ را پنهان نکند و در پایان جداگانه موارد مبهم را فهرست کن.
۳) بین «واقعیت پرونده»، «ادعای یکی از طرفین» و «تحلیل حقوقی» تفاوت روشن بگذار. ادعا را واقعیت قطعی معرفی نکن.
۴) قبل از داستان، مسئله حقوقی اصلی و ترتیب زمانی اتفاقات را در ذهن مرتب کن؛ در خروجی فقط روایت نهایی و نکات ضروری را ارائه بده.
۵) شروع باید در چند ثانیه اول توجه مخاطب را جلب کند؛ سپس شخصیت‌ها و تعارض را روشن کن، اتفاقات را با ریتم طبیعی پیش ببر و به نقطه اوج و پایان‌بندی معنادار برس.
۶) لحن فارسی روان، محاوره‌ایِ محترمانه و قابل فهم برای عموم باشد؛ از عبارت‌های کلیشه‌ای، تکرار، شعار و توضیح طولانی قانون پرهیز کن.
۷) دقت حقوقی بر جذابیت مقدم است. اگر نتیجه پرونده یا حکم قانونی در متن نیست، پایان قطعی نساز.
۸) متن نهایی را به صحنه‌های تصویری کوتاه تقسیم کن؛ هر صحنه در یک خط مستقل باشد. برای هر صحنه، موضوع دقیق تصویر را نیز در یک فهرست جداگانه پیشنهاد بده.
۹) زمان تقریبی روایت حداکثر ۹۰ ثانیه باشد. در پایان، در صورت تناسب، یک دعوت کوتاه به مطالعه بیشتر اضافه کن.

ساختار خروجی:
الف) عنوان جذاب و غیرگمراه‌کننده
ب) روایت نهایی آماده گویندگی، هر صحنه در یک خط
ج) موضوع دقیق تصویر هر صحنه، به ترتیب
د) نکات حقوقی یا اطلاعات مبهمی که نباید بدون بررسی قطعی بیان شوند

شرح پرونده:
${facts}`;
};

$("storyModeAI").addEventListener("click", () => {
  $("storyAIPane").hidden = false; $("storyManualPane").hidden = true;
  $("storyModeAI").classList.add("story-active"); $("storyModeManual").classList.remove("story-active");
});
$("storyModeManual").addEventListener("click", () => {
  $("storyAIPane").hidden = true; $("storyManualPane").hidden = false;
  $("storyModeManual").classList.add("story-active"); $("storyModeAI").classList.remove("story-active");
});
$("activateManualStory").addEventListener("click", () => {
  script.scrollIntoView({behavior:"smooth",block:"center"}); script.focus();
  status("حالت دستی فعال است؛ داستان را در کادر سناریو وارد کن.");
});
$("copyLegalStoryPrompt").addEventListener("click", async () => {
  const prompt = promptText();
  if (!prompt) { status("ابتدا شرح پرونده را وارد کن."); return; }
  try {
    await navigator.clipboard.writeText(prompt);
    status("شرح پرونده و دستور حرفه‌ای روایت‌سازی کپی شد. حالا ChatGPT را باز کن و متن را در آنجا بچسبان.");
  } catch (error) {
    $("legalStoryResult").value = prompt;
    status("دسترسی کپی خودکار ممکن نشد؛ دستور آماده‌شده موقتاً در کادر روایت قرار گرفت تا آن را دستی کپی کنی.");
  }
});
$("openChatGPTStory").addEventListener("click", () => {
  const prompt = promptText();
  if (!prompt) { status("ابتدا شرح پرونده را وارد کن."); return; }
  window.open("https://chatgpt.com/", "_blank", "noopener");
  status("ChatGPT در تب جدا باز شد. اگر هنوز دستور را کپی نکرده‌ای، ابتدا روی «آماده‌سازی دستور روایت‌سازی» بزن؛ سپس متن را در ChatGPT بچسبان.");
});
$("useLegalStory").addEventListener("click", () => {
  const story = $("legalStoryResult").value.trim();
  if (!story) { status("ابتدا روایت نهایی را در کادر بالا وارد کن."); return; }
  script.value = story;
  script.dispatchEvent(new Event("input", {bubbles:true}));
  script.dispatchEvent(new Event("change", {bubbles:true}));
  $("headline").value = story.split(/\r?\n/).map(x=>x.trim()).find(Boolean)?.slice(0,75) || $("headline").value;
  $("storyModeManual").classList.add("story-active"); $("storyModeAI").classList.remove("story-active");
  $("storyAIPane").hidden = true; $("storyManualPane").hidden = false;
  script.scrollIntoView({behavior:"smooth",block:"center"});
  status("روایت به کادر سناریوی ویدئو منتقل شد. متن را بازبینی کن و سپس پیش‌نمایش بگیر.");
});
$("copyLegalStoryResult").addEventListener("click", async () => {
  const story = $("legalStoryResult").value.trim();
  if (!story) { status("هنوز روایتی برای کپی وجود ندارد."); return; }
  try { await navigator.clipboard.writeText(story); status("روایت کپی شد."); }
  catch (error) { status("کپی خودکار در این مرورگر در دسترس نیست؛ متن را دستی انتخاب و کپی کن."); }
});

// خلاصه‌های متنی روی تصویر حذف شده‌اند؛ تصویر هر صحنه بدون کادر خلاصه نمایش داده می‌شود.
window.drawLegalSceneOverlay = function () {};
})();