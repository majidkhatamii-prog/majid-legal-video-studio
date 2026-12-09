(() => {
  'use strict';
  if (window.__majidFreeAiImages) return;
  window.__majidFreeAiImages = true;

  const $ = id => document.getElementById(id);
  const generated = new Map();
  const missingBackgrounds = new Set();
  let running = false;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const MIN_REQUEST_GAP = 47000;
  const RATE_KEY = 'majidPollinationsNextSlotAtV3';
  async function waitForRequestSlot(minDelayMs = 0) {
    const now = Date.now();
    let slot = now;
    try {
      const next = Number(localStorage.getItem(RATE_KEY)) || 0;
      slot = Math.max(now, next, now + Math.max(0, minDelayMs));
      // Reserve the following slot immediately so another tab cannot use the same time.
      localStorage.setItem(RATE_KEY, String(slot + MIN_REQUEST_GAP));
    } catch (_) {
      slot = now + Math.max(0, minDelayMs);
    }
    while (Date.now() < slot) {
      const remaining = slot - Date.now();
      status('برای رعایت محدودیت هر IP، درخواست بعدی در '+Math.ceil(remaining/1000)+' ثانیه دیگر ارسال می‌شود.');
      await wait(Math.min(1000, remaining));
    }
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
    property: 'Photorealistic close-to-medium view of an Iranian property sale file laid out on a lawyer desk: a Persian-style real estate deed folder, a detailed sale agreement (mobaye-nameh), ownership document, cadastral land map, house keys, a black fountain pen and a calculator. Focus on the documents and property papers; no people and no faces.',
    contract: 'Photorealistic overhead documentary photograph of a formal contract signing desk: several pages of a Persian-style legal agreement, signature lines, black fountain pen, identity-document folder and paper clips. Only a modestly dressed hand may enter the frame; no faces or people portraits.',
    signature: 'Photorealistic forensic handwriting examination: close-up of two disputed signature samples on separate legal papers, magnifying glass, evidence envelope, archival folder and gloved examiner hands. The documents are the clear subject; no faces.',
    courtroom: 'Photorealistic wide interior of a contemporary Iranian courtroom, judge bench, empty counsel tables, rows of seats, official wooden furniture and case folders. No visible women, no portraits, no decorative scales.',
    verdict: 'Photorealistic close-up of an official court judgment file on a judge or lawyer desk: stamped-looking but unreadable Persian document pages, a bound case dossier, black pen and courthouse interior softly visible in the background. Documents dominate; no people.',
    judge: 'Photorealistic formal judge desk inside a dignified courtroom: thick case dossier, court judgment papers, legal code books, wooden gavel only if natural to the setting, green desk lamp. No people or faces.',
    police: 'Photorealistic police investigation desk with an official case folder, evidence envelope, incident report papers, radio and a blurred police station interior. Focus on the file and evidence; no civilians or faces.',
    accident: 'Photorealistic documentary photograph of two damaged but safely parked cars after a minor traffic collision, visible vehicle damage, an insurance claim folder and accident report on a clipboard in foreground. No injured people, no faces.',
    car: 'Photorealistic vehicle ownership transfer desk: car keys, vehicle registration papers, a Persian-style car sale agreement, insurance document and license plate softly visible through the office window. No people or faces.',
    family: 'Photorealistic family-law case file on a lawyer desk: neatly arranged court petition, custody and maintenance documents, closed folder, pen and legal code book. No people, no faces, no intimate or emotional scene.',
    inheritance: 'Photorealistic inheritance case papers on a lawyer desk: estate inventory, official inheritance certificate folder, property deed, old house keys, family registry folder and pen. Documents are central; no people or faces.',
    theft: 'Photorealistic evidence review desk with a numbered evidence envelope, incident report, security camera still photographs and a closed case file. No suspect portraits, no faces.',
    fraud: 'Photorealistic financial fraud case file: suspicious contract pages, bank transaction printouts, calculator, magnifying glass and evidence folder on a lawyer desk. No people or faces.',
    criminal: 'Photorealistic criminal case dossier on a lawyer desk: official prosecution file, court petition, evidence envelope, legal code book and black fountain pen. No people, no faces, no violence.',
    lawbook: 'Photorealistic close-up of Iranian law books, open legal code, official court file folders, annotated case papers and fountain pen on a wooden legal researcher desk. No people.',
    court: 'Photorealistic courthouse interior with polished stone corridor, courtroom doors, official case folders and legal papers held in the foreground. No people or faces.',
    justice: 'Photorealistic professional Iranian legal office desk with official case files, court petition, judgment papers, property deed folder, fountain pen and law books. Documents are the main subject; no people or faces.'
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
    return 'Create ONE highly photorealistic live-action documentary photograph for a serious Iranian legal explainer video. ' +
      'EXACT VISUAL SCENE INSTRUCTION (English; follow this as the main subject): ' + visual + ' ' +
      'The original Persian script is only context: "' + exactScene + '". Never turn the Persian text into a random human portrait. ' +
      'COMPOSITION: vertical 9:16 professional documentary photography, realistic Iranian legal office or courthouse, natural restrained lighting, accurate paper texture, realistic official folders, property deeds, sale contracts (mobaye-nameh), court petitions, court judgments, case files, legal books, stamps, pens, keys and evidence documents as appropriate to the exact topic. Prefer close-up or medium shots of relevant documents and legal objects; make the legal evidence the unmistakable focal point. ' +
      'PEOPLE AND DRESS: preferably no people at all. Never show an unveiled woman. Never show a woman with visible hair, uncovered head, uncovered neck, revealing clothing, beauty makeup, glamour styling or model-like posing. If and only if a woman is essential to the exact legal event, show an adult Iranian woman in a complete modest hijab covering all hair and neck, wearing conservative loose clothing, in a natural documentary scene with her face not emphasized. Never use a female portrait as filler. Men, if essential, must wear ordinary modest professional clothing and appear as participants in the legal action, not portraits. ' +
      'STRICTLY FORBIDDEN: random people, beauty portraits, fashion photography, flowers, gardens, bees, honey, insects, cartoons, illustrations, vectors, 3D renders, paintings, decorative symbols, readable text, logos, watermarks, collage or split panels. Do not invent subjects unrelated to the legal topic.';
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
      try { const data = await response.json(); detail = data?.error?.message || data?.message || data?.error || ''; } catch (_) {}
      const retryMatch = String(detail).match(/retry\\s+after\\s+(\\d+)\\s*s/i);
      const retryMs = retryMatch ? (Number(retryMatch[1]) + 2) * 1000 : 47000;
      const error = new Error('محدودیت سرعت Pollinations برای این IP فعال شده است. '+detail+' تصویر خطا ذخیره نشد؛ همان تصویر بعد از زمان اعلام‌شده دوباره درخواست می‌شود.');
      error.retryAfterMs = retryMs;
      error.rateLimited = true;
      throw error;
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
        let img = null;
        let attempt = 0;
        while (!img && attempt < 4) {
          attempt++;
          try {
            img = await loadAndCheckImage(url);
          } catch (requestError) {
            const temporary = /HTTP 503|HTTP 502|HTTP 504/i.test(requestError.message);
            if (requestError.rateLimited && attempt < 4) {
              status('سرویس محدودیت ۴۵ ثانیه‌ای را اعلام کرد؛ این تصویر حذف نمی‌شود. پس از زمان اعلام‌شده دوباره تلاش می‌کنیم.');
              await waitForRequestSlot(requestError.retryAfterMs || 47000);
              continue;
            }
            if (temporary && attempt < 4) {
              status('سرویس موقتاً خطای '+requestError.message.match(/HTTP 5\\d\\d/)?.[0]+' داده؛ یک بار دیگر با رعایت فاصله درخواست می‌کنیم.');
              await waitForRequestSlot(47000);
              continue;
            }
            throw requestError;
          }
        }
        if (!img) throw new Error('پس از چند تلاش، تصویر این صحنه ساخته نشد؛ تصاویر سالم قبلی حفظ شدند.');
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