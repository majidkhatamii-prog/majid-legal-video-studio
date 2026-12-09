(() => {
  'use strict';
  if (window.__majidFreeAiImages) return;
  window.__majidFreeAiImages = true;

  const $ = id => document.getElementById(id);
  const generated = new Map();
  let running = false;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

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
    '#freeAiImagesGallery figcaption{font-size:10px;line-height:1.7;color:#526174;margin-top:4px}'
  ].join('');
  document.head.append(style);

  const imageInput = $('images');
  let panel = $('freeAiImages');
  if (!panel && imageInput && imageInput.parentNode) {
    panel = document.createElement('section');
    panel.id = 'freeAiImages';
    panel.innerHTML =
      '<h3>✦ تصویرسازی هوشمند برای صحنه‌های حقوقی</h3>' +
      '<p>برای هر صحنه، تصویر تازه و متناسب با متن ساخته می‌شود؛ بدون نصب برنامه و بدون واردکردن کلید API. سرویس رایگان است و ممکن است محدودیت دسترسی یا سهمیه داشته باشد. خروجی تصویرسازی است، نه SVG قابل ویرایش.</p>' +
      '<button type="button" id="freeAiGenerateAll">تولید تصویر برای همه صحنه‌ها</button>' +
      '<div id="freeAiImagesStatus" role="status" aria-live="polite">سناریو را آماده کن و دکمه تولید را بزن.</div>' +
      '<div id="freeAiImagesGallery"></div>';
    imageInput.parentNode.insertBefore(panel, imageInput);
  }
  if (!panel) return;

  const status = message => { const el = $('freeAiImagesStatus'); if (el) el.textContent = message; };
  status('موتور تصویرسازی بارگذاری شد. سناریو را آماده کن و دکمه تولید تصویر را بزن.');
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

  function scenePrompt(scene, index) {
    const exactScene = String(scene || '').replace(/[\\r\\n]+/g, ' ').trim().slice(0, 800);
    return 'Create a REAL PHOTOGRAPH, not an illustration. The image must look like a real photograph captured by a professional full-frame DSLR or cinema camera, with real human beings, real physical objects, authentic skin texture, natural facial features, realistic hands, true-to-life materials, natural environmental lighting, realistic shadows, optical depth of field, and documentary-level photographic detail. ' +
      'The exact scene to photograph is described in Persian below. Understand the Persian text and reproduce its actual subject, action, people, and setting faithfully. Do not replace it with a generic legal scene. EXACT SCENE: "' + exactScene + '". ' +
      'Photographic direction: photorealistic documentary photography, cinematic live-action still frame, 50mm lens, natural color grading, believable contemporary Iranian environment when appropriate, vertical 9:16 framing. Keep the scene uncluttered and make the described event the unmistakable focal point. ' +
      'STRICTLY FORBIDDEN: cartoon, caricature, anime, illustration, vector art, SVG style, flat design, 3D render, CGI, game art, painting, drawing, sketch, plastic-looking faces, toy-like people, infographic, collage, split screen, decorative symbols, unrelated objects, random animals, insects, flowers, plants, food, or honey unless explicitly stated in the exact scene. No text, letters, captions, logos, or watermark.';
  }

  function loadAndCheckImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const timer = setTimeout(() => reject(new Error('بارگذاری تصویر بیش از ۹۰ ثانیه طول کشید.')), 90000);
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        clearTimeout(timer);
        try {
          const test = document.createElement('canvas');
          test.width = 2; test.height = 2;
          const ctx = test.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 2, 2);
          ctx.getImageData(0, 0, 1, 1);
          resolve(img);
        } catch (error) {
          reject(new Error('سرویس اجازه استفاده امن از تصویر در ویدئو را نداد (CORS).'));
        }
      };
      img.onerror = () => { clearTimeout(timer); reject(new Error('سرویس تصویرساز پاسخ نداد؛ ممکن است دسترسی شبکه یا سهمیه رایگان محدود شده باشد.')); };
      img.src = url;
    });
  }

  function addThumbnail(index, scene, img) {
    const gallery = $('freeAiImagesGallery');
    const figure = document.createElement('figure');
    const thumb = document.createElement('img');
    thumb.src = img.src;
    thumb.alt = 'تصویر تولیدشده برای صحنه ' + (index + 1);
    const caption = document.createElement('figcaption');
    caption.textContent = 'صحنه ' + (index + 1) + ': ' + String(scene).slice(0, 68);
    figure.append(thumb, caption);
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
  generateButton.addEventListener('click', async () => {
    if (running) return;
    const sceneList = typeof scenes === 'function' ? scenes() : [];
    if (!sceneList.length) {
      status('ابتدا سناریو را در کادر اصلی وارد کن.');
      return;
    }
    if (sceneList.length > 10) {
      status('این نسخه رایگان برای حداکثر ۱۰ صحنه در هر نوبت آماده شده است. سناریو را کوتاه‌تر و صحنه‌ها را کمتر کن.');
      return;
    }

    running = true;
    const button = generateButton;
    button.disabled = true;
    button.textContent = 'در حال تولید تصاویر...';
    generated.clear();
    $('freeAiImagesGallery').innerHTML = '';

    try {
      for (let i = 0; i < sceneList.length; i++) {
        if (i > 0) {
          for (let left = 45; left > 0; left--) {
            status('تصویر ' + (i + 1) + ' از ' + sceneList.length + ' آماده می‌شود. به‌دلیل محدودیت نسخه رایگان، ' + left + ' ثانیه تا درخواست بعدی باقی مانده است.');
            await wait(1000);
          }
        }
        status('در حال ساخت تصویر اختصاصی صحنه ' + (i + 1) + ' از ' + sceneList.length + '...');
        const seed = Math.floor(Date.now() / 1000) + (i + 1) * 7919 + Math.floor(Math.random() * 1000);
        const prompt = scenePrompt(sceneList[i], i);
        const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) +
          '?width=432&height=768&seed=' + seed + '&safe=true';
        const img = await loadAndCheckImage(url);
        generated.set(i, { image: img, scene: sceneList[i], url });
        addThumbnail(i, sceneList[i], img);
        status('تصویر صحنه ' + (i + 1) + ' از ' + sceneList.length + ' ساخته شد.');
      }

      status('تمام شد: ' + generated.size + ' تصویر اختصاصی آماده است. حالا پیش‌نمایش یا ساخت ویدئو را بزن.');
      if (typeof draw === 'function' && generated.has(0)) draw(sceneList[0], 0, sceneList.length, generated.get(0).image, 1);
    } catch (error) {
      status('تولید متوقف شد: ' + error.message + '\nتصاویر موفق تا این مرحله نگه داشته شده‌اند. اگر سرویس رایگان محدود شده باشد، بعداً دوباره امتحان کن.');
    } finally {
      running = false;
      button.disabled = false;
      button.textContent = 'تولید دوباره تصاویر همه صحنه‌ها';
    }
  });
})();