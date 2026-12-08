(() => {
"use strict";
const $=id=>document.getElementById(id);
if(window.__majidAiStudioV2)return;
window.__majidAiStudioV2=true;
const style=document.createElement("style");
style.textContent="#aiWriter{border:1px solid #d9cba9;background:linear-gradient(145deg,#fffdf8,#f8f5ed);border-radius:16px;padding:15px;margin:14px 0;box-shadow:0 8px 24px #172b4b0d}#aiWriter h3{font-size:15px;color:#172b4b;margin:0 0 7px}#aiWriter .ai-intro{font-size:12px;line-height:1.9;color:#657184;margin:0 0 12px}#aiWriter .ai-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}#aiWriter .wide{grid-column:1/-1}#aiWriter label{display:block;margin:8px 0 5px;font-size:12px;font-weight:700}#aiWriter input,#aiWriter select,#aiWriter textarea{font-size:13px;padding:9px 10px}#aiWriter button{margin:9px 0 0;background:linear-gradient(135deg,#176447,#21815b)}#aiWriter button.alt{background:#eee9dd;color:#263650;box-shadow:none}#aiWriter .ai-actions{display:flex;flex-wrap:wrap;gap:8px}#aiWriter .ai-actions button{flex:1 1 190px}#aiWriter .ai-note{font-size:11px;line-height:1.9;color:#6d7888;margin:8px 0 0}#aiWriterStatus{font-size:12px;line-height:1.9;padding:9px 11px;border-radius:9px;background:#eef2f4;margin-top:10px;color:#344054}#aiWriterStatus[data-kind=error]{background:#fff0ee;color:#8b2929}#aiWriterStatus[data-kind=ok]{background:#edf7ef;color:#176447}#aiWriter details{margin-top:8px}#aiWriter details summary{cursor:pointer;font-size:12px;font-weight:700}#aiWriter [hidden]{display:none!important}@media(max-width:480px){#aiWriter .ai-grid{grid-template-columns:1fr}#aiWriter .wide{grid-column:auto}}";
document.head.append(style);
const root=document.querySelector("main .panel:first-child"),heading=root&&root.querySelector("h2");
if(!root||!heading||$("aiWriter"))return;
const panel=document.createElement("section");panel.id="aiWriter";
panel.innerHTML='<h3>✦ دستیار هوشمند تولید ویدئوی حقوقی</h3><p class="ai-intro">موضوع را وارد کن؛ دستیار سناریوی کوتاه، قلاب آغازین، پایان‌بندی و طرح نموداری هر صحنه را می‌سازد و به متن ویدئو منتقل می‌کند.</p><div class="ai-grid"><div class="wide"><label for="aiTopic">موضوع ویدئو</label><input id="aiTopic" maxlength="500" placeholder="مثلاً: اگر فروشنده سند رسمی تنظیم نکند چه کنیم؟"></div><div><label for="aiProvider">موتور هوش مصنوعی</label><select id="aiProvider"><option value="openai">ChatGPT (نیازمند API)</option><option value="ollama">Qwen محلی (بدون هزینه API)</option></select></div><div><label for="aiDuration">مدت ویدئو</label><select id="aiDuration"><option value="30">۳۰ ثانیه</option><option value="45">۴۵ ثانیه</option><option value="60" selected>۶۰ ثانیه</option><option value="75">۷۵ ثانیه</option><option value="90">۹۰ ثانیه</option></select></div><div class="wide" id="aiOpenAISettings"><label for="aiApiKey">کلید API چت‌جی‌پی‌تی</label><input id="aiApiKey" type="password" autocomplete="off" placeholder="کلید API؛ فقط برای همین درخواست"><label for="aiOpenAIModel">مدل</label><select id="aiOpenAIModel"><option value="gpt-4.1-mini" selected>GPT-4.1 mini</option><option value="gpt-4o-mini">GPT-4o mini</option></select></div><div class="wide" id="aiQwenSettings" hidden><label for="aiQwenModel">نام مدل نصب‌شده در Ollama</label><input id="aiQwenModel" value="qwen2.5:1.5b"><p class="ai-note">Ollama باید روی همین رایانه نصب و اجرا باشد و مدل انتخابی قبلاً دانلود شده باشد.</p></div><div class="wide"><details><summary>افزودن منبع یا نکته حقوقی (اختیاری)</summary><textarea id="aiLegalSource" rows="3" placeholder="متن ماده قانونی، رأی یا منبعی که می‌خواهی مبنای سناریو باشد."></textarea></details></div></div><div class="ai-actions"><button type="button" class="alt" id="aiCheckBtn">بررسی اتصال موتور محلی</button><button type="button" id="aiGenerateBtn">ساخت سناریو و نمودارهای تصویری</button></div><div id="aiWriterStatus" role="status" aria-live="polite">برای تولید خودکار، یکی از موتورهای ChatGPT یا Qwen را انتخاب کن. کلید API در صفحه ذخیره نمی‌شود.</div><p class="ai-note">نمودارها در پیش‌نمایش و فایل ویدئو رسم می‌شوند. مدل هوش مصنوعی ممکن است در استناد حقوقی خطا کند؛ پیش از انتشار، مواد و مهلت‌های قانونی را کنترل کن.</p>';
heading.insertAdjacentElement("afterend",panel);
const status=(message,kind="")=>{const el=$("aiWriterStatus");el.textContent=message;el.dataset.kind=kind};
const providerChanged=()=>{const cloud=$("aiProvider").value==="openai";$("aiOpenAISettings").hidden=!cloud;$("aiQwenSettings").hidden=cloud};
$("aiProvider").addEventListener("change",providerChanged);providerChanged();
$("aiCheckBtn").addEventListener("click",async()=>{
 const btn=$("aiCheckBtn");btn.disabled=true;status("در حال بررسی اتصال به سرویس محلی...");
 try{
  const [bridge,ollama]=await Promise.all([
   fetch("http://127.0.0.1:8765/health",{mode:"cors",cache:"no-store"}).then(async r=>({http:r.ok,data:await r.json()})),
   fetch("http://127.0.0.1:8765/ai-health",{mode:"cors",cache:"no-store"}).then(async r=>({http:r.ok,data:await r.json()}))
  ]);
  const voiceCount=(bridge.data.voices||[]).length,models=ollama.data.models||[];
  status("پل ارتباطی: "+(bridge.http&&bridge.data.ok?"متصل":"ناموفق")+"؛ مدل‌های صدای فارسی: "+voiceCount+"؛ Ollama: "+(ollama.data.ollama?"روشن":"خاموش")+"؛ مدل‌های محلی: "+(models.length?models.join("، "):"یافت نشد"),bridge.http&&bridge.data.ok?"ok":"error");
 }catch(e){status("اتصال برقرار نشد. پنجره start_studio_bridge.bat باید روی رایانه باز باشد. جزئیات: "+e.message,"error")}
 finally{btn.disabled=false}
});
$("aiGenerateBtn").addEventListener("click",async()=>{
 const topic=$("aiTopic").value.trim(),provider=$("aiProvider").value,api_key=provider==="openai"?$("aiApiKey").value.trim():"";
 if(!topic){status("ابتدا موضوع ویدئو را وارد کن.","error");return}
 if(provider==="openai"&&!api_key){status("برای ChatGPT باید کلید API وارد کنی؛ این کلید با اشتراک ChatGPT یکی نیست. یا Qwen محلی را انتخاب کن.","error");return}
 const btn=$("aiGenerateBtn"),check=$("aiCheckBtn");btn.disabled=true;check.disabled=true;status("در حال تولید سناریو و طرح تصویری؛ ممکن است یک تا چند دقیقه طول بکشد...");
 try{
  const response=await fetch("http://127.0.0.1:8765/generate-script",{method:"POST",mode:"cors",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider,api_key,model:provider==="openai"?$("aiOpenAIModel").value:$("aiQwenModel").value.trim(),topic,duration:Number($("aiDuration").value),legal_source:$("aiLegalSource").value.trim()})});
  const result=await response.json();if(!response.ok||!result.ok)throw new Error(result.error||"پاسخ معتبری از مدل دریافت نشد.");
  const data=result.data,allowed=["flow","checklist","comparison","timeline","icon"];
  if(!Array.isArray(data.scenes)||data.scenes.length<3)throw new Error("مدل سناریوی کامل تولید نکرد؛ دوباره تلاش کن.");
  const scenes=data.scenes.slice(0,9).map(scene=>({narration:String(scene.narration||"").trim(),visual_type:allowed.includes(scene.visual_type)?scene.visual_type:"flow",visual_title:String(scene.visual_title||"نکته‌های کلیدی").trim().slice(0,65),visual_points:Array.isArray(scene.visual_points)?scene.visual_points.slice(0,4).map(x=>String(x).trim().slice(0,42)).filter(Boolean):[]}));
  if(scenes.some(x=>!x.narration))throw new Error("یکی از صحنه‌ها متن گویندگی ندارد.");
  if(scenes.some(x=>!x.visual_points.length))throw new Error("مدل برای یکی از صحنه‌ها طرح تصویری نساخته است؛ دوباره تلاش کن.");
  $("headline").value=String(data.title||"نکته حقوقی").trim().slice(0,100);$("script").value=scenes.map(x=>x.narration).join("\n");
  window.aiVisualScenes=scenes;
  if(typeof window.draw==="function")window.draw("سناریوی آماده",0,1,null,1);
  $("status").textContent="سناریوی هوشمند آماده شد؛ پیش‌نمایش بگیر و سپس ویدئو را بساز.";
  status("آماده شد: "+scenes.length+" صحنه همراه با نمودار و عناصر توضیحی. متن سناریو در کادر اصلی قرار گرفت.","ok");
  $("script").scrollIntoView({behavior:"smooth",block:"center"});
 }catch(error){status("تولید انجام نشد: "+error.message,"error")}
 finally{btn.disabled=false;check.disabled=false}
});
function rounded(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
function fitText(ctx,text,x,y,maxWidth,font,color){
 ctx.font=font;ctx.fillStyle=color;ctx.textAlign="center";ctx.direction="rtl";let value=String(text||"");
 while(value.length>5&&ctx.measureText(value).width>maxWidth)value=value.slice(0,-2)+"…";
 ctx.fillText(value,x,y,maxWidth);
}
function drawVisual(scene){
 if(!scene||!scene.visual_points||!scene.visual_points.length)return;
 const canvas=$("screen"),ctx=canvas&&canvas.getContext("2d");if(!ctx)return;
 const points=scene.visual_points.slice(0,4),gold="#d4b36b",ink="#f7f3e9",accents=["#d7b76f","#83b6d2","#8bc5a2","#d99b88"];
 ctx.save();ctx.direction="rtl";rounded(ctx,88,724,544,222,22,"rgba(13,27,48,.96)",gold);
 fitText(ctx,scene.visual_title||"نکته‌های کلیدی",360,758,490,"700 20px Vazirmatn,Tahoma",gold);
 const type=scene.visual_type;
 if(type==="comparison"){
  const half=(points.length+1)>>1;
  points.forEach((value,i)=>{const col=i<half?0:1,row=i<half?i:i-half,x=col===0?222:498,y=800+row*62;rounded(ctx,x-112,y-24,224,45,11,accents[i%4],null);fitText(ctx,value,x,y+5,200,"700 14px Vazirmatn,Tahoma","#172b4b")});
 }else if(type==="checklist"){
  points.forEach((value,i)=>{const y=798+i*36,x=575;ctx.strokeStyle=accents[i%4];ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x-18,y-15,23,23,5);ctx.stroke();ctx.beginPath();ctx.moveTo(x-13,y-3);ctx.lineTo(x-7,y+3);ctx.lineTo(x+2,y-9);ctx.stroke();fitText(ctx,value,350,y+5,390,"600 15px Vazirmatn,Tahoma",ink)});
 }else if(type==="timeline"){
  const gap=points.length>1?400/(points.length-1):0,start=360-gap*(points.length-1)/2,y=850;ctx.strokeStyle="#b99754";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(start,y);ctx.lineTo(start+gap*(points.length-1),y);ctx.stroke();
  points.forEach((value,i)=>{const x=start+i*gap;ctx.fillStyle=accents[i%4];ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);ctx.fill();fitText(ctx,value,x,895,125,"600 13px Vazirmatn,Tahoma",ink)});
 }else{
  const gap=points.length>1?420/(points.length-1):0,start=360-gap*(points.length-1)/2,y=850;
  points.forEach((value,i)=>{const x=start+i*gap;rounded(ctx,x-72,805,144,82,13,accents[i%4],null);fitText(ctx,String(i+1),x,830,110,"800 17px Vazirmatn,Tahoma","#172b4b");fitText(ctx,value,x,862,128,"600 12px Vazirmatn,Tahoma","#172b4b");
   if(i<points.length-1){ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+75,y);ctx.lineTo(x+gap-75,y);ctx.stroke();ctx.beginPath();ctx.moveTo(x+gap-82,y-7);ctx.lineTo(x+gap-72,y);ctx.lineTo(x+gap-82,y+7);ctx.stroke()}
  });
 }
 ctx.restore();
}
const originalDraw=window.draw;
if(typeof originalDraw==="function"&&!window.__majidAiDrawWrapped){
 window.draw=function(text,index,total,img,progress){originalDraw.apply(this,arguments);const scene=window.aiVisualScenes&&window.aiVisualScenes[index];if(scene)drawVisual(scene)};
 window.__majidAiDrawWrapped=true;
}
})();