(() => {
"use strict";
const $=id=>document.getElementById(id);
const style=document.createElement("style");
style.textContent="#aiWriter{border:1px solid #d9cba9;background:#fffdf8;border-radius:14px;padding:14px;margin:12px 0}#aiWriter h3{font-size:14px;color:#172b4b;margin:0 0 8px}#aiWriter .grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}#aiWriter label{margin:8px 0 5px;font-size:12px}#aiWriter input,#aiWriter select,#aiWriter textarea{font-size:13px;padding:9px 10px}#aiWriter .wide{grid-column:1/-1}#aiWriter button{margin:10px 0 0;background:linear-gradient(135deg,#176447,#21815b)}#aiWriter .note{font-size:11px;line-height:1.8;color:#6d7888;margin:8px 0}#aiWriterStatus{font-size:12px;line-height:1.8;padding:8px 10px;border-radius:9px;background:#f1f3f5;margin-top:9px}#aiWriterStatus[data-kind=error]{background:#fff0ee;color:#8b2929}@media(max-width:480px){#aiWriter .grid{grid-template-columns:1fr}#aiWriter .wide{grid-column:auto}}";
document.head.append(style);
const root=document.querySelector("main .panel:first-child"),heading=root&&root.querySelector("h2");
if(!root||!heading||$("aiWriter"))return;
const panel=document.createElement("section");panel.id="aiWriter";
panel.innerHTML='<h3>✦ دستیار هوشمند تولید ویدئو</h3><div class="grid"><div class="wide"><label for="aiTopic">فقط موضوع ویدئو را بنویسید</label><input id="aiTopic" placeholder="مثلاً: خودداری فروشنده از تنظیم سند رسمی" maxlength="500"></div><div><label for="aiProvider">موتور هوش مصنوعی</label><select id="aiProvider"><option value="openai">ChatGPT (API)</option><option value="ollama">Qwen محلی (بدون هزینه API)</option></select></div><div><label for="aiDuration">مدت ویدئو</label><select id="aiDuration"><option value="30">۳۰ ثانیه</option><option value="45">۴۵ ثانیه</option><option value="60" selected>۶۰ ثانیه</option><option value="75">۷۵ ثانیه</option><option value="90">۹۰ ثانیه</option></select></div><div class="wide" id="aiOpenAISettings"><label for="aiApiKey">کلید API چت‌جی‌پی‌تی</label><input id="aiApiKey" type="password" autocomplete="off" placeholder="کلید API فقط برای همین درخواست"><label for="aiOpenAIModel">مدل</label><select id="aiOpenAIModel"><option value="gpt-6-luna" selected>GPT-6 Luna (اقتصادی)</option><option value="gpt-6.1-sol">GPT-6.1 Sol</option></select></div><div class="wide" id="aiQwenSettings" hidden><label for="aiQwenModel">نام مدل Ollama</label><input id="aiQwenModel" value="qwen2.5:1.5b"><p class="note">برای این گزینه باید Ollama و مدل Qwen روی رایانه نصب و اجرا باشند.</p></div><div class="wide"><details><summary style="cursor:pointer;font-size:12px;font-weight:700">منبع یا نکته حقوقی (اختیاری)</summary><textarea id="aiLegalSource" rows="3" placeholder="متن ماده قانونی یا منبع معتبر را اینجا وارد کنید."></textarea></details></div></div><button type="button" id="aiGenerateBtn">ساخت سناریو و صحنه‌های تصویری</button><div id="aiWriterStatus" role="status">موضوع را وارد کنید تا سناریو، قلاب آغازین، پایان‌بندی و طرح‌های تصویری ساخته شود.</div><p class="note">کلید API در صفحه ذخیره نمی‌شود. مدل ممکن است در استناد حقوقی خطا کند؛ پیش از انتشار، مواد قانونی را بررسی کنید.</p>';
heading.insertAdjacentElement("afterend",panel);
const status=(m,k="")=>{const e=$("aiWriterStatus");e.textContent=m;e.dataset.kind=k};
$("aiProvider").addEventListener("change",()=>{const cloud=$("aiProvider").value==="openai";$("aiOpenAISettings").hidden=!cloud;$("aiQwenSettings").hidden=cloud});
$("aiGenerateBtn").addEventListener("click",async()=>{
 const topic=$("aiTopic").value.trim(),provider=$("aiProvider").value,api_key=provider==="openai"?$("aiApiKey").value.trim():"";
 if(!topic){status("موضوع را وارد کنید.","error");return}
 if(provider==="openai"&&!api_key){status("کلید API لازم است؛ یا Qwen محلی را انتخاب کنید.","error");return}
 const btn=$("aiGenerateBtn");btn.disabled=true;status("در حال تولید سناریو و صحنه‌های تصویری...");
 try{
  const res=await fetch("http://127.0.0.1:8765/generate-script",{method:"POST",mode:"cors",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider,api_key,model:provider==="openai"?$("aiOpenAIModel").value:$("aiQwenModel").value.trim(),topic,duration:Number($("aiDuration").value),legal_source:$("aiLegalSource").value.trim()})});
  const result=await res.json();if(!res.ok||!result.ok)throw new Error(result.error||"پاسخ مدل دریافت نشد.");
  const data=result.data;if(!Array.isArray(data.scenes)||data.scenes.length<3)throw new Error("ساختار سناریو معتبر نیست.");
  const scenes=data.scenes.slice(0,9).map(s=>({narration:String(s.narration||"").trim(),visual_type:["flow","checklist","comparison","timeline","icon"].includes(s.visual_type)?s.visual_type:"icon",visual_title:String(s.visual_title||"").slice(0,70),visual_points:Array.isArray(s.visual_points)?s.visual_points.slice(0,4).map(String):[]}));
  if(scenes.some(s=>!s.narration))throw new Error("یکی از صحنه‌ها متن ندارد.");
  $("headline").value=String(data.title||"نکته حقوقی").slice(0,100);$("script").value=scenes.map(s=>s.narration).join("\n");
  window.aiVisualScenes=scenes;
  $("status").textContent="سناریوی هوشمند آماده شد؛ پیش‌نمایش بگیرید و سپس ویدئو را بسازید.";
  status("سناریو و "+scenes.length+" صحنه تصویری آماده شد.","ok");
  $("script").scrollIntoView({behavior:"smooth",block:"center"});
 }catch(e){status("خطا: "+e.message,"error")}
 finally{btn.disabled=false}
});
function drawVisual(s){
 if(!s||!s.visual_points||!s.visual_points.length)return;
 const c=$("screen"),g=c&&c.getContext("2d");if(!g)return;
 const pts=s.visual_points,colors=["#c7a45e","#8fb7d8","#8bc5a2","#d9a18f"];
 g.save();g.direction="rtl";g.textAlign="center";g.fillStyle="rgba(12,24,42,.94)";g.strokeStyle="#c7a45e";g.lineWidth=2;g.beginPath();g.roundRect(75,845,570,145,18);g.fill();g.stroke();
 g.fillStyle="#e7c982";g.font="700 19px Vazirmatn,Tahoma";g.fillText(s.visual_title||"نکته‌های کلیدی",360,875);
 if(s.visual_type==="checklist"){pts.forEach((v,i)=>{const y=913+i*25;g.strokeStyle=colors[i%4];g.beginPath();g.roundRect(570,y-13,15,15,3);g.stroke();g.fillStyle="#fff";g.font="15px Vazirmatn,Tahoma";g.textAlign="right";g.fillText(v.slice(0,42),548,y,440)})}
 else if(s.visual_type==="comparison"){pts.forEach((v,i)=>{const x=i%2?500:220,y=920+Math.floor(i/2)*31;g.fillStyle=colors[i%4];g.beginPath();g.arc(x, y-5,5,0,Math.PI*2);g.fill();g.fillStyle="#fff";g.font="14px Vazirmatn,Tahoma";g.fillText(v.slice(0,25),x,y+15,230)})}
 else{const gap=470/Math.max(1,pts.length-1),start=360-gap*(pts.length-1)/2;pts.forEach((v,i)=>{const x=start+i*gap;g.fillStyle=colors[i%4];g.beginPath();g.arc(x,933,13,0,Math.PI*2);g.fill();g.fillStyle="#172b4b";g.font="bold 13px Vazirmatn,Tahoma";g.fillText(String(i+1),x,938);g.fillStyle="#fff";g.font="13px Vazirmatn,Tahoma";g.fillText(v.slice(0,22),x,967,125);if(i<pts.length-1){g.strokeStyle="#d6bd82";g.lineWidth=3;g.beginPath();g.moveTo(x+18,933);g.lineTo(x+gap-18,933);g.stroke()}})}
 g.restore();
}
const oldDraw=window.draw;if(typeof oldDraw==="function"&&!window.__aiDrawWrapped){window.draw=function(t,i,n,img,p){oldDraw(t,i,n,img,p);if(window.aiVisualScenes&&window.aiVisualScenes[i])drawVisual(window.aiVisualScenes[i])};window.__aiDrawWrapped=true}
})();