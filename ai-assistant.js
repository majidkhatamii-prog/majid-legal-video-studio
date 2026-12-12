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
#legalStoryStudio .story-api{border:1px solid #d9e3df;background:#f4f8f6;padding:10px;border-radius:10px;margin:10px 0}
#legalStoryStudio .story-api input{width:100%;direction:ltr;text-align:left;box-sizing:border-box;margin:6px 0;padding:10px;border:1px solid #cbd5d1;border-radius:8px}
#legalStoryStudio .story-api small{display:block;color:#63716c;line-height:1.9}
#legalStoryStudio button:disabled{opacity:.6;cursor:wait}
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
  <p class="story-intro">متن خام پرونده را وارد کن تا موتور هوشمند، روایت حقوقی جذاب و مناسب ریلز بسازد؛ حالت دستی هم حفظ شده است.</p>
  <div class="story-api"><strong>اتصال موتور هوشمند رایگان</strong><input id="openRouterKey" type="password" autocomplete="off" placeholder="کلید API از OpenRouter را اینجا وارد کن"><div class="story-actions"><button type="button" id="saveStoryKey">ذخیره موقت کلید</button><button type="button" class="alt" id="clearStoryKey">پاک‌کردن کلید</button></div><small>کلید فقط در حافظه موقت همین مرورگر (تا زمان بستن تب) نگهداری می‌شود و داخل GitHub یا فایل سایت ذخیره نمی‌شود. برای پرونده‌های محرمانه، متن هویت‌زدایی‌شده وارد کن.</small></div>
  <div class="story-modes">
    <button type="button" class="story-active" id="storyModeAI">روایت‌سازی از پرونده</button>
    <button type="button" class="alt" id="storyModeManual">ورود دستی داستان</button>
  </div>
  <div id="storyAIPane" class="story-pane">
    <label for="rawLegalCase">متن خام پرونده / شرح اتفاقات</label>
    <textarea id="rawLegalCase" placeholder="اتفاقات پرونده را با جزئیاتی که می‌دانی بنویس؛ چه کسی چه کاری کرد، اختلاف از کجا شروع شد و نتیجه یا وضعیت پرونده چیست؟"></textarea>
    <div class="story-actions">
      <button type="button" id="generateLegalStory">ساخت روایت هوشمند</button>
      <button type="button" class="alt" id="copyLegalStoryPrompt">کپی دستور روایت</button>
    </div>
    <label for="legalStoryResult">روایت نهایی تولیدشده</label>
    <textarea id="legalStoryResult" placeholder="روایتی را که در ChatGPT آماده شد، اینجا بچسبان؛ سپس آن را به سناریوی ویدئو منتقل کن."></textarea>
    <div class="story-actions">
      <button type="button" id="useLegalStory">انتقال روایت به سناریوی ویدئو</button>
      <button type="button" class="alt" id="copyLegalStoryResult">کپی روایت</button>
    </div>
    <p class="story-status" id="legalStoryStatus" role="status" aria-live="polite"></p>
    <div class="story-note">موتور از مسیر مدل‌های رایگان OpenRouter استفاده می‌کند؛ سهمیه رایگان محدود است و دسترسی از داخل ایران باید عملاً آزمایش شود. برای جلوگیری از افشای کلید، آن را در مخزن سایت قرار نمی‌دهیم. متن پرونده‌های محرمانه را بدون نام، کدملی، شماره تماس و مشخصات شناسایی وارد کن.</div>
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


