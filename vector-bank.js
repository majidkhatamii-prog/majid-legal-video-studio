/* بانک وکتورهای اختصاصی استودیوی ویدئوی حقوقی مجید خاتمی
   همه طرح‌ها SVG برداری مستقل‌اند و برای استفاده داخل ویدئو طراحی شده‌اند. */
(function(){
 const line='#f1d89c', gold='#c5a45b', dark='#172b43';
 const wrap=a=>'<g stroke="'+line+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+a+'</g>';
 const fill=(a)=>'<g stroke="'+line+'" stroke-width="7" stroke-linejoin="round" fill="'+gold+'" fill-opacity=".22">'+a+'</g>';
 const bank={
 police:[
 fill('<path d="M180 20l90 32v62q0 74-90 112-90-38-90-112V52z"/><circle cx="180" cy="92" r="29" fill="none"/><path d="M125 190q5-58 55-58t55 58" fill="none"/><path d="M145 58l35-26 35 26"/>'),
 wrap('<path d="M35 160l22-58q8-20 28-20h190q20 0 28 20l22 58v38H35z"/><path d="M92 88l-18 55h212l-18-55z"/><circle cx="95" cy="198" r="19"/><circle cx="265" cy="198" r="19"/><path d="M145 64h70M158 48h44v16h-44z"/>'),
 fill('<path d="M180 20l24 52 57 8-41 40 10 58-50-27-50 27 10-58-41-40 57-8z"/><circle cx="180" cy="112" r="24" fill="none"/><path d="M135 184q45-50 90 0" fill="none"/>'),
 wrap('<path d="M75 45h210v165H75z"/><path d="M110 45v-18h140v18M180 45v165M75 95h210M75 160h210"/><circle cx="180" cy="126" r="30"/>')
 ],
 accident:[
 fill('<path d="M15 148l22-48q8-18 27-18h75q20 0 28 18l17 48v40H15z"/><path d="M55 87l-15 49h116l-17-49z" fill="none"/><circle cx="58" cy="190" r="16"/><circle cx="142" cy="190" r="16"/><path d="M205 148l22-48q8-18 27-18h75q20 0 28 18l-17 48v40H205z"/><path d="M245 87l-15 49h116l-17-49z" fill="none"/><circle cx="248" cy="190" r="16"/><circle cx="332" cy="190" r="16"/>'),
 wrap('<path d="M12 154l22-53q8-18 26-18h80q18 0 28 18l16 53v32H12zM205 154l22-53q8-18 26-18h80q18 0 28 18l-16 53v32h-140z"/><path d="M55 87l-16 52h118l-18-52M248 87l-16 52h118l-18-52"/><circle cx="60" cy="188" r="15"/><circle cx="145" cy="188" r="15"/><circle cx="250" cy="188" r="15"/><circle cx="335" cy="188" r="15"/><path d="M180 42l-18 38 28 10-26 38 48-48-29-9 18-29"/>'),
 fill('<path d="M22 154l22-50q8-18 26-18h72q18 0 27 18l15 50v35H22zM190 154l22-50q8-18 26-18h72q18 0 27 18l-15 50v35H190z"/><path d="M58 92l-14 48h119l-18-48M226 92l-14 48h119l-18-48" fill="none"/><circle cx="65" cy="190" r="15"/><circle cx="145" cy="190" r="15"/><circle cx="233" cy="190" r="15"/><circle cx="313" cy="190" r="15"/><path d="M178 35l-10 25 22 8-20 24 35-20-19-9 10-28" fill="none"/>'),
 wrap('<path d="M35 165h95l30-55 24 42 25-72 24 85h92"/><path d="M55 205h250"/><path d="M180 28v30M165 43h30"/>')
 ],
 car:[
 fill('<path d="M35 150l24-58q8-20 28-20h150q20 0 31 20l28 58v48H35z"/><path d="M95 76L72 138h205l-30-62z" fill="none"/><circle cx="98" cy="198" r="20"/><circle cx="260" cy="198" r="20"/>'),
 wrap('<path d="M22 158l20-48q8-20 28-20h160q20 0 30 20l28 48v35H22z"/><path d="M82 92l-20 55h210l-28-55z"/><circle cx="85" cy="193" r="18"/><circle cx="255" cy="193" r="18"/><path d="M25 164h-14M325 164h14"/>'),
 fill('<path d="M55 150l20-62q8-20 28-20h120q20 0 32 20l30 62v48H55z"/><path d="M110 70l-25 70h190l-30-70z" fill="none"/><circle cx="112" cy="198" r="21"/><circle cx="250" cy="198" r="21"/><path d="M55 162h260"/>'),
 wrap('<path d="M40 145h280v58H40z"/><path d="M78 145l22-65h160l22 65"/><circle cx="100" cy="205" r="22"/><circle cx="260" cy="205" r="22"/><path d="M120 110h120M180 80v65"/>')
 ],
 property:[
 fill('<path d="M25 112L180 20l155 92v118H25z"/><path d="M145 230v-88h70v88M70 130h52v48H70zM238 130h52v48h-52z" fill="none"/>'),
 wrap('<path d="M45 105L180 22l135 83v125H45z"/><path d="M145 230v-82h70v82M80 130h45v45H80zM235 130h45v45h-45z"/><path d="M180 22v-12"/>'),
 fill('<path d="M65 42h230v180H65z"/><path d="M95 82h170M95 122h170M95 162h100" fill="none"/><path d="M180 15l32 27-32 27-32-27z"/>'),
 wrap('<path d="M25 118l155-95 155 95M55 105v125h250V105M145 230v-85h70v85"/><path d="M80 130h42v42H80zM238 130h42v42h-42z"/><path d="M180 22v-12"/>')
 ],
 contract:[
 fill('<path d="M85 25h160l35 35v165H85z"/><path d="M245 25v42h35M115 92h130M115 125h130M115 158h90" fill="none"/><path d="M115 190q35-35 65 0t65-5" fill="none"/>'),
 wrap('<path d="M70 30h175l45 45v160H70zM245 30v45h45"/><path d="M105 105h150M105 140h150M105 175h90"/><path d="M110 205q40-40 75 0t65-8"/>'),
 fill('<path d="M180 20l24 60 64 8-48 44 12 64-52-31-52 31 12-64-48-44 64-8z"/>'),
 wrap('<rect x="50" y="45" width="260" height="170" rx="14"/><path d="M85 88h190M85 125h190M85 162h110"/><path d="M190 178l20 20 45-48"/>')
 ],
 signature:[
 wrap('<path d="M75 28h210v190H75zM110 75h140M110 110h140"/><path d="M105 180q35-55 65-10t55-18 35-4"/>'),
 fill('<path d="M220 25l38 38-130 130-58 20 20-58z"/><path d="M90 195l-20 18 58-20" fill="none"/>'),
 wrap('<circle cx="180" cy="120" r="95" stroke-dasharray="8 10"/><path d="M110 135q30-80 60-20t55-15 30 30"/>'),
 fill('<path d="M70 35h220v175H70z"/><path d="M105 80h150M105 115h150M105 150h80" fill="none"/><path d="M115 180q40-42 65-3t65-12" fill="none"/>')
 ],
 court:[
 fill('<path d="M35 80l145-65 145 65z"/><path d="M55 215h250M75 90v115M145 90v115M215 90v115M285 90v115" fill="none"/>'),
 wrap('<path d="M180 20v190M90 62h180M180 62L95 115M180 62l85 53"/><path d="M65 115l-40 70h80zM295 115l-40 70h80z"/><path d="M35 190q30 20 60 0M265 190q30 20 60 0"/>'),
 fill('<path d="M65 35h230v180H65z"/><path d="M105 80h150M105 120h150M105 160h100" fill="none"/><path d="M180 15v20"/>'),
 wrap('<path d="M50 215h260M75 215V95h210v120M105 95l75-65 75 65"/><path d="M120 130h120M120 165h120"/><path d="M160 215v-35h40v35"/>')
 ],
 justice:[
 wrap('<path d="M180 25v180M100 65h160M180 65l-75 55M180 65l75 55"/><path d="M105 120l-40 65h80zM255 120l-40 65h80zM45 190q60 30 120 0M195 190q60 30 120 0"/>'),
 fill('<path d="M180 20l120 65v100l-120 40L60 185V85z"/><path d="M120 130l40 40 85-95" fill="none"/>'),
 wrap('<path d="M180 25v180M80 75h200M180 75L95 130M180 75l85 55"/><path d="M60 130l-35 55h70zM300 130l-35 55h70zM30 190q35 20 70 0M260 190q35 20 70 0"/>'),
 fill('<circle cx="180" cy="120" r="95"/><path d="M130 125l35 35 75-85" fill="none"/>')
 ],
 family:[
 wrap('<circle cx="180" cy="75" r="34"/><circle cx="90" cy="115" r="24"/><circle cx="270" cy="115" r="24"/><path d="M115 220q0-85 65-85t65 85M20 220q0-65 70-65t70 65M200 220q0-65 70-65t70 65"/>'),
 fill('<path d="M180 45c-65-65-140 20 0 125 140-105 65-190 0-125z"/><path d="M55 220q125-90 250 0" fill="none"/>'),
 wrap('<path d="M55 55h250v165H55z"/><path d="M95 105h170M95 145h170M95 185h90"/><circle cx="180" cy="35" r="16"/>'),
 fill('<circle cx="125" cy="85" r="32"/><circle cx="235" cy="85" r="32"/><circle cx="180" cy="145" r="28"/><path d="M55 220q5-70 70-70t70 70M165 220q5-55 55-55t55 55M110 220q5-45 45-45" fill="none"/>')
 ],
 criminal:[
 fill('<path d="M180 20l120 45v80q0 70-120 110Q60 215 60 145V65z"/><path d="M125 120h110M180 75v90" fill="none"/>'),
 wrap('<circle cx="180" cy="100" r="62"/><path d="M145 100h70M180 65v70"/><path d="M105 175l-35 45M255 175l35 45"/>'),
 fill('<path d="M85 35h190v185H85z"/><path d="M120 85h120M120 125h120M120 165h80" fill="none"/><path d="M145 25v20M215 25v20"/>'),
 wrap('<path d="M80 55h200v150H80z"/><path d="M115 95h130M115 135h130M115 175h70"/><circle cx="180" cy="30" r="14"/>')
 ],
 theft:[
 wrap('<path d="M90 95q0-75 90-75t90 75v115H90z"/><path d="M135 105h90M135 145h90"/><path d="M180 105v40"/><path d="M125 210v-20M235 210v-20"/>'),
 fill('<path d="M80 55h200v160H80z"/><path d="M125 55V35h110v20M120 100h120M120 140h120M120 180h80" fill="none"/>'),
 wrap('<path d="M60 200l20-110 65-45 65 45 20 110z"/><path d="M115 105h130M145 145h70"/><path d="M180 20v-10"/>'),
 fill('<path d="M180 20l110 60v85l-110 60L70 165V80z"/><path d="M125 120l35 35 75-85" fill="none"/>')
 ],
 fraud:[
 wrap('<path d="M65 35h230v180H65z"/><path d="M105 80h150M105 120h150M105 160h95"/><path d="M215 165l22 22 48-55"/>'),
 fill('<circle cx="180" cy="120" r="90"/><path d="M120 120h120M180 60v120" fill="none"/><path d="M145 85l70 70M215 85l-70 70" fill="none"/>'),
 wrap('<path d="M80 40h200v175H80z"/><path d="M110 85h140M110 125h140M110 165h80"/><path d="M250 25l30 30"/>'),
 fill('<path d="M180 20l105 55v90l-105 55L75 165V75z"/><path d="M130 110l35 35 70-75" fill="none"/>')
 ],
 evidence:[
 wrap('<path d="M70 35h220v175H70z"/><circle cx="145" cy="105" r="32"/><path d="M195 85h65M195 120h65M105 170h150"/>'),
 fill('<path d="M180 20l90 40v60q0 65-90 100-90-35-90-100V60z"/><circle cx="180" cy="115" r="35" fill="none"/><path d="M180 80v70M145 115h70" fill="none"/>'),
 wrap('<circle cx="145" cy="105" r="45"/><path d="M178 138l70 70M110 105h70M145 70v70"/><path d="M225 35h80v65h-80z"/>'),
 fill('<path d="M75 30h210v180H75z"/><path d="M110 75h140M110 115h140M110 155h80" fill="none"/><circle cx="260" cy="190" r="28"/>')
 ],
 inheritance:[
 wrap('<path d="M35 105L180 20l145 85v115H35z"/><path d="M145 220v-80h70v80"/><path d="M180 25v-12"/><circle cx="105" cy="145" r="18"/><circle cx="255" cy="145" r="18"/>'),
 fill('<path d="M180 20l110 65v100l-110 45L70 185V85z"/><path d="M125 130l35 35 75-85" fill="none"/>'),
 wrap('<path d="M80 35h200v180H80z"/><path d="M115 80h130M115 120h130M115 160h80"/><path d="M180 15v20"/>'),
 fill('<circle cx="180" cy="65" r="30"/><circle cx="95" cy="125" r="25"/><circle cx="265" cy="125" r="25"/><path d="M130 220q0-75 50-75t50 75M20 220q0-60 75-60t75 60M190 220q0-60 75-60t75 60" fill="none"/>')
 ]
 };

 // گسترش بانک با طرح‌های برداری متنوع و اختصاصی برای موضوعات حقوقی
 const extraAssets={
  police:[
   wrap('<path d="M180 25l85 30v65q0 65-85 105-85-40-85-105V55z"/><circle cx="180" cy="105" r="30"/><path d="M125 190q55-55 110 0"/>'),
   fill('<path d="M45 155l22-55q8-18 28-18h170q20 0 28 18l22 55v40H45z"/><path d="M90 88l-16 55h212l-18-55z" fill="none"/><circle cx="100" cy="198" r="18"/><circle cx="260" cy="198" r="18"/>')
  ],
  accident:[
   wrap('<path d="M20 155l22-55q8-18 28-18h80q18 0 27 18l18 55v35H20zM200 155l22-55q8-18 28-18h40q18 0 27 18l23 55v35H200z"/><path d="M55 90l-15 48h120l-18-48M235 90l-15 48h105l-18-48"/><circle cx="65" cy="192" r="15"/><circle cx="145" cy="192" r="15"/><circle cx="245" cy="192" r="15"/><circle cx="315" cy="192" r="15"/>'),
   fill('<path d="M180 20l22 58 62 8-46 42 12 62-50-30-50 30 12-62-46-42 62-8z"/><path d="M180 90v55M155 118h50" fill="none"/>')
  ],
  car:[
   wrap('<path d="M35 155l25-60q8-18 28-18h155q20 0 30 18l32 60v42H35z"/><path d="M100 80l-22 62h205l-28-62z"/><circle cx="105" cy="200" r="20"/><circle cx="255" cy="200" r="20"/>'),
   fill('<path d="M55 150l25-60q8-18 28-18h120q20 0 30 18l27 60v45H55z"/><path d="M115 75l-25 68h190l-27-68z" fill="none"/><circle cx="115" cy="198" r="20"/><circle cx="245" cy="198" r="20"/>')
  ],
  property:[
   wrap('<path d="M25 115L180 20l155 95M55 100v125h250V100M145 225v-85h70v85"/><path d="M90 125h42v42H90zM228 125h42v42h-42z"/>'),
   fill('<path d="M55 100l125-80 125 80v125H55z"/><path d="M145 225v-85h70v85M85 125h45v42H85zM230 125h45v42h-45z" fill="none"/>')
  ],
  contract:[
   wrap('<path d="M80 25h150l50 50v160H80zM230 25v50h50"/><path d="M115 105h130M115 140h130M115 175h90M115 205q35-30 70 0t65-5"/>'),
   fill('<rect x="55" y="40" width="250" height="175" rx="14"/><path d="M95 85h170M95 120h170M95 155h100M205 175l20 20 45-50" fill="none"/>')
  ],
  signature:[
   wrap('<path d="M65 35h230v180H65z"/><path d="M100 85h160M100 120h160M100 155h100M105 190q35-45 65-5t55-20 35-3"/>'),
   fill('<path d="M235 20l40 40-145 145-65 20 20-65z"/><path d="M90 205l-25 20 65-20" fill="none"/>')
  ],
  court:[
   wrap('<path d="M25 215h310M55 215V95h250v120M80 95l100-70 100 70"/><path d="M110 125h140M110 165h140M145 215v-35h70v35"/>'),
   fill('<path d="M45 80l135-60 135 60z"/><path d="M65 95v115M130 95v115M230 95v115M295 95v115M45 215h270" fill="none"/>')
  ],
  justice:[
   wrap('<path d="M180 20v190M70 65h220M180 65l-75 55M180 65l75 55"/><path d="M65 120l-40 65h80zM295 120l-40 65h80zM30 190h70M260 190h70"/>'),
   fill('<circle cx="180" cy="120" r="92"/><path d="M180 28v184M88 120h184M120 60l120 120M240 60L120 180" fill="none"/>')
  ],
  family:[
   wrap('<circle cx="180" cy="65" r="30"/><circle cx="95" cy="105" r="23"/><circle cx="265" cy="105" r="23"/><path d="M125 220q0-85 55-85t55 85M20 220q0-65 75-65t75 65M190 220q0-65 75-65t75 65"/>'),
   fill('<path d="M180 45c-65-65-140 20 0 125 140-105 65-190 0-125z"/><path d="M55 220q125-90 250 0" fill="none"/>')
  ],
  criminal:[
   wrap('<path d="M180 20l110 42v78q0 65-110 105Q70 205 70 140V62z"/><path d="M125 110h110M180 75v75"/>'),
   fill('<path d="M80 35h200v180H80z"/><path d="M115 80h130M115 120h130M115 160h85" fill="none"/><circle cx="245" cy="180" r="24"/>')
  ],
  theft:[
   wrap('<path d="M90 90q0-70 90-70t90 70v125H90z"/><path d="M135 105h90M135 145h90M180 105v40M125 215v-20M235 215v-20"/>'),
   fill('<path d="M55 45h250v175H55z"/><path d="M95 90h170M95 130h170M95 170h110" fill="none"/><path d="M235 35l40 40"/>')
  ],
  fraud:[
   wrap('<path d="M65 35h230v180H65z"/><path d="M105 80h150M105 120h150M105 160h95"/><path d="M215 165l22 22 48-55"/>'),
   fill('<circle cx="180" cy="120" r="90"/><path d="M125 65l110 110M235 65L125 175" fill="none"/>')
  ],
  evidence:[
   wrap('<path d="M65 35h230v180H65z"/><circle cx="135" cy="105" r="35"/><path d="M190 85h75M190 120h75M100 175h165"/>'),
   fill('<path d="M180 20l95 45v65q0 65-95 95-95-30-95-95V65z"/><circle cx="180" cy="120" r="34" fill="none"/><path d="M180 86v68M146 120h68" fill="none"/>')
  ],
  inheritance:[
   wrap('<path d="M30 110L180 20l150 90M55 100v125h250V100M145 225v-85h70v85"/><circle cx="100" cy="145" r="17"/><circle cx="260" cy="145" r="17"/>'),
   fill('<path d="M180 20l110 65v100l-110 45L70 185V85z"/><path d="M125 130l35 35 75-85" fill="none"/>')
  ],
  judge:[
   wrap('<circle cx="180" cy="55" r="28"/><path d="M125 100h110M140 100l-35 45h70zM220 100l-35 45h70zM180 85v100M100 210h160"/>'),
   fill('<path d="M70 180h220v35H70z"/><path d="M100 165q10-65 80-65t80 65M145 55h70v18h-70z"/>'),
   wrap('<path d="M180 20v55M95 75h170M180 75l-65 48M180 75l65 48"/><path d="M80 125l-35 55h70zM280 125l-35 55h70z"/>')
  ],
  verdict:[
   wrap('<path d="M80 25h160l40 40v170H80zM240 25v40h40"/><path d="M115 100h130M115 135h130M115 170h80M120 200l20 18 45-48"/>'),
   fill('<path d="M180 20l115 65v95l-115 55L65 180V85z"/><path d="M120 130l40 40 85-95" fill="none"/>'),
   wrap('<circle cx="180" cy="120" r="90"/><path d="M130 120l35 35 70-80" fill="none"/>')
  ],
  courtroom:[
   wrap('<path d="M25 215h310M50 215V65h260v150M50 65l130-45 130 45"/><path d="M115 95h130v55H115zM145 150v60M215 150v60"/>'),
   fill('<path d="M45 75h270v140H45z"/><path d="M75 105h210v25H75zM105 145h150v25H105z"/><circle cx="180" cy="50" r="25"/>'),
   wrap('<path d="M180 20v55M100 75h160M180 75l-70 50M180 75l70 50"/><path d="M75 125l-30 50h60zM285 125l-30 50h60z"/>')
  ],
  lawbook:[
   wrap('<path d="M55 35h110q35 0 35 35v150q0-30-35-30H55zM305 35H195q-35 0-35 35v150q0-30 35-30h110z"/><path d="M180 70v150"/>'),
   fill('<path d="M65 30h105q35 0 35 35v165q0-28-35-28H65zM295 30H190q-35 0-35 35v165q0-28 35-28h105z"/><path d="M95 85h75M95 120h75M215 85h75M215 120h75" fill="none"/>'),
   wrap('<path d="M80 25h200v195H80z"/><path d="M115 75h130M115 115h130M115 155h90M180 25v195"/>')
  ]
 };
 Object.keys(extraAssets).forEach(kind=>{
  if(!bank[kind])bank[kind]=[];
  bank[kind].push(...extraAssets[kind]);
 });

 // تصویرسازی‌های تازه با ترکیب چهاررنگ؛ مستقل از موتور ساخت ویدئو
 const newColorArt={
 police:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 18l95 35v65q0 75-95 112-95-37-95-112V53z" fill="#287d91"/><circle cx="180" cy="93" r="28" fill="#f2bd62"/><path d="M125 190q5-58 55-58t55 58" fill="#e97863"/><path d="M145 58l35-27 35 27" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M35 155l22-55q8-18 28-18h190q20 0 28 18l22 55v40H35z" fill="#287d91"/><path d="M92 85l-18 55h212l-18-55z" fill="#6e91c9"/><circle cx="95" cy="198" r="18" fill="#26384f"/><circle cx="265" cy="198" r="18" fill="#26384f"/><path d="M145 64h70" stroke="#f2bd62"/></g>'
 ],
 accident:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M15 148l22-48q8-18 27-18h75q20 0 29 18l17 48v40H15z" fill="#287d91"/><path d="M55 87l-18 52h116l-18-52z" fill="#6e91c9"/><circle cx="58" cy="190" r="16" fill="#26384f"/><circle cx="142" cy="190" r="16" fill="#26384f"/><path d="M205 148l22-48q8-18 27-18h75q20 0 29 18l-17 48v40H205z" fill="#e97863"/><path d="M245 87l-18 52h116l-18-52z" fill="#f2bd62"/><circle cx="248" cy="190" r="16" fill="#26384f"/><circle cx="332" cy="190" r="16" fill="#26384f"/></g><path d="M180 45l-17 34 25 9-25 34 46-42-25-10 15-25" fill="#f2bd62" stroke="#f4ead2" stroke-width="5"/>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M22 155l20-48q8-18 27-18h80q18 0 27 18l17 48v35H22z" fill="#f2bd62"/><path d="M58 90l-15 49h118l-18-49z" fill="#287d91"/><circle cx="65" cy="190" r="15" fill="#26384f"/><circle cx="145" cy="190" r="15" fill="#26384f"/><path d="M190 155l20-48q8-18 27-18h80q18 0 27 18l-17 48v35H190z" fill="#e97863"/><path d="M226 90l-15 49h118l-18-49z" fill="#6e91c9"/><circle cx="233" cy="190" r="15" fill="#26384f"/><circle cx="313" cy="190" r="15" fill="#26384f"/></g>'
 ],
 car:[
 '<g stroke="#f4ead2" stroke-width="9" stroke-linejoin="round"><path d="M35 150l24-58q8-20 28-20h150q20 0 31 20l28 58v48H35z" fill="#287d91"/><path d="M95 76L72 138h205l-30-62z" fill="#6e91c9"/><circle cx="98" cy="198" r="20" fill="#26384f"/><circle cx="260" cy="198" r="20" fill="#26384f"/><path d="M42 160h276" stroke="#f2bd62"/></g>',
 '<g stroke="#f4ead2" stroke-width="9" stroke-linejoin="round"><path d="M55 150l20-62q8-20 28-20h120q20 0 32 20l30 62v48H55z" fill="#e97863"/><path d="M110 70l-25 70h190l-30-70z" fill="#287d91"/><circle cx="112" cy="198" r="21" fill="#26384f"/><circle cx="250" cy="198" r="21" fill="#26384f"/><path d="M55 162h260" stroke="#f2bd62"/></g>'
 ],
 property:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M25 112L180 20l155 92v118H25z" fill="#287d91"/><path d="M145 230v-88h70v88" fill="#e97863"/><path d="M70 130h52v48H70z" fill="#f2bd62"/><path d="M238 130h52v48h-52z" fill="#6e91c9"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><rect x="65" y="35" width="230" height="185" rx="8" fill="#287d91"/><path d="M95 75h170v120H95z" fill="#6e91c9"/><path d="M150 195v-70h60v70" fill="#e97863"/><path d="M115 105h35v38h-35zM210 105h35v38h-35z" fill="#f2bd62"/></g>'
 ],
 contract:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M85 22h155l40 40v170H85z" fill="#287d91"/><path d="M240 22v42h40" fill="#6e91c9"/><path d="M115 100h130M115 135h130M115 170h85" fill="none"/><path d="M115 200q35-35 65 0t65-5" fill="none" stroke="#f2bd62"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><rect x="45" y="40" width="270" height="175" rx="15" fill="#6e91c9"/><path d="M80 82h200M80 120h200M80 158h115" fill="none"/><circle cx="245" cy="170" r="27" fill="#287d91"/><path d="M230 170l12 12 22-27" fill="none" stroke="#f2bd62" stroke-width="9"/></g>'
 ],
 signature:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M65 30h230v185H65z" fill="#287d91"/><path d="M100 78h160M100 115h160" fill="none"/><path d="M105 180q35-50 65-10t55-18 35-5" fill="none" stroke="#f2bd62" stroke-width="10"/><circle cx="265" cy="190" r="18" fill="#e97863"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M220 20l42 42-132 132-60 20 20-60z" fill="#f2bd62"/><path d="M90 195l-20 19 60-20" fill="#e97863"/><path d="M240 40l42 42" stroke="#287d91" stroke-width="12"/></g>'
 ],
 court:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M35 80l145-65 145 65z" fill="#f2bd62"/><path d="M55 215h250" fill="none"/><path d="M75 90v115M145 90v115M215 90v115M285 90v115" stroke="#287d91" stroke-width="16"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20v190M85 65h190M180 65l-80 55M180 65l80 55" fill="none"/><path d="M60 120l-40 65h80z" fill="#287d91"/><path d="M300 120l-40 65h80z" fill="#e97863"/><path d="M35 190q25 22 50 0M275 190q25 22 50 0" fill="none" stroke="#f2bd62" stroke-width="10"/></g>'
 ],
 justice:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 22v190M85 65h190M180 65l-75 55M180 65l75 55" fill="none"/><path d="M65 120l-40 65h80z" fill="#287d91"/><path d="M295 120l-40 65h80z" fill="#e97863"/><path d="M45 190q30 20 60 0M255 190q30 20 60 0" fill="none" stroke="#f2bd62" stroke-width="10"/><circle cx="180" cy="35" r="13" fill="#6e91c9"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 18l120 65v100l-120 40L60 183V83z" fill="#287d91"/><path d="M120 130l40 40 85-95" fill="none" stroke="#f2bd62" stroke-width="14"/></g>'
 ],
 family:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><circle cx="180" cy="65" r="32" fill="#f2bd62"/><circle cx="90" cy="112" r="24" fill="#287d91"/><circle cx="270" cy="112" r="24" fill="#e97863"/><path d="M115 220q0-80 65-80t65 80" fill="#6e91c9"/><path d="M20 220q0-65 70-65t70 65M200 220q0-65 70-65t70 65" fill="#287d91"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 42c-65-65-140 20 0 125 140-105 65-190 0-125z" fill="#e97863"/><path d="M55 220q125-90 250 0" fill="none" stroke="#287d91" stroke-width="16"/><circle cx="180" cy="100" r="17" fill="#f2bd62"/></g>'
 ],
 criminal:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20l120 45v80q0 70-120 110Q60 215 60 145V65z" fill="#6e91c9"/><path d="M125 120h110M180 75v90" stroke="#f2bd62" stroke-width="12"/><circle cx="180" cy="120" r="18" fill="#e97863"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><rect x="70" y="40" width="220" height="175" rx="10" fill="#287d91"/><path d="M110 90h140M110 130h140M110 170h90" stroke="#f4ead2" fill="none"/><circle cx="255" cy="185" r="22" fill="#e97863"/></g>'
 ],
 theft:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M90 95q0-75 90-75t90 75v120H90z" fill="#287d91"/><path d="M135 105h90M135 145h90" stroke="#f2bd62" fill="none"/><path d="M125 215v-20M235 215v-20" stroke="#e97863" stroke-width="12"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M65 75h230v140H65z" fill="#6e91c9"/><path d="M105 110h150M105 150h150M105 185h90" fill="none"/><path d="M235 35l40 40" stroke="#e97863" stroke-width="15"/></g>'
 ],
 fraud:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><rect x="55" y="35" width="250" height="180" rx="10" fill="#287d91"/><path d="M95 80h170M95 120h170M95 160h105" stroke="#f4ead2" fill="none"/><circle cx="240" cy="175" r="26" fill="#e97863"/><path d="M227 175l10 10 18-22" fill="none" stroke="#f2bd62" stroke-width="8"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><circle cx="180" cy="120" r="92" fill="#6e91c9"/><path d="M125 65l110 110M235 65L125 175" fill="none" stroke="#e97863" stroke-width="16"/><circle cx="180" cy="120" r="28" fill="#f2bd62"/></g>'
 ],
 evidence:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><rect x="55" y="35" width="250" height="180" rx="10" fill="#287d91"/><circle cx="135" cy="105" r="35" fill="#f2bd62"/><path d="M190 85h75M190 120h75M95 175h170" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20l95 45v65q0 65-95 95-95-30-95-95V65z" fill="#6e91c9"/><circle cx="180" cy="120" r="34" fill="#f2bd62"/><path d="M180 86v68M146 120h68" fill="none" stroke="#e97863" stroke-width="10"/></g>'
 ],
 inheritance:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M30 110L180 20l150 90M55 100v125h250V100" fill="#287d91"/><path d="M145 225v-85h70v85" fill="#e97863"/><circle cx="100" cy="145" r="18" fill="#f2bd62"/><circle cx="260" cy="145" r="18" fill="#6e91c9"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20l110 65v100l-110 45L70 185V85z" fill="#287d91"/><path d="M125 130l35 35 75-85" fill="none" stroke="#f2bd62" stroke-width="14"/><path d="M70 85l110 60 110-60" fill="none" stroke="#e97863" stroke-width="6"/></g>'
 ],
 judge:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><circle cx="180" cy="55" r="30" fill="#f2bd62"/><path d="M120 100h120l35 105H85z" fill="#287d91"/><path d="M145 100l35 40 35-40" fill="#e97863"/><path d="M145 165h70" stroke="#f4ead2" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M90 35h180v65H90z" fill="#6e91c9"/><path d="M110 100h140v115H110z" fill="#287d91"/><path d="M135 135h90M135 170h90" stroke="#f4ead2" fill="none"/><path d="M155 20h50v25h-50z" fill="#f2bd62"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20v60M85 80h190M180 80l-70 55M180 80l70 55" fill="none"/><path d="M75 135l-40 60h80z" fill="#287d91"/><path d="M285 135l-40 60h80z" fill="#e97863"/><circle cx="180" cy="45" r="20" fill="#f2bd62"/></g>'
 ],
 verdict:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M80 25h160l40 40v170H80z" fill="#287d91"/><path d="M240 25v40h40" fill="#6e91c9"/><path d="M115 100h130M115 135h130M115 170h80" stroke="#f4ead2" fill="none"/><path d="M120 200l20 18 45-48" stroke="#f2bd62" stroke-width="12" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><circle cx="180" cy="120" r="95" fill="#287d91"/><path d="M125 120l35 35 70-80" stroke="#f2bd62" stroke-width="15" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20l115 65v95l-115 55L65 180V85z" fill="#6e91c9"/><path d="M115 125l42 42 88-100" fill="none" stroke="#f2bd62" stroke-width="15"/></g>'
 ],
 courtroom:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M25 215h310M50 215V65h260v150M50 65l130-45 130 45" fill="#287d91"/><path d="M115 95h130v55H115z" fill="#f2bd62"/><path d="M145 150v60M215 150v60" fill="none" stroke="#e97863" stroke-width="12"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M45 75h270v140H45z" fill="#6e91c9"/><path d="M75 105h210v25H75z" fill="#f2bd62"/><path d="M105 145h150v25H105z" fill="#287d91"/><circle cx="180" cy="50" r="25" fill="#e97863"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 20v55M100 75h160M180 75l-70 50M180 75l70 50" fill="none"/><path d="M75 125l-30 50h60z" fill="#287d91"/><path d="M285 125l-30 50h60z" fill="#e97863"/><path d="M30 185h300" stroke="#f2bd62" stroke-width="12"/></g>'
 ],
 lawbook:[
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M55 35h110q35 0 35 35v150q0-30-35-30H55z" fill="#287d91"/><path d="M305 35H195q-35 0-35 35v150q0-30 35-30h110z" fill="#6e91c9"/><path d="M180 70v150" fill="none" stroke="#f2bd62" stroke-width="10"/><path d="M85 85h75M85 120h75M215 85h75M215 120h75" fill="none"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M80 25h200v195H80z" fill="#287d91"/><path d="M115 75h130M115 115h130M115 155h90" fill="none"/><path d="M180 25v195" stroke="#e97863" stroke-width="8"/><circle cx="180" cy="190" r="18" fill="#f2bd62"/></g>',
 '<g stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"><path d="M180 18l100 55v105l-100 45L80 178V73z" fill="#6e91c9"/><path d="M125 110h110M125 145h110" stroke="#f4ead2" fill="none"/><path d="M145 180l25 22 50-55" stroke="#f2bd62" stroke-width="12" fill="none"/></g>'
 ]
 };
 Object.keys(newColorArt).forEach(kind=>{if(!bank[kind])bank[kind]=[];bank[kind].push(...newColorArt[kind]);});


 // مجموعه تازه: تصویرسازی‌های حرفه‌ای‌تر با لایه‌بندی، سایه، رنگ‌های متنوع و جزئیات موضوعی
 const premiumArt={
  lawbook:[
   '<defs><linearGradient id="lb1" x2="1" y2="1"><stop stop-color="#f2bd62"/><stop offset="1" stop-color="#e97863"/></linearGradient><filter id="sh1"><feGaussianBlur stdDeviation="5"/></filter></defs><ellipse cx="180" cy="210" rx="125" ry="15" fill="#172b43" opacity=".18" filter="url(#sh1)"/><path d="M48 54q68-18 132 18v145q-64-36-132-18z" fill="#287d91" stroke="#f4ead2" stroke-width="7"/><path d="M312 54q-68-18-132 18v145q64-36 132-18z" fill="#6e91c9" stroke="#f4ead2" stroke-width="7"/><path d="M180 72v145" stroke="#f4ead2" stroke-width="8"/><path d="M75 91q40-8 78 8M75 124q40-8 78 8M75 157q40-8 78 8M207 99q40-12 78-4M207 132q40-12 78-4M207 165q40-12 78-4" stroke="#f2bd62" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M180 20l15 22 26 4-19 18 5 26-27-13-24 13 5-26-20-18 27-4z" fill="url(#lb1)" stroke="#f4ead2" stroke-width="5"/>',
   '<rect x="50" y="35" width="260" height="180" rx="18" fill="#26384f" stroke="#f4ead2" stroke-width="7"/><path d="M75 55h210v140H75z" rx="8" fill="#287d91"/><path d="M180 55v140" stroke="#f2bd62" stroke-width="8"/><path d="M100 88h55M100 118h55M100 148h55M205 88h55M205 118h55M205 148h55" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="190" r="20" fill="#e97863" stroke="#f4ead2" stroke-width="6"/>'
  ],
  judge:[
   '<rect x="65" y="35" width="230" height="175" rx="18" fill="#287d91" stroke="#f4ead2" stroke-width="7"/><path d="M95 72h170v18H95z" fill="#f2bd62"/><circle cx="180" cy="112" r="31" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M115 190q8-58 65-58t65 58" fill="#6e91c9" stroke="#f4ead2" stroke-width="7"/><path d="M150 44h60" stroke="#f4ead2" stroke-width="8" stroke-linecap="round"/>',
   '<path d="M180 22v52M95 74h170M180 74l-73 53M180 74l73 53" stroke="#f4ead2" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M60 130l-38 62h76z" fill="#287d91" stroke="#f4ead2" stroke-width="6"/><path d="M300 130l-38 62h76z" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M35 198q25 16 50 0M275 198q25 16 50 0" stroke="#f2bd62" stroke-width="9" fill="none"/><circle cx="180" cy="32" r="15" fill="#f2bd62" stroke="#f4ead2" stroke-width="5"/>'
  ],
  verdict:[
   '<path d="M88 25h145l42 42v155H88z" fill="#287d91" stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"/><path d="M233 25v44h42" fill="#6e91c9" stroke="#f4ead2" stroke-width="7"/><path d="M120 100h120M120 132h120M120 164h78" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="238" cy="183" r="34" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M220 183l13 13 25-29" stroke="#f2bd62" stroke-width="9" fill="none" stroke-linecap="round"/>',
   '<circle cx="180" cy="120" r="95" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><circle cx="180" cy="120" r="67" fill="#287d91"/><path d="M130 120l34 35 70-80" stroke="#f2bd62" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M180 15v20M285 120h20M55 120h20" stroke="#e97863" stroke-width="9" stroke-linecap="round"/>'
  ],
  courtroom:[
   '<path d="M28 82l152-64 152 64" fill="#f2bd62" stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"/><path d="M48 88h264v22H48z" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M68 115v90M125 115v90M235 115v90M292 115v90" stroke="#287d91" stroke-width="19"/><path d="M42 211h276" stroke="#f4ead2" stroke-width="10" stroke-linecap="round"/><rect x="145" y="130" width="70" height="74" rx="9" fill="#6e91c9" stroke="#f4ead2" stroke-width="6"/>',
   '<rect x="45" y="35" width="270" height="180" rx="16" fill="#26384f" stroke="#f4ead2" stroke-width="7"/><path d="M65 55h230v35H65z" fill="#e97863"/><path d="M85 105h190v92H85z" fill="#287d91"/><path d="M110 128h140M110 158h140" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="74" r="12" fill="#f2bd62"/>'
  ],
  property:[
   '<path d="M28 112L180 20l152 92v108H28z" fill="#287d91" stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"/><path d="M140 220v-90h80v90" fill="#e97863" stroke="#f4ead2" stroke-width="7"/><rect x="62" y="130" width="54" height="48" rx="5" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/><rect x="244" y="130" width="54" height="48" rx="5" fill="#6e91c9" stroke="#f4ead2" stroke-width="6"/><path d="M180 20v-9" stroke="#f4ead2" stroke-width="8"/>',
   '<rect x="72" y="28" width="216" height="192" rx="12" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><path d="M92 52h176v145H92z" fill="#287d91"/><path d="M148 197v-73h64v73" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M112 80h35v38h-35zM213 80h35v38h-35z" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/><path d="M80 220h200" stroke="#f4ead2" stroke-width="8" stroke-linecap="round"/>'
  ],
  contract:[
   '<path d="M82 22h150l46 46v150H82z" fill="#287d91" stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"/><path d="M232 22v48h46" fill="#6e91c9" stroke="#f4ead2" stroke-width="7"/><path d="M112 98h135M112 132h135M112 166h82" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><path d="M112 197q35-32 64 0t64-6" stroke="#f2bd62" stroke-width="9" fill="none" stroke-linecap="round"/>',
   '<rect x="42" y="45" width="276" height="166" rx="16" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><path d="M72 82h155M72 116h155M72 150h90" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="252" cy="158" r="35" fill="#287d91" stroke="#f4ead2" stroke-width="6"/><path d="M235 158l13 14 25-31" stroke="#f2bd62" stroke-width="9" fill="none" stroke-linecap="round"/>'
  ],
  signature:[
   '<rect x="48" y="32" width="264" height="180" rx="12" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M80 76h195M80 110h195" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><path d="M82 172q35-52 65-10t56-17 68-7" stroke="#f2bd62" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="270" cy="184" r="18" fill="#e97863" stroke="#f4ead2" stroke-width="5"/>',
   '<path d="M218 18l50 50-140 140-66 18 18-66z" fill="#f2bd62" stroke="#f4ead2" stroke-width="8" stroke-linejoin="round"/><path d="M90 204l-28 25 66-21" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M239 38l50 50" stroke="#287d91" stroke-width="13"/>'
  ],
  family:[
   '<circle cx="180" cy="62" r="31" fill="#f2bd62" stroke="#f4ead2" stroke-width="7"/><circle cx="90" cy="104" r="24" fill="#287d91" stroke="#f4ead2" stroke-width="6"/><circle cx="270" cy="104" r="24" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M112 218q4-78 68-78t68 78" fill="#6e91c9" stroke="#f4ead2" stroke-width="7"/><path d="M18 218q3-62 72-62t72 62M198 218q3-62 72-62t72 62" fill="#287d91" stroke="#f4ead2" stroke-width="7"/>',
   '<path d="M180 35c-65-57-132 25 0 124 132-99 65-181 0-124z" fill="#e97863" stroke="#f4ead2" stroke-width="8"/><path d="M55 212q125-82 250 0" stroke="#287d91" stroke-width="17" fill="none" stroke-linecap="round"/><circle cx="180" cy="105" r="19" fill="#f2bd62" stroke="#f4ead2" stroke-width="5"/>'
  ],
  police:[
   '<path d="M180 18l96 36v68q0 70-96 106-96-36-96-106V54z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><circle cx="180" cy="94" r="29" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/><path d="M124 190q4-58 56-58t56 58" fill="#e97863" stroke="#f4ead2" stroke-width="7"/><path d="M145 58l35-27 35 27" stroke="#f4ead2" stroke-width="7" fill="none"/>',
   '<path d="M35 155l22-55q8-18 28-18h190q20 0 28 18l22 55v40H35z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M92 85l-18 55h212l-18-55z" fill="#6e91c9" stroke="#f4ead2" stroke-width="6"/><circle cx="95" cy="198" r="18" fill="#26384f" stroke="#f4ead2" stroke-width="5"/><circle cx="265" cy="198" r="18" fill="#26384f" stroke="#f4ead2" stroke-width="5"/><path d="M145 64h70" stroke="#f2bd62" stroke-width="10"/>'
  ],
  accident:[
   '<path d="M15 148l22-48q8-18 27-18h75q20 0 29 18l17 48v40H15z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M55 87l-18 52h116l-18-52z" fill="#6e91c9" stroke="#f4ead2" stroke-width="5"/><circle cx="58" cy="190" r="16" fill="#26384f" stroke="#f4ead2" stroke-width="5"/><circle cx="142" cy="190" r="16" fill="#26384f" stroke="#f4ead2" stroke-width="5"/><path d="M205 148l22-48q8-18 27-18h75q20 0 29 18l-17 48v40H205z" fill="#e97863" stroke="#f4ead2" stroke-width="8"/><path d="M245 87l-18 52h116l-18-52z" fill="#f2bd62" stroke="#f4ead2" stroke-width="5"/><circle cx="248" cy="190" r="16" fill="#26384f" stroke="#f4ead2" stroke-width="5"/><circle cx="332" cy="190" r="16" fill="#26384f" stroke="#f4ead2" stroke-width="5"/>',
   '<path d="M180 18l20 48 52 8-38 37 9 52-43-25-43 25 9-52-38-37 52-8z" fill="#f2bd62" stroke="#f4ead2" stroke-width="7"/><path d="M55 180h250" stroke="#287d91" stroke-width="12" stroke-linecap="round"/><path d="M85 205h190" stroke="#e97863" stroke-width="12" stroke-linecap="round"/><circle cx="180" cy="120" r="22" fill="#6e91c9" stroke="#f4ead2" stroke-width="6"/>'
  ],
  car:[
   '<path d="M35 150l24-58q8-20 28-20h150q20 0 31 20l28 58v48H35z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M95 76L72 138h205l-30-62z" fill="#6e91c9" stroke="#f4ead2" stroke-width="6"/><circle cx="98" cy="198" r="20" fill="#26384f" stroke="#f4ead2" stroke-width="6"/><circle cx="260" cy="198" r="20" fill="#26384f" stroke="#f4ead2" stroke-width="6"/><path d="M42 160h276" stroke="#f2bd62" stroke-width="8"/>',
   '<path d="M55 150l20-62q8-20 28-20h120q20 0 32 20l30 62v48H55z" fill="#e97863" stroke="#f4ead2" stroke-width="8"/><path d="M110 70l-25 70h190l-30-70z" fill="#287d91" stroke="#f4ead2" stroke-width="6"/><circle cx="112" cy="198" r="21" fill="#26384f" stroke="#f4ead2" stroke-width="6"/><circle cx="250" cy="198" r="21" fill="#26384f" stroke="#f4ead2" stroke-width="6"/>'
  ],
  criminal:[
   '<path d="M180 18l115 44v78q0 68-115 108Q65 208 65 140V62z" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><path d="M180 70v105M130 122h100" stroke="#f2bd62" stroke-width="13" stroke-linecap="round"/><circle cx="180" cy="122" r="20" fill="#e97863" stroke="#f4ead2" stroke-width="6"/>',
   '<rect x="60" y="35" width="240" height="180" rx="15" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M100 82h160M100 120h160M100 158h100" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="250" cy="178" r="25" fill="#e97863" stroke="#f4ead2" stroke-width="6"/>'
  ],
  theft:[
   '<path d="M90 95q0-75 90-75t90 75v120H90z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M135 105h90M135 145h90" stroke="#f2bd62" stroke-width="9" stroke-linecap="round"/><path d="M125 215v-20M235 215v-20" stroke="#e97863" stroke-width="12"/>',
   '<rect x="55" y="45" width="250" height="175" rx="14" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><path d="M95 90h170M95 130h170M95 170h110" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><path d="M230 30l45 45" stroke="#e97863" stroke-width="14"/>'
  ],
  fraud:[
   '<rect x="50" y="30" width="260" height="185" rx="15" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M90 78h150M90 115h150M90 152h90" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/><circle cx="250" cy="172" r="30" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><path d="M236 172l10 11 20-24" stroke="#f2bd62" stroke-width="8" fill="none"/>',
   '<circle cx="180" cy="120" r="92" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><path d="M122 62l116 116M238 62L122 178" stroke="#e97863" stroke-width="17" stroke-linecap="round"/><circle cx="180" cy="120" r="26" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/>'
  ],
  evidence:[
   '<rect x="48" y="32" width="264" height="180" rx="14" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><circle cx="130" cy="105" r="36" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/><path d="M190 82h82M190 118h82M88 174h184" stroke="#f4ead2" stroke-width="7" stroke-linecap="round"/>',
   '<path d="M180 18l100 48v65q0 65-100 95-100-30-100-95V66z" fill="#6e91c9" stroke="#f4ead2" stroke-width="8"/><circle cx="180" cy="120" r="34" fill="#f2bd62" stroke="#f4ead2" stroke-width="6"/><path d="M180 86v68M146 120h68" stroke="#e97863" stroke-width="10"/>'
  ],
  inheritance:[
   '<path d="M28 112L180 20l152 92v108H28z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M140 220v-88h80v88" fill="#e97863" stroke="#f4ead2" stroke-width="6"/><circle cx="95" cy="145" r="18" fill="#f2bd62" stroke="#f4ead2" stroke-width="5"/><circle cx="265" cy="145" r="18" fill="#6e91c9" stroke="#f4ead2" stroke-width="5"/>',
   '<path d="M180 18l115 68v100l-115 48L65 186V86z" fill="#287d91" stroke="#f4ead2" stroke-width="8"/><path d="M120 128l38 38 82-92" stroke="#f2bd62" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M65 86l115 61 115-61" stroke="#e97863" stroke-width="7" fill="none"/>'
  ]
 };
 Object.keys(premiumArt).forEach(kind=>{if(!bank[kind])bank[kind]=[];bank[kind].push(...premiumArt[kind]);});

 // ساخت تصویرسازی برداری ترکیبی و اختصاصی برای هر صحنه، کاملاً در مرورگر و بدون API یا هزینه.
 // پس‌زمینه‌های Pollinations و تصاویر انتخابی کاربر مستقل می‌مانند و این SVG فقط لایه جلویی است.
 // وکتورهای جلویی جدید: نمادهای حقوقی ساده، تک‌رنگ و بدون آدمک
 const monoArt={
  property:[
   '<path d="M70 150L250 35l180 115v210H70z"/><path d="M205 360V235h90v125M115 185h70v65h-70zM325 185h70v65h-70z"/>',
   '<rect x="95" y="35" width="310" height="360" rx="14"/><path d="M145 115h210M145 170h210M145 225h150M145 295h110"/><path d="M315 285l28 28 55-68"/>',
   '<path d="M250 45l145 65v120q0 100-145 145Q105 330 105 230V110z"/><path d="M170 230h160M250 150v160"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M170 210h160M250 130v160M205 365h90"/>'
  ],
  contract:[
   '<path d="M110 35h220l60 60v300H110zM330 35v65h60"/><path d="M155 150h190M155 205h190M155 260h125M155 335q45-45 85 0t90-5"/>',
   '<rect x="75" y="70" width="350" height="290" rx="18"/><path d="M125 135h250M125 195h250M125 255h150"/><circle cx="330" cy="285" r="48"/><path d="M305 285l18 18 36-42"/>',
   '<path d="M145 35h210v330H145z"/><path d="M185 105h130M185 160h130M185 215h90"/><path d="M205 300l45-40 45 40"/>',
   '<path d="M100 95h300v250H100z"/><path d="M145 150h210M145 205h210M145 260h120"/><path d="M290 295l100-100 28 28-100 100-45 17z"/>'
  ],
  signature:[
   '<path d="M85 65h330v300H85z"/><path d="M135 130h230M135 185h230M135 240h145M135 305q45-70 90-15t75-25 65-10"/>',
   '<path d="M310 45l70 70-205 205-85 25 25-85z"/><path d="M335 70l70 70M90 345l85-25"/>',
   '<circle cx="225" cy="205" r="130"/><path d="M140 230q35-120 75-45t65-35 45 50M315 300l95 95"/>',
   '<rect x="75" y="60" width="350" height="300" rx="12"/><path d="M125 130h250M125 190h250M125 250h140M135 315q55-55 100-5t90-20"/>'
  ],
  courtroom:[
   '<path d="M65 135l185-95 185 95zM90 150h320M110 155v205M185 155v205M315 155v205M390 155v205M65 375h370"/>',
   '<path d="M80 370h340M105 370V145h290v225M105 145l145-95 145 95"/><path d="M155 190h190M155 245h190M155 300h190"/>',
   '<path d="M250 45v110M125 155h250M250 155l-100 85M250 155l100 85"/><path d="M105 240l-55 95h110zM395 240l-55 95h110zM65 350h80M355 350h80"/>',
   '<path d="M75 85h350v290H75z"/><path d="M125 145h250M125 205h250M125 265h160M185 375v-60h100v60"/>'
  ],
  verdict:[
   '<path d="M105 35h220l60 60v300H105zM325 35v65h60"/><path d="M150 145h190M150 200h190M150 255h120"/><circle cx="315" cy="305" r="48"/><path d="M288 305l20 20 38-48"/>',
   '<circle cx="250" cy="215" r="150"/><circle cx="250" cy="215" r="112"/><path d="M170 215l55 55 110-125"/>',
   '<path d="M250 35l160 90v145l-160 90L90 270V125z"/><path d="M160 220l60 60 125-140"/>',
   '<rect x="95" y="45" width="310" height="340" rx="12"/><path d="M145 115h210M145 175h210M145 235h140"/><path d="M170 305l55 50 115-130"/>'
  ],
  judge:[
   '<path d="M150 110l190 190M195 65l190 190M125 155l95-95 190 190-95 95z"/><path d="M110 355h280"/>',
   '<path d="M250 50v300M110 115h280M250 115l-105 95M250 115l105 95"/><path d="M125 210l-60 105h120zM375 210l-60 105h120z"/>',
   '<rect x="80" y="250" width="340" height="95" rx="12"/><path d="M140 250v-60q0-80 110-80t110 80v60M170 295h160"/>',
   '<path d="M115 75l270 270M165 35l270 270M95 115l90-90 270 270-90 90z"/>'
  ],
  lawbook:[
   '<path d="M65 75h135q50 0 50 55v250q0-45-50-45H65zM435 75H300q-50 0-50 55v250q0-45 50-45h135z"/><path d="M250 130v250M95 145h105M95 200h105M300 145h105M300 200h105"/>',
   '<rect x="105" y="45" width="290" height="350" rx="12"/><path d="M155 120h190M155 180h190M155 240h150M155 310h190"/>',
   '<path d="M75 95q95-35 175 20v260q-80-55-175-20zM425 95q-95-35-175 20v260q80-55 175-20z"/><path d="M250 115v260"/>',
   '<path d="M120 45h260v350H120z"/><path d="M165 110h170M165 170h170M165 230h130M165 300h170"/>'
  ],
  family:[
   '<path d="M250 80c-90-95-190 20 0 180 190-160 90-275 0-180z"/><path d="M90 350h320"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M135 125h230M135 185h230M135 245h150"/><path d="M180 315h140"/>',
   '<path d="M250 45l150 90v180l-150 80-150-80V135z"/><path d="M170 225h160M250 145v160"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M165 210h170M250 125v170"/>'
  ],
  inheritance:[
   '<path d="M65 165L250 45l185 120v220H65z"/><path d="M205 385V255h90v130M115 205h65v60h-65zM320 205h65v60h-65z"/>',
   '<path d="M100 45h300v350H100z"/><path d="M145 115h210M145 175h210M145 235h150"/><path d="M145 315l55-45 55 45 55-45"/>',
   '<circle cx="250" cy="205" r="145"/><path d="M250 60v290M105 205h290M145 100l210 210M355 100L145 310"/>',
   '<path d="M250 35l160 90v145l-160 90L90 270V125z"/><path d="M160 220l60 60 125-140"/>'
  ],
  police:[
   '<path d="M250 35l145 55v115q0 105-145 155Q105 310 105 205V90z"/><path d="M180 205h140M250 135v140"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M250 65v290M105 210h290"/>',
   '<path d="M100 65h300v300H100z"/><path d="M150 130h200M150 195h200M150 260h125"/>',
   '<path d="M250 40l125 75v160l-125 75-125-75V115z"/><path d="M180 210l45 45 95-110"/>'
  ],
  accident:[
   '<path d="M45 245l30-95q12-25 40-25h95q28 0 40 25l30 95v75H45z"/><path d="M105 130l-25 95h180l-30-95zM95 320v-35M230 320v-35"/>',
   '<path d="M25 255l28-75q12-25 38-25h70q28 0 40 25l22 75v65H25zM255 255l28-75q12-25 38-25h70q28 0 40 25l-22 75v65H255z"/><path d="M75 175l-20 65h145l-25-65M305 175l-20 65h145l-25-65"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M250 115v110M250 275v8"/>',
   '<path d="M80 300h340M115 300l35-120h200l35 120M180 180l70-95 70 95"/>'
  ],
  car:[
   '<path d="M45 255l30-95q12-25 40-25h190q28 0 40 25l30 95v65H45z"/><path d="M125 135l-30 105h310l-30-105zM105 320v-35M325 320v-35"/>',
   '<path d="M70 275h360M110 275l35-115h170l35 115M165 160l-20 90h210l-20-90"/>',
   '<circle cx="145" cy="300" r="35"/><circle cx="355" cy="300" r="35"/><path d="M55 260l35-105q12-25 40-25h240q28 0 40 25l35 105z"/>',
   '<path d="M60 255h380M100 255l35-120h210l35 120M170 135l-25 100h210l-25-100"/>'
  ],
  criminal:[
   '<path d="M250 35l155 60v125q0 105-155 155Q95 325 95 220V95z"/><path d="M180 205h140M250 135v140"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M140 125h220M140 190h220M140 255h150"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M165 125l170 170M335 125L165 295"/>',
   '<path d="M110 45h280v350H110z"/><path d="M160 115h180M160 180h180M160 245h120"/>'
  ],
  theft:[
   '<rect x="95" y="175" width="310" height="205" rx="18"/><path d="M155 175v-65q0-95 95-95t95 95v65M250 255v55"/>',
   '<path d="M250 40l150 85v170l-150 85-150-85V125z"/><path d="M175 210l50 50 100-120"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M140 125h220M140 190h220M140 255h150"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M250 90v240M130 210h240"/>'
  ],
  fraud:[
   '<path d="M95 40h220l70 70v285H95zM315 40v75h70"/><path d="M145 160h190M145 220h190M145 280h120"/><circle cx="325" cy="315" r="42"/>',
   '<circle cx="250" cy="210" r="145"/><path d="M165 125l170 170M335 125L165 295"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M140 125h220M140 190h220M140 255h130"/>',
   '<path d="M250 35l155 90v160l-155 90L95 285V125z"/><path d="M170 215l50 50 110-130"/>'
  ],
  evidence:[
   '<circle cx="210" cy="180" r="105"/><path d="M285 255l115 115M155 180h110M210 125v110"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><circle cx="180" cy="165" r="48"/><path d="M255 135h105M255 190h105M130 275h230"/>',
   '<path d="M250 35l150 85v180l-150 85-150-85V120z"/><circle cx="250" cy="210" r="58"/>',
   '<circle cx="205" cy="175" r="105"/><path d="M280 250l120 120M150 175h110M205 120v110"/>'
  ],
  court:[
   '<path d="M65 135l185-95 185 95zM90 150h320M110 155v205M185 155v205M315 155v205M390 155v205M65 375h370"/>',
   '<path d="M80 370h340M105 370V145h290v225M105 145l145-95 145 95"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M135 125h230M135 190h230M135 255h140"/>',
   '<path d="M250 45v110M125 155h250M250 155l-100 85M250 155l100 85"/><path d="M105 240l-55 95h110zM395 240l-55 95h110z"/>'
  ],
  justice:[
   '<path d="M250 40v320M105 105h290M250 105l-105 95M250 105l105 95"/><path d="M125 205l-65 115h130zM375 205l-65 115h130zM70 335q55 30 110 0M320 335q55 30 110 0"/>',
   '<path d="M250 35l160 90v145l-160 90L90 270V125z"/><path d="M160 220l60 60 125-140"/>',
   '<rect x="85" y="55" width="330" height="320" rx="14"/><path d="M140 125h220M140 190h220M140 255h150"/>',
   '<path d="M110 45h280v350H110z"/><path d="M160 115h180M160 180h180M160 245h120"/>'
  ]
 };
 bank.courtorder=[
  '<path d="M95 35h235l75 75v275H95zM330 35v80h75"/><path d="M145 155h210M145 210h210M145 265h150"/><circle cx="285" cy="330" r="48"/><path d="M260 330l18 18 38-42"/>',
  '<rect x="85" y="40" width="330" height="350" rx="12"/><path d="M135 110h230M135 165h230M135 220h170M135 285h130"/><path d="M175 330h150"/>',
  '<path d="M250 30l155 80v120q0 110-155 155Q95 340 95 230V110z"/><path d="M165 220l55 55 115-130"/>'
 ];
 bank.registry=[
  '<path d="M60 135l190-100 190 100zM80 155h340M105 160v190M185 160v190M315 160v190M395 160v190M60 370h380"/>',
  '<rect x="95" y="45" width="310" height="340" rx="12"/><path d="M145 110h210M145 165h210M145 220h160"/><circle cx="250" cy="300" r="42"/>',
  '<path d="M250 35l145 75v120q0 100-145 145Q105 330 105 230V110z"/><path d="M170 220h160M250 145v150"/>'
 ];
 const plusSymbolVariants={property:[2,3],family:[2,3],inheritance:[2],police:[0,1],criminal:[0],theft:[3],evidence:[0,3]};
 Object.entries(plusSymbolVariants).forEach(([kind,blocked])=>{
  monoArt[kind]=monoArt[kind].filter((_,index)=>!blocked.includes(index));
 });
 bank.sceneArtworkCount=kind=>(monoArt[kind]||monoArt.justice).length;
 bank.sceneArtwork=function(kind,variant){
  const list=monoArt[kind]||monoArt.justice;
  const raw=list[((Math.abs(Number(variant)||0)%list.length)+list.length)%list.length];
  return '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="420" viewBox="0 0 500 420"><g fill="none" stroke="#d6b66f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">'+raw+'</g></svg>';
 };
 window.LEGAL_VECTOR_BANK=bank;
})();