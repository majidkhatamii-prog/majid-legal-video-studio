(() => {
"use strict";
const $=id=>document.getElementById(id);
if(window.__majidProductionPipeline)return;
window.__majidProductionPipeline=true;
const old=$("aiWriter");
if(old)old.hidden=true;
const root=document.querySelector("main .panel:first-child");
if(!root)return;
const panel=document.createElement("section");
panel.id="productionPipeline";
panel.style.cssText="margin:14px 0;padding:16px;border:1px solid #c7a45e;border-radius:16px;background:linear-gradient(145deg,#fffdf8,#f4f0e6);box-shadow:0 8px 24px #172b4b0d";
panel.innerHTML='<h3 style="margin:0 0 7px;color:#172b4b;font-size:16px">استودیوی تولید خودکار ویدئوی حقوقی</h3><p style="font-size:12px;line-height:2;color:#657184;margin:0 0 12px">سناریوی نهایی را خودت در کادر «سناریو» وارد کن. استودیو آن را به صحنه‌های منظم تقسیم می‌کند، برای هر صحنه تصویر موضوعی و عناصر گرافیکی آماده می‌کند و پیش‌نمایش می‌سازد؛ بدون نیاز به Qwen یا کلید API.</p><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0"><div style="background:#fff;border:1px solid #e7e0d1;border-radius:10px;padding:10px"><b style="font-size:12px">۱. سناریو</b><div style="font-size:11px;color:#657184">متن تأییدشده شما</div></div><div style="background:#fff;border:1px solid #e7e0d1;border-radius:10px;padding:10px"><b style="font-size:12px">۲. صحنه‌بندی</b><div style="font-size:11px;color:#657184">تقسیم خودکار متن</div></div><div style="background:#fff;border:1px solid #e7e0d1;border-radius:10px;padding:10px"><b style="font-size:12px">۳. تصویر و گرافیک</b><div style="font-size:11px;color:#657184">عکس موضوعی و وکتور</div></div><div style="background:#fff;border:1px solid #e7e0d1;border-radius:10px;padding:10px"><b style="font-size:12px">۴. تدوین</b><div style="font-size:11px;color:#657184">پیش‌نمایش و خروجی MP4</div></div></div><div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" id="pipelinePrepare" style="flex:1 1 220px;background:linear-gradient(135deg,#176447,#21815b)">تقسیم سناریو و آماده‌سازی صحنه‌ها</button><button type="button" id="pipelinePreview" style="flex:1 1 150px;background:#eee9dd;color:#263650;box-shadow:none">پیش‌نمایش</button></div><div id="pipelineStatus" role="status" aria-live="polite" style="margin-top:10px;padding:10px 12px;border-radius:9px;background:#eef2f4;color:#344054;font-size:12px;line-height:1.9">سناریو را در کادر پایین وارد کن؛ این بخش متن حقوقی را تغییر نمی‌دهد و ماده یا مجازات قانونی تولید نمی‌کند.</div><p style="font-size:11px;line-height:1.9;color:#7a6a4b;margin:8px 0 0">توجه: تصاویر فعلی از بانک عکس و وکتور رایگان انتخاب می‌شوند؛ تولید تصویر سینمایی تازه با مدل مولد، گویندگی فارسی ویدئویی و سرویس‌های آنلاین نامحدود هنوز به این نسخه اضافه نشده‌اند.</p>';
const anchor=$("headline");
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(panel,anchor);
const status=(msg,kind="")=>{const el=$("pipelineStatus");if(el){el.textContent=msg;el.style.background=kind==="error"?"#fff0ee":kind==="ok"?"#edf7ef":"#eef2f4";el.style.color=kind==="error"?"#8b2929":kind==="ok"?"#176447":"#344054"}};
function splitSentences(text){
 return String(text||"").replace(/\r/g,"\n").split(/\n+|(?<=[.!؟?؛])\s+/u).map(x=>x.trim()).filter(Boolean);
}
function balance(items,count){
 const groups=Array.from({length:count},()=>[]);
 items.forEach((item,i)=>groups[Math.min(count-1,Math.floor(i*count/items.length))].push(item));
 return groups.map(g=>g.join(" ").trim()).filter(Boolean);
}
function makeScenes(){
 const field=$("script"),raw=field&&field.value.trim();
 if(!raw)throw new Error("ابتدا سناریوی کامل و تأییدشده را در کادر سناریو وارد کن.");
 let parts=splitSentences(raw);
 if(parts.length<2)throw new Error("سناریو باید دست‌کم دو جمله داشته باشد تا به صحنه تقسیم شود.");
 const count=Math.max(3,Math.min(7,Math.ceil(parts.length/2)));
 const groups=balance(parts,count);
 field.value=groups.join("\n");
 window.__majidPipelineScenes=groups;
 window.__majidPipelineReady=true;
 return groups;
}
$("pipelinePrepare").addEventListener("click",()=>{
 try{
  const scenes=makeScenes();
  status("سناریو بدون بازنویسی به "+scenes.length+" صحنه تقسیم شد. اکنون تصاویر موضوعی و وکتورها برای پیش‌نمایش آماده می‌شوند.","ok");
  const preview=$("previewBtn");
  if(preview)preview.click();
 }catch(e){status(e.message,"error")}
});
$("pipelinePreview").addEventListener("click",()=>{
 const btn=$("previewBtn");
 if(!btn){status("دکمه پیش‌نمایش در نسخه فعلی پیدا نشد.","error");return}
 if(!$("script").value.trim()){status("ابتدا سناریو را وارد کن.","error");return}
 btn.click();
});
function phrases(text){
 const raw=String(text||"").split(/[،؛,:：]/).map(x=>x.trim()).filter(Boolean);
 if(raw.length>=2)return raw.slice(0,3);
 const words=String(text||"").split(/\s+/).filter(Boolean);
 const out=[];const size=Math.max(2,Math.ceil(words.length/3));
 for(let i=0;i<words.length&&out.length<3;i+=size)out.push(words.slice(i,i+size).join(" "));
 return out.length?out:["نکته کلیدی"];
}
const baseDraw=window.draw;
if(typeof baseDraw==="function"){
 window.draw=function(text,index,total,img,progress){
  baseDraw.apply(this,arguments);
  const c=$("screen");if(!c)return;
  const g=c.getContext("2d");if(!g)return;
  const labels=phrases(text);
  g.save();
  const x=58,y=940,w=604,h=86,gap=10,n=Math.min(3,labels.length),cardW=(w-gap*(n-1))/n;
  for(let i=0;i<n;i++){
   const xx=x+i*(cardW+gap);
   g.shadowColor="rgba(0,0,0,.18)";g.shadowBlur=9;g.shadowOffsetY=3;
   g.fillStyle="rgba(16,29,53,.94)";g.beginPath();g.roundRect(xx,y,cardW,74,12);g.fill();
   g.shadowColor="transparent";g.shadowBlur=0;g.shadowOffsetY=0;
   g.strokeStyle="#c7a45e";g.lineWidth=1.5;g.stroke();
   g.fillStyle="#e4c47d";g.font="700 13px Vazirmatn,Tahoma";g.textAlign="center";g.direction="rtl";g.fillText("نکته "+(i+1).toLocaleString("fa-IR"),xx+cardW/2,y+22);
   let label=labels[i]||"";
   g.fillStyle="#fff8e9";g.font="600 13px Vazirmatn,Tahoma";
   while(label.length>7&&g.measureText(label).width>cardW-14)label=label.slice(0,-2)+"…";
   g.fillText(label,xx+cardW/2,y+49,cardW-14);
  }
  g.restore();
 };
}
})();