// کلید فقط تا پایان نشست مرورگر نگهداری می‌شود؛ هرگز در مخزن یا فایل‌های سایت نوشته نمی‌شود.
const keyField = $("openRouterKey");
try { keyField.value = sessionStorage.getItem("legalStoryOpenRouterKey") || ""; } catch (_) {}
$("saveStoryKey").addEventListener("click", () => {
  const key = keyField.value.trim();
  if (!key) { status("ابتدا کلید API را وارد کن."); return; }
  try { sessionStorage.setItem("legalStoryOpenRouterKey", key); status("کلید فقط برای همین نشست مرورگر ذخیره شد."); }
  catch (_) { status("ذخیره موقت ممکن نشد؛ کلید را وارد کن و مستقیم روایت‌سازی را بزن."); }
});
$("clearStoryKey").addEventListener("click", () => {
  keyField.value = "";
  try { sessionStorage.removeItem("legalStoryOpenRouterKey"); } catch (_) {}
  status("کلید از حافظه موقت مرورگر پاک شد.");
});
$("generateLegalStory").addEventListener("click", async () => {
  const facts = $("rawLegalCase").value.trim();
  const apiKey = keyField.value.trim() || (() => { try { return sessionStorage.getItem("legalStoryOpenRouterKey") || ""; } catch (_) { return ""; } })();
  if (!facts) { status("ابتدا شرح پرونده را وارد کن."); return; }
  if (!apiKey) { status("برای اتصال موتور، یک کلید رایگان OpenRouter لازم است. کلید را در کادر بالا وارد کن."); keyField.focus(); return; }
  const btn = $("generateLegalStory");
  btn.disabled = true; btn.textContent = "در حال تحلیل پرونده و نگارش روایت...";
  status("موتور در حال تحلیل موضوع، ترتیب اتفاقات و ساخت روایت است. ممکن است کمی زمان ببرد.");
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://majidkhatamii-prog.github.io/majid-legal-video-studio/",
        "X-Title": "Majid Legal Story Studio"
      },
      body: JSON.stringify({
        model: "openrouter/free",
        temperature: 0.85,
        max_tokens: 1800,
        messages: [
          { role: "system", content: "تو یک نویسنده ارشد روایت‌های حقوقی ایران و ویراستار دقت حقوقی هستی. روایت باید زنده، طبیعی، پرکشش و قابل اجرا برای گویندگی فارسی باشد. هرگز واقعیت، ماده قانون، رأی، سند، مبلغ، تاریخ یا گفت‌وگوی ساختگی تولید نکن. ادعاها را از واقعیت‌های اثبات‌شده جدا کن. اگر داده کافی نیست، سؤال یا ابهام را شفاف اعلام کن. خروجی را برای ویدئوی حداکثر ۹۰ ثانیه آماده کن." },
          { role: "user", content: promptText() + "\n\nالزامات تکمیلی: روایت را از حالت گزارش خشک خارج کن؛ با یک قلاب واقعی و دقیق شروع کن، تعارض انسانی پرونده را نشان بده، اطلاعات را قطره‌ای و با ریتم درست آشکار کن، به نقطه اوج برس و پایان معنادار اما غیرجعلی بده. جمله‌ها کوتاه و مناسب گویندگی باشند. صحنه‌ها را با خط جدا کن و در پایان موضوع تصویر هر صحنه و ابهام‌های حقوقی را فهرست کن. از مقدمه‌چینی و توضیح تکراری قانون خودداری کن." }
        ]
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail = data && data.error && data.error.message ? data.error.message : ("HTTP " + response.status);
      throw new Error(detail);
    }
    const story = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!story || !String(story).trim()) throw new Error("مدل پاسخ متنی برنگرداند؛ دوباره تلاش کن.");
    $("legalStoryResult").value = String(story).trim();
    status("روایت آماده شد. آن را بررسی کن؛ سپس با دکمه انتقال، وارد سناریوی ویدئو کن.");
  } catch (error) {
    const msg = String(error && error.message || error);
    if (/401|invalid.*key|unauthorized/i.test(msg)) status("کلید API معتبر نیست؛ کلید OpenRouter را بررسی کن.");
    else if (/429|rate.?limit|quota/i.test(msg)) status("سهمیه رایگان موقتاً تمام شده یا محدودیت درخواست فعال است؛ بعداً دوباره امتحان کن.");
    else if (/failed to fetch|network|cors/i.test(msg)) status("ارتباط با سرویس برقرار نشد. ممکن است دسترسی شبکه یا محدودیت منطقه‌ای مانع اتصال باشد.");
    else status("خطا در ساخت روایت: " + msg.slice(0, 180));
  } finally {
    btn.disabled = false; btn.textContent = "ساخت روایت هوشمند";
  }
});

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