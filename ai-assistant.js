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
 if(!scene||!Array.isArray(scene.visual_points)||!scene.visual_points.length)return;
 const canvas=$("screen"),ctx=canvas&&canvas.getContext("2d");if(!ctx)return;
 const points=scene.visual_points.slice(0,4),type=scene.visual_type||"flow";
 const gold="#e4c47d",paper="#fff8e9",muted="#b9c5d5";
 const colors=["#e8bd70","#78b9c7","#8bc5a2","#e58e79"];
 const x=54,y=704,w=612,h=270;
 ctx.save();
 // A deliberate infographic panel, replacing the old opaque box over the illustration.
 ctx.shadowColor="rgba(0,0,0,.32)";ctx.shadowBlur=22;ctx.shadowOffsetY=8;
 const bg=ctx.createLinearGradient(x,y,x+w,y+h);bg.addColorStop(0,"rgba(17,35,57,.97)");bg.addColorStop(1,"rgba(28,48,70,.97)");
 rounded(ctx,x,y,w,h,24,bg,gold);
 ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 ctx.globalAlpha=.22;ctx.fillStyle=gold;ctx.beginPath();ctx.arc(x+w-18,y+12,82,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 // Header label and title
 ctx.textAlign="right";ctx.direction="rtl";ctx.fillStyle=gold;
 ctx.font="700 13px Vazirmatn,Tahoma";ctx.fillText(type==="timeline"?"روند اتفاقات":type==="checklist"?"نکته‌های مهم":type==="comparison"?"مقایسه نکات": "نقشه مفهومی",x+w-28,y+31);
 ctx.fillStyle=paper;ctx.font="800 21px Vazirmatn,Tahoma";
 let title=String(scene.visual_title||"خلاصه تصویری");while(title.length>4&&ctx.measureText(title).width>w-70)title=title.slice(0,-2)+"…";
 ctx.fillText(title,x+w-28,y+62);
 ctx.strokeStyle="rgba(228,196,125,.55)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+26,y+78);ctx.lineTo(x+w-26,y+78);ctx.stroke();
 const drawLabel=(value,cx,cy,maxWidth,fontSize=15)=>{
   ctx.save();ctx.direction="rtl";ctx.textAlign="center";ctx.fillStyle="#fff9ed";
   let text=String(value||"");ctx.font="700 "+fontSize+"px Vazirmatn,Tahoma";
   if(ctx.measureText(text).width>maxWidth){while(text.length>5&&ctx.measureText(text).width>maxWidth)text=text.slice(0,-2)+"…";}
   ctx.fillText(text,cx,cy,maxWidth);ctx.restore();
 };
 const drawCheck=(cx,cy,color)=>{ctx.save();ctx.strokeStyle=color;ctx.lineWidth=4;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(cx-7,cy);ctx.lineTo(cx-1,cy+7);ctx.lineTo(cx+11,cy-8);ctx.stroke();ctx.restore()};
 const drawArrow=(x1,y1,x2,y2)=>{ctx.save();ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.beginPath();ctx.moveTo(x2-8,y2-6);ctx.lineTo(x2,y2);ctx.lineTo(x2-8,y2+6);ctx.stroke();ctx.restore()};
 const areaY=y+94,areaH=148;
 if(type==="timeline"||type==="flow"){
   const n=points.length,cy=areaY+45,left=x+72,right=x+w-72,gap=n>1?(right-left)/(n-1):0;
   ctx.save();ctx.strokeStyle="rgba(228,196,125,.72)";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(left,cy);ctx.lineTo(right,cy);ctx.stroke();ctx.restore();
   points.forEach((p,i)=>{const cx=n===1?x+w/2:left+i*gap;ctx.save();ctx.fillStyle=colors[i%4];ctx.shadowColor=colors[i%4];ctx.shadowBlur=12;ctx.beginPath();ctx.arc(cx,cy,20,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#172b43";ctx.font="800 16px Vazirmatn,Tahoma";ctx.textAlign="center";ctx.fillText(String(i+1),cx,cy+6);ctx.restore();drawLabel(p,cx,cy+48,Math.min(150,gap||190),13);if(i<n-1)drawArrow(cx+25,cy,cx+gap-26,cy)});
 }else if(type==="comparison"){
   const colW=(w-76)/2,top=areaY+4;
   points.forEach((p,i)=>{const col=i%2,row=Math.floor(i/2),cx=x+38+colW/2+col*colW,cy=top+row*68;rounded(ctx,cx-colW/2+5,cy,colW-10,58,14,"rgba(255,255,255,.09)",colors[i%4]);ctx.fillStyle=colors[i%4];ctx.beginPath();ctx.arc(cx+colW/2-26,cy+29,13,0,Math.PI*2);ctx.fill();ctx.fillStyle="#172b43";ctx.font="800 13px Vazirmatn,Tahoma";ctx.textAlign="center";ctx.fillText(String(i+1),cx+colW/2-26,cy+34);drawLabel(p,cx-7,cy+35,colW-55,14)});
 }else{
   const rowH=points.length===4?66:points.length===3?47:58;
   points.forEach((p,i)=>{const cy=areaY+10+i*rowH;rounded(ctx,x+28,cy,w-56,rowH-7,12,"rgba(255,255,255,.075)","rgba(228,196,125,.24)");ctx.fillStyle=colors[i%4];ctx.beginPath();ctx.arc(x+w-58,cy+(rowH-7)/2,14,0,Math.PI*2);ctx.fill();drawCheck(x+w-58,cy+(rowH-7)/2, "#172b43");drawLabel(p,x+w/2-4,cy+(rowH-7)/2+5,w-150,14)});
 }
 ctx.restore();
}
const originalDraw=window.draw;
if(typeof originalDraw==="function"&&!window.__majidAiDrawWrapped){
 window.draw=function(text,index,total,img,progress){originalDraw.apply(this,arguments);const scene=window.aiVisualScenes&&window.aiVisualScenes[index];if(scene)drawVisual(scene)};
 window.__majidAiDrawWrapped=true;
}
})();