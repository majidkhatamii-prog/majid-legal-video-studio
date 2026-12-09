(() => {
"use strict";
const $=id=>document.getElementById(id);
if(window.__majidAiStudioManualV3)return;
window.__majidAiStudioManualV3=true;
const style=document.createElement("style");
style.textContent="#aiWriter{border:1px solid #d9cba9;background:linear-gradient(145deg,#fffdf8,#f8f5ed);border-radius:16px;padding:15px;margin:14px 0;box-shadow:0 8px 24px #172b4b0d}#aiWriter h3{font-size:15px;color:#172b4b;margin:0 0 7px}#aiWriter .ai-intro{font-size:12px;line-height:1.9;color:#657184;margin:0 0 12px}#aiWriter label{display:block;margin:8px 0 5px;font-size:12px;font-weight:700}#aiWriter input,#aiWriter textarea{font-size:13px;padding:9px 10px;width:100%;border:1px solid #d9dce2;border-radius:10px;font-family:inherit}#aiWriter textarea{min-height:180px;line-height:2;resize:vertical}#aiWriter button{margin:9px 0 0;background:linear-gradient(135deg,#176447,#21815b)}#aiWriter .ai-note{font-size:11px;line-height:1.9;color:#6d7888;margin:8px 0 0}#aiWriterStatus{font-size:12px;line-height:1.9;padding:9px 11px;border-radius:9px;background:#eef2f4;margin-top:10px;color:#344054}#aiWriterStatus[data-kind=error]{background:#fff0ee;color:#8b2929}#aiWriterStatus[data-kind=ok]{background:#edf7ef;color:#176447}";
document.head.append(style);
const root=document.querySelector("main .panel:first-child"),heading=root&&root.querySelector("h2");
if(!root||!heading||$("aiWriter"))return;
const panel=document.createElement("section");panel.id="aiWriter";
panel.innerHTML='<h3>✦ آماده‌سازی هوشمند سناریوی حقوقی</h3><p class="ai-intro">متن تأییدشده خودت را وارد کن. هر پاراگراف یک صحنه می‌شود؛ اگر متن یک‌تکه باشد، بر اساس پایان جمله‌ها تقسیم می‌شود. هیچ مدل زبانی یا کلید API لازم نیست.</p><label for="aiManualTitle">عنوان ویدئو</label><input id="aiManualTitle" maxlength="100" placeholder="مثلاً: مسئولیت راننده پس از تصادف"><label for="aiManualScript">سناریوی کامل خودت</label><textarea id="aiManualScript" placeholder="صحنه اول: قلاب و طرح مسئله...&#10;&#10;صحنه دوم: توضیح حقوقی...&#10;&#10;صحنه سوم: راهکار و جمع‌بندی..."></textarea><button type="button" id="aiPrepareManual">آماده‌سازی سناریو و عناصر تصویری</button><div id="aiWriterStatus" role="status" aria-live="polite">سناریو را وارد کن؛ بعد از آماده‌سازی، از دکمه ساخت ویدئو استفاده کن.</div><p class="ai-note">نمودارها و کارت‌های تصویری به‌صورت گرافیکی و رایگان در مرورگر ساخته می‌شوند. تصاویر پس‌زمینه از بانک تصویری موجود انتخاب می‌شوند؛ تولید عکس هوش مصنوعی و گویندگی عصبی نامحدود رایگان نیست.</p>';
heading.insertAdjacentElement("afterend",panel);
const status=(message,kind="")=>{const el=$("aiWriterStatus");el.textContent=message;el.dataset.kind=kind};
function splitScenes(raw){
 let blocks=raw.replace(/\r/g,"\n").split(/\n\s*\n+/).map(x=>x.replace(/\s*\n\s*/g," ").trim()).filter(Boolean);
 if(blocks.length<2){
  const one=raw.replace(/\s*\n\s*/g," ").trim();
  blocks=one.split(/(?<=[.!؟?؛])\s+/).map(x=>x.trim()).filter(Boolean);
 }
 if(blocks.length===1 && blocks[0].length>260){
  const text=blocks[0],parts=[];for(let i=0;i<text.length;i+=220)parts.push(text.slice(i,i+220).trim());blocks=parts;
 }
 return blocks;
}
$("aiPrepareManual").addEventListener("click",()=>{
 const raw=$("aiManualScript").value.trim(),title=$("aiManualTitle").value.trim();
 if(!raw){status("ابتدا متن سناریو را وارد کن.","error");return}
 const scenes=splitScenes(raw);
 if(scenes.length<2){status("سناریو را به دست‌کم دو پاراگراف یا دو جمله تقسیم کن تا صحنه‌ها درست ساخته شوند.","error");return}
 if(scenes.length>12){status("تعداد صحنه‌ها زیاد است. متن را در حداکثر ۱۲ بخش تنظیم کن.","error");return}
 $("script").value=scenes.join("\n");
 if(title)$("headline").value=title;
 window.aiVisualScenes=scenes.map((text,index)=>({narration:text,visual_type:index===0?"flow":index===scenes.length-1?"checklist":"comparison",visual_title:index===0?"طرح مسئله":index===scenes.length-1?"راهکار عملی":"نکته حقوقی",visual_points:extractPoints(text)}));
 if(typeof window.draw==="function")window.draw(scenes[0],0,scenes.length,null,1);
 $("status").textContent="سناریوی خودت آماده است؛ "+scenes.length+" صحنه برای پیش‌نمایش و تدوین ساخته شد.";
 status("آماده شد: "+scenes.length+" صحنه. حالا پیش‌نمایش را بررسی کن و سپس ویدئو را بساز.","ok");
 $("script").scrollIntoView({behavior:"smooth",block:"center"});
});
function extractPoints(text){
 const parts=String(text).split(/[.!؟?؛،]/).map(x=>x.trim()).filter(x=>x.length>3);
 if(parts.length>=2)return parts.slice(0,3).map(x=>x.length>44?x.slice(0,42)+"…":x);
 const words=String(text).split(/\s+/);const mid=Math.ceil(words.length/2);
 return [words.slice(0,mid).join(" "),words.slice(mid).join(" ")].filter(Boolean).map(x=>x.length>44?x.slice(0,42)+"…":x);
}
window.drawLegalSceneOverlay=function(ctx,text,index,total){
 const points=extractPoints(text).slice(0,3);if(!points.length)return;
 const x=54,y=888,w=612,h=145;
 ctx.save();
 ctx.shadowColor="rgba(0,0,0,.28)";ctx.shadowBlur=15;ctx.shadowOffsetY=5;
 const grad=ctx.createLinearGradient(x,y,x+w,y+145);grad.addColorStop(0,"rgba(14,29,49,.97)");grad.addColorStop(1,"rgba(31,53,78,.97)");
 ctx.fillStyle=grad;ctx.beginPath();ctx.roundRect(x,y,w,h,20);ctx.fill();
 ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 ctx.strokeStyle="#c7a45e";ctx.lineWidth=2;ctx.stroke();
 ctx.direction="rtl";ctx.textAlign="right";ctx.fillStyle="#e8c77d";ctx.font="700 15px Vazirmatn,Tahoma";ctx.fillText("خلاصه این صحنه",x+w-22,y+27);
 const gap=points.length===3?190:points.length===2?280:560;
 points.forEach((point,i)=>{
  const right=x+w-18-i*gap;
  ctx.fillStyle=["#e8c77d","#83c5ce","#a7d3ae"][i%3];
  ctx.beginPath();ctx.arc(right-10,y+72,7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#fff8e9";ctx.font="600 13px Vazirmatn,Tahoma";ctx.textAlign="right";ctx.direction="rtl";
  let label=point;while(label.length>3&&ctx.measureText(label).width>gap-25)label=label.slice(0,-2)+"…";
  ctx.fillText(label,right-25,y+77,gap-30);
 });
 ctx.fillStyle="rgba(255,255,255,.55)";ctx.font="11px Vazirmatn,Tahoma";ctx.textAlign="left";ctx.direction="ltr";
 ctx.fillText(String(index+1).padStart(2,"0")+" / "+String(total).padStart(2,"0"),x+20,y+126);
 ctx.restore();
};
})();