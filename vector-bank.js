/* بانک وکتورهای رنگی استودیوی ویدئوی حقوقی مجید خاتمی
   هر طرح یک SVG معتبر با اجزای مستقل و رنگ‌پذیر است. */
(function(){
 const art={
 lawbook:'<path d="M48 55Q110 30 180 65v150Q110 180 48 205z" fill="#f4ead7"/><path d="M312 55Q250 30 180 65v150q70-35 132-10z" fill="#fffaf0"/><path d="M180 65v150" fill="none"/><path d="M75 90h78M75 120h78M75 150h78M207 90h78M207 120h78M207 150h78" fill="none"/><path d="M48 55Q110 30 180 65Q250 30 312 55v150q-62-25-132 10-70-35-132-10z" fill="none"/>',
 police:'<path d="M180 22l95 35v66q0 76-95 112-95-36-95-112V57z" fill="#2878a5"/><path d="M180 55l26 28 38 5-27 27 7 39-44-20-44 20 7-39-27-27 38-5z" fill="#f4c542"/><path d="M120 190q10-55 60-55t60 55" fill="#d9e7ee"/>',
 accident:'<path d="M35 150l22-52q8-18 27-18h80q20 0 28 18l18 52v42H35z" fill="#e95b55"/><path d="M72 90l-17 48h132l-18-48z" fill="#bfe4ef"/><circle cx="82" cy="194" r="20" fill="#25364a"/><circle cx="178" cy="194" r="20" fill="#25364a"/><path d="M220 150l18-52q8-18 27-18h40q20 0 28 18l12 52v42H220z" fill="#2878a5"/><path d="M255 90l-17 48h105l-18-48z" fill="#c9e7ed"/><circle cx="260" cy="194" r="20" fill="#25364a"/><circle cx="325" cy="194" r="20" fill="#25364a"/><path d="M190 28l-25 52 32 12-30 48 68-72-35-12 20-28" fill="#f4c542"/>',
 car:'<path d="M35 145l25-60q8-18 28-18h180q20 0 30 18l27 60v50H35z" fill="#2878a5"/><path d="M100 72L78 135h205l-28-63z" fill="#c9e7ed"/><circle cx="98" cy="195" r="22" fill="#25364a"/><circle cx="275" cy="195" r="22" fill="#25364a"/>',
 property:'<path d="M28 112L180 20l152 92v112H28z" fill="#e9a35b"/><path d="M145 224v-88h70v88" fill="#8e6cbb"/><path d="M65 130h55v48H65zM240 130h55v48h-55z" fill="#bfe4ef"/><path d="M28 112L180 20l152 92" fill="none"/>',
 contract:'<path d="M78 25h165l42 42v170H78z" fill="#fffaf0"/><path d="M243 25v42h42" fill="#e9a35b"/><path d="M110 95h140M110 130h140M110 165h95" fill="none"/><path d="M112 198q35-35 65-4t65-8" fill="none"/><circle cx="245" cy="190" r="28" fill="#e95b55"/>',
 signature:'<path d="M55 35h250v180H55z" fill="#fffaf0"/><path d="M90 80h180M90 115h180M90 150h100" fill="none"/><path d="M90 190q35-55 65-8t55-18 55-8" fill="none"/><path d="M225 30l35 35-120 120-48 16 16-48z" fill="#2878a5"/>',
 court:'<path d="M25 85l155-70 155 70z" fill="#e9a35b"/><path d="M50 215h260M70 95v110M140 95v110M220 95v110M290 95v110" fill="none"/><path d="M50 215h260" stroke="#2878a5" stroke-width="14"/>',
 justice:'<path d="M180 25v180M75 65h210M180 65l-75 55M180 65l75 55" fill="none"/><path d="M105 120l-42 65h84zM255 120l-42 65h84z" fill="#f4c542"/><path d="M45 190q60 28 120 0M195 190q60 28 120 0" fill="none"/>',
 family:'<circle cx="180" cy="70" r="34" fill="#e9a35b"/><circle cx="90" cy="112" r="25" fill="#2878a5"/><circle cx="270" cy="112" r="25" fill="#e95b55"/><path d="M115 220q0-85 65-85t65 85M20 220q0-65 70-65t70 65M200 220q0-65 70-65t70 65" fill="#70b7a4"/>',
 criminal:'<path d="M180 20l115 45v80q0 70-115 105Q65 215 65 145V65z" fill="#2878a5"/><path d="M125 110h110M180 70v80" fill="none"/><circle cx="180" cy="120" r="30" fill="#e95b55"/>',
 theft:'<path d="M85 90q0-70 95-70t95 70v125H85z" fill="#25364a"/><path d="M130 105h100M130 145h100" fill="none"/><path d="M110 65l70-40 70 40" fill="#e9a35b"/>',
 fraud:'<path d="M65 35h230v180H65z" fill="#fffaf0"/><path d="M105 80h150M105 120h150M105 160h95" fill="none"/><circle cx="245" cy="170" r="38" fill="#e95b55"/><path d="M225 150l40 40M265 150l-40 40" fill="none"/>',
 evidence:'<path d="M60 35h240v180H60z" fill="#fffaf0"/><circle cx="145" cy="105" r="38" fill="#70b7a4"/><path d="M175 135l65 65" fill="none"/><path d="M205 80h65M205 115h65M95 175h175" fill="none"/>',
 inheritance:'<path d="M30 110L180 20l150 90v115H30z" fill="#e9a35b"/><path d="M145 225v-85h70v85" fill="#8e6cbb"/><circle cx="100" cy="145" r="18" fill="#2878a5"/><circle cx="260" cy="145" r="18" fill="#e95b55"/>',
 judge:'<circle cx="180" cy="62" r="34" fill="#e9a35b"/><path d="M115 160q5-65 65-65t65 65" fill="#25364a"/><path d="M65 205h230v-35H65z" fill="#8e6cbb"/><path d="M135 125h90" fill="none"/><path d="M145 40h70" fill="none"/>',
 verdict:'<path d="M78 25h165l42 42v170H78z" fill="#fffaf0"/><path d="M243 25v42h42" fill="#e9a35b"/><path d="M110 100h140M110 135h140M110 170h85" fill="none"/><circle cx="235" cy="185" r="32" fill="#70b7a4"/><path d="M218 185l12 13 24-29" fill="none"/>',
 courtroom:'<path d="M25 80l155-60 155 60z" fill="#e9a35b"/><path d="M45 215h270M65 90v115M135 90v115M225 90v115M295 90v115" fill="none"/><path d="M110 155h140v45H110z" fill="#2878a5"/><circle cx="180" cy="125" r="22" fill="#e95b55"/>'
 };
 const bank={};
 Object.keys(art).forEach((kind,i)=>{
   bank[kind]=[0,1,2,3].map(n=>{
     const accent=['#247BA0','#70C1B3','#F25F5C','#F2C14E','#8E6CBB','#5B8E7D','#E07A5F'][((i+n)%7)];
     return art[kind]+'<circle cx="'+(48+n*82)+'" cy="28" r="7" fill="'+accent+'" stroke="none"/>';
   });
 });
 window.LEGAL_VECTOR_BANK=bank;
})();