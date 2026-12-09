(() => {
  'use strict';
  if (window.__majidFreeAiImages) return;
  window.__majidFreeAiImages = true;

  const $ = id => document.getElementById(id);
  const generated = new Map();
  const missingBackgrounds = new Set();
  let running = false;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const MIN_REQUEST_GAP = 46000;
  const RATE_KEY = 'majidPollinationsLastRequestAtV2';
  async function waitForRequestSlot() {
    let last = 0;
    try { last = Number(localStorage.getItem(RATE_KEY)) || 0; } catch (_) {}
    let remaining = MIN_REQUEST_GAP - (Date.now() - last);
    while (remaining > 0) {
      status('محدودیت رایگان Pollinations: '+Math.ceil(remaining/1000)+' ثانیه تا درخواست بعدی صبر می‌کنیم.');
      await wait(Math.min(1000, remaining));
      try { last = Number(localStorage.getItem(RATE_KEY)) || last; } catch (_) {}
      remaining = MIN_REQUEST_GAP - (Date.now() - last);
    }
    try { localStorage.setItem(RATE_KEY, String(Date.now())); } catch (_) {}
  }

  const style = document.createElement('style');
  style.textContent = [
    '#freeAiImages{margin:12px 0;padding:13px;border:1px solid #c7a45e;border-radius:12px;background:linear-gradient(145deg,#fffdf8,#f5f0e5)}',
    '#freeAiImages h3{margin:0 0 6px;color:#172b4b;font-size:14px}',
    '#freeAiImages p{font-size:11px;line-height:1.9;color:#657184;margin:5px 0 9px}',
    '#freeAiImages button{margin:4px 0;padding:9px 13px;background:linear-gradient(135deg,#176447,#21815b)}',
    '#freeAiImages button:disabled{opacity:.5;cursor:wait}',
    '#freeAiImagesStatus{font-size:12px;line-height:1.9;margin-top:8px;padding:8px 10px;border-radius:9px;background:#eef2f4;color:#344054;white-space:pre-wrap}',
    '#freeAiImagesGallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}',
    '#freeAiImagesGallery figure{margin:0;min-width:0;border:1px solid #e4dccb;border-radius:9px;padding:6px;background:#fff}',
    '#freeAiImagesGallery img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:6px}',
    '#freeAiImagesGallery figcaption{font-size:10px;line-height:1.7;color:#526174;margin-top:4px}',
    '#freeAiImagesGallery .image-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}',
    '#freeAiImagesGallery .image-actions button{flex:1;font-size:11px;padding:7px 8px;background:#a33b36}',
    '#freeAiGenerateMissing{background:linear-gradient(135deg,#a66a1d,#c18b35)}',
    '#vectorReviewPanel{margin:12px 0;padding:13px;border:1px solid #c7a45e;border-radius:12px;background:#fffdf8}',
    '#vectorReviewGallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}',
    '#vectorReviewGallery figure{margin:0;border:1px solid #e4dccb;border-radius:9px;padding:6px;background:#fff}',
    '#vectorReviewGallery img{width:100%;height:130px;object-fit:contain;background:#f2efe8;border-radius:6px}',
    '#vectorReviewGallery .image-actions{display:flex;gap:6px;margin-top:6px}',
    '#vectorReviewGallery button{flex:1;font-size:11px;padding:7px 8px;background:#a33b36}'
  ].join('');
  document.head.append(style);

  const imageInput = $('images');
  let panel = $('freeAiImages');
  if (!panel && imageInput && imageInput.parentNode) {
    panel = document.createElement('section');
    panel.id = 'freeAiImages';
    panel.innerHTML =
      '<h3>✦ تصویرسازی هوشمند برای صحنه‌های حقوقی</h3>' +
      '<p>برای هر صحنه، تصویر تازه و متناسب با متن ساخته می‌شود. نسخه رایگان Pollinations محدودیت درخواست دارد و ممکن است بین تصاویر نیاز به انتظار باشد. خروجی تصویرسازی است، نه SVG قابل ویرایش.</p>' +
      '<button type="button" id="freeAiGenerateAll">تولید تصویر برای همه صحنه‌ها</button>' +
      '<div id="freeAiImagesStatus" role="status" aria-live="polite">سناریو را آماده کن و دکمه تولید را بزن.</div>' +
      '<div id="freeAiImagesGallery"></div>';
    imageInput.parentNode.insertBefore(panel, imageInput);
  }
  if (!panel) return;

  const status = message => { const el = $('freeAiImagesStatus'); if (el) el.textContent = message; };
  status('موتور تصویرسازی بارگذاری شد. تصاویر را بررسی کن؛ موارد نامناسب را حذف و فقط جایگزین همان‌ها را بساز.');
  const presets = {
    property: 'A refined Iranian real estate transaction scene: a modern apartment interior, two adults seated at a tasteful desk reviewing and signing property sale documents, house keys and a small architectural model on the desk.',
    contract: 'A professional contract signing scene in a contemporary office, two people reviewing a legal agreement across a desk, fountain pen, organized papers and subtle legal office details.',
    signature: 'A forensic document examination scene, close view of a specialist comparing handwriting and signatures on paper with a magnifying glass, pen and evidence folder, no readable writing.',
    courtroom: 'A dignified contemporary courtroom scene with a judge, lawyers and clients, cinematic architectural composition, respectful and realistic legal atmosphere.',
    verdict: 'A legal judgment being delivered in a formal courtroom, a judge at the bench and a lawyer receiving an official document, dignified professional atmosphere.',
    judge: 'A judge reviewing a case file at a desk in a dignified modern courtroom, books and legal documents, cinematic side lighting.',
    police: 'A realistic legal-police interaction, a uniformed police officer speaking calmly with a civilian near a police station desk, respectful nonviolent scene.',
    accident: 'A road traffic accident aftermath with two modern cars stopped safely on a city street, people discussing the incident with an officer, no injuries or graphic content.',
    car: 'A modern car purchase and ownership document scene, vehicle visible through an office window, buyer and seller reviewing papers and keys.',
    family: 'A calm family-law mediation meeting in a modern office, two adults seated with a legal adviser reviewing documents, respectful and non-confrontational.',
    inheritance: 'Family members reviewing inheritance and estate papers around a table, old house keys and a property folder, thoughtful respectful atmosphere.',
    theft: 'A non-graphic investigation scene with an investigator reviewing evidence and a security camera monitor in a professional office.',
    fraud: 'A financial fraud investigation scene, suspicious contract papers and transaction records being examined by a legal professional, no readable text.',
    criminal: 'A non-graphic criminal law consultation scene, lawyer reviewing a case file with a client in a professional office.',
    lawbook: 'A close-up of legal reference books, official case folders and a lawyer researching at a wooden desk.',
    court: 'A professional lawyer preparing a case file in a modern courthouse corridor, cinematic perspective.',
    justice: 'A sophisticated legal office scene with case files, a fountain pen, legal books and a professional desk, no scales or judge hammer.'
  };

  function detectSceneKind(text) {
    const t = String(text || '').toLowerCase();
    const rules = [
      ['property', /ملک|ملکی|زمین|آپارتمان|خانه|مبایعه.?نامه|قولنامه|سند مالکیت|خلع ید|تصرف عدوانی|افراز|تفکیک/],
      ['signature', /جعل|امضا|اثر انگشت|کارشناسی خط|انکار امضا|سند مجعول/],
      ['contract', /قرارداد|تعهد|فسخ|ابطال معامله|تنظیم سند|الزام به تنظیم|اجاره.?نامه/],
      ['inheritance', /ارث|وراث|میراث|ترکه|وصیت|انحصار وراثت|سهم.?الارث/],
      ['family', /طلاق|مهریه|نفقه|حضانت|تمکین|زوج|زوجه|خانواده|ملاقات فرزند/],
      ['accident', /تصادف|حادثه رانندگی|خسارت خودرو|دیه تصادف|راننده|بیمه شخص ثالث/],
      ['car', /خودرو|ماشین|اتومبیل|معامله خودرو|قولنامه خودرو|پلاک|تعویض پلاک/],
      ['police', /پلیس|کلانتری|ضابط|بازداشت|دستگیری|تحقیقات مقدماتی/],
      ['theft', /سرقت|دزدی|ربایش|مال مسروقه/],
      ['fraud', /کلاهبرداری|تحصیل مال نامشروع|فریب در معامله|برداشت غیرمجاز/],
      ['criminal', /کیفری|جرم|متهم|شاکی|مجرم|حبس|قصاص|تهدید|ضرب و جرح|خیانت در امانت/],
      ['verdict', /رأی|رای|حکم|دادنامه|محکومیت|تبرئه|اعتراض به رأی|تجدیدنظر/],
      ['courtroom', /دادگاه|جلسه رسیدگی|قاضی|دادرسی|دادسرا|شعبه|محاکمه/],
      ['lawbook', /ماده قانون|قانون مدنی|قانون مجازات|تبصره|قانون ثبت|قانون آیین دادرسی/]
    ];
    for (const [kind, pattern] of rules) if (pattern.test(t)) return kind;
    return 'justice';
  }

  function scenePrompt(scene, index) {
    const exactScene = String(scene || '').replace(/[\\r\\n]+/g, ' ').trim().slice(0, 650);
    const kind = detectSceneKind(exactScene);
    const visual = presets[kind] || presets.justice;
    return 'Create ONE photorealistic live-action documentary photograph for a Persian legal explainer video. ' +
      'PRIMARY VISUAL INSTRUCTION IN ENGLISH (follow this, not a literal interpretation of Persian): ' + visual + ' ' +
      'The Persian script is context only: "' + exactScene + '". Do not invent a person or subject that is not part of the English visual instruction. ' +
      'The image must be a realistic photograph with natural lighting, believable Iranian setting, real objects and documentary composition, vertical 9:16. Show a medium or wide environmental shot where the legal activity and relevant objects are clearly visible. ' +
      'Do NOT create a beauty portrait, fashion photo, model headshot, glamour image, random woman, random man, or close-up face. People may appear only when the described legal scene requires them, and must be shown performing the legal action with relevant documents, objects or setting visible. ' +
      'Strictly avoid unrelated people, flowers, gardens, bees, honey, insects, cartoons, illustrations, vectors, 3D renders, paintings, text, letters, logos, watermarks, collage or split panels. No readable text.';
  }

  async function loadAndCheckImage(url) {
    // Use a non-image Accept header: the legacy service can otherwise return its
    // promotional rate-limit banner as a successful JPEG (HTTP 200).
    let response;
    try {
      response = await fetch(url, { cache: 'no-store', headers: { Accept: '*/*' } });
    } catch (error) {
      throw new Error('پاسخ سرویس تصویرساز قابل بررسی نیست؛ احتمال محدودیت شبکه یا CORS وجود دارد. تصویر ثبت نشد.');
    }
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (response.status === 402 || response.status === 429) {
      let detail = '';
      try { const data = await response.json(); detail = data?.error?.message || data?.message || ''; } catch (_) {}
      throw new Error('سهمیه رایگان Pollinations فعلاً اجازه درخواست نمی‌دهد. '+detail+' هیچ تصویر خطایی ذخیره نشد و تولید متوقف شد.');
    }
    if (!response.ok) throw new Error('سرویس تصویرساز خطای HTTP '+response.status+' برگرداند؛ تصویر ثبت نشد.');
    if (!contentType.startsWith('image/')) {
      let detail = '';
      try { const data = await response.json(); detail = data?.error?.message || data?.message || ''; } catch (_) {}
      throw new Error('پاسخ سرویس فایل تصویر نبود؛ '+detail+' تصویر وارد گالری نشد.');
    }
    const blob = await response.blob();
    if (blob.size < 5000) throw new Error('فایل تصویر برگشتی غیرعادی و کوچک است؛ رد شد.');
    const objectUrl = URL.createObjectURL(blob);
    return new Promise((resolve, reject) => {
      const img = new Image();
      const timer = setTimeout(() => { URL.revokeObjectURL(objectUrl); reject(new Error('بارگذاری تصویر بیش از ۹۰ ثانیه طول کشید.')); }, 90000);
      img.onload = () => {
        clearTimeout(timer);
        const ratio = img.naturalWidth / img.naturalHeight;
        if (img.naturalWidth < 250 || img.naturalHeight < 350 || ratio < 0.45 || ratio > 0.72) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('ابعاد تصویر با خروجی عمودی ۹:۱۶ سازگار نیست؛ احتمالاً پاسخ تبلیغاتی یا خطای سرویس است و ذخیره نشد.'));
          return;
        }
        try {
          const test = document.createElement('canvas');
          test.width = 2; test.height = 2;
          const ctx = test.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 2, 2);
          ctx.getImageData(0, 0, 1, 1);
          resolve(img);
        } catch (_) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('تصویر به‌دلیل محدودیت CORS قابل استفاده در ویدئو نیست؛ ذخیره نشد.'));
        }
      };
      img.onerror = () => { clearTimeout(timer); URL.revokeObjectURL(objectUrl); reject(new Error('فایل برگشتی تصویر قابل خواندن نیست؛ وارد گالری نشد.')); };
      img.src = objectUrl;
    });
  }
  function addThumbnail(index, scene, img) {
    const gallery = $('freeAiImagesGallery');
    if (!gallery) return;
    const old = gallery.querySelector('[data-background-index="'+index+'"]');
    if (old) old.remove();
    const figure = document.createElement('figure');
    figure.dataset.backgroundIndex = String(index);
    const thumb = document.createElement('img');
    thumb.src = img.src;
    thumb.alt = 'تصویر پس‌زمینه صحنه ' + (index + 1);
    const caption = document.createElement('figcaption');
    caption.textContent = 'پس‌زمینه صحنه ' + (index + 1) + ': ' + String(scene).slice(0, 68);
    const actions = document.createElement('div');
    actions.className = 'image-actions';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'حذف این تصویر';
    remove.addEventListener('click',()=>{
      generated.delete(index);
      missingBackgrounds.add(index);
      figure.remove();
      status('تصویر پس‌زمینه صحنه '+(index+1)+' حذف شد. برای ساخت جایگزین، دکمه «ساخت جایگزین تصاویر حذف‌شده» را بزن.');
    });
    actions.append(remove);
    figure.append(thumb,caption,actions);
    gallery.append(figure);
  }

  const originalLoadImages = window.loadImages;
  if (typeof originalLoadImages === 'function') {
    window.loadImages = async function () {
      await originalLoadImages();
      const currentScenes = typeof scenes === 'function' ? scenes() : [];
      generated.forEach((entry, index) => {
        if (currentScenes[index] === entry.scene &&
            !(typeof selectedImageFiles !== 'undefined' && selectedImageFiles[index]) &&
            typeof loadedImages !== 'undefined') {
          loadedImages[index] = entry.image;
        }
      });
    };
  }

  const generateButton = $('freeAiGenerateAll');
  if (!generateButton) { status('خطا: دکمه تولید تصویر در صفحه پیدا نشد.'); return; }
  let missingButton = $('freeAiGenerateMissing');
  if (!missingButton) {
    missingButton = document.createElement('button');
    missingButton.type = 'button';
    missingButton.id = 'freeAiGenerateMissing';
    missingButton.textContent = 'ساخت جایگزین تصاویر حذف‌شده';
    generateButton.insertAdjacentElement('afterend', missingButton);
  }
  function refreshBackgroundGallery(sceneList) {
    const gallery = $('freeAiImagesGallery');
    if (!gallery) return;
    gallery.innerHTML = '';
    [...generated.entries()].sort((a,b)=>a[0]-b[0]).forEach(([index,entry]) => addThumbnail(index,entry.scene,entry.image));
    if (sceneList) {
      const absent = sceneList.filter((scene,index)=>!generated.has(index)||generated.get(index).scene!==scene).length;
      status('تصاویر پس‌زمینه آماده: '+generated.size+'؛ تصویرهای نیازمند تولید: '+absent+'؛ تصویرهای حذف‌شده تا زمان جایگزینی حفظ نمی‌شوند.');
    }
  }
  async function generateBackgroundIndices(indices, sceneList) {
    if (running) return;
    if (!indices.length) { status('تصویر جایگزینی برای ساخت وجود ندارد.'); return; }
    running = true;
    const buttons = [generateButton,missingButton];
    buttons.forEach(b=>{if(b)b.disabled=true;});
    try {
      let completed = 0;
      for (const index of indices) {
        await waitForRequestSlot();
        status('در حال ساخت تصویر جایگزین صحنه '+(index+1)+' از '+sceneList.length+'...');
        const seed = Math.floor(Date.now()/1000)+(index+1)*7919+Math.floor(Math.random()*1000000);
        const prompt = scenePrompt(sceneList[index],index);
        const url = 'https://image.pollinations.ai/prompt/'+encodeURIComponent(prompt)+'?width=432&height=768&seed='+seed+'&safe=true';
        const img = await loadAndCheckImage(url);
        generated.set(index,{image:img,scene:sceneList[index],url});
        missingBackgrounds.delete(index);
        addThumbnail(index,sceneList[index],img);
        completed++;
        status('تصویر صحنه '+(index+1)+' ساخته شد؛ '+completed+' از '+indices.length+' تصویر.');
      }
      status('تمام شد: '+completed+' تصویر جدید ساخته شد. تصاویر قبلیِ تأییدشده تغییر نکردند.');
      if (typeof draw==='function' && generated.has(0)) draw(sceneList[0],0,sceneList.length,generated.get(0).image,1);
    } catch(error) {
      status('تولید متوقف شد: '+error.message+'\nتصاویر سالم قبلی حفظ شدند؛ پاسخ محدودیت یا تصویر نامعتبر وارد گالری نشد و درخواست‌های بعدی متوقف شدند.');
    } finally {
      running=false;
      buttons.forEach(b=>{if(b)b.disabled=false;});
    }
  }
  generateButton.addEventListener('click', async () => {
    if (running) return;
    const sceneList = typeof scenes === 'function' ? scenes() : [];
    if (!sceneList.length) { status('ابتدا سناریو را در کادر اصلی وارد کن.'); return; }
    if (sceneList.length > 10) { status('این نسخه رایگان برای حداکثر ۱۰ صحنه در هر نوبت آماده شده است.'); return; }
    [...generated.keys()].forEach(index=>{if(sceneList[index]!==generated.get(index).scene)generated.delete(index);});
    const missing = sceneList.map((scene,index)=>index).filter(index=>!generated.has(index)||generated.get(index).scene!==sceneList[index]);
    await generateBackgroundIndices(missing,sceneList);
  });
  missingButton.addEventListener('click',async()=>{
    const sceneList=typeof scenes==='function'?scenes():[];
    if(!sceneList.length){status('ابتدا سناریو را وارد کن.');return;}
    const missing=[...new Set([...missingBackgrounds,...sceneList.map((_,i)=>i).filter(i=>!generated.has(i)||generated.get(i).scene!==sceneList[i])])].filter(i=>i<sceneList.length);
    await generateBackgroundIndices(missing,sceneList);
  });
})();