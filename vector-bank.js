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

 // گسترش بانک: طرح‌های تکمیلی برای تنوع بیشتر و موضوعات تخصصی‌تر
 const extraAssets={
police:[
  wrap('<path d="M180 25l85 30v65q0 65-85 105-85-40-85-105V55z"/><path d="M140 100h80M180 70v60M125 175q55-35 110 0"/>'),
  fill('<path d="M70 70h220v145H70z"/><path d="M105 105h150M105 145h150M105 185h90" fill="none"/><path d="M180 20l25 30-25 30-25-30z"/>'),
  wrap('<path d="M55 205h250M90 205V95h180v110M120 95V65h120v30"/><circle cx="180" cy="145" r="34"/><path d="M160 145l14 14 28-31"/>')
 ],
accident:[
  wrap('<path d="M25 165l22-55q8-18 27-18h70q20 0 28 18l18 55v30H25zM195 165l22-55q8-18 27-18h70q20 0 28 18l-18 55v30H195z"/><circle cx="70" cy="198" r="16"/><circle cx="145" cy="198" r="16"/><circle cx="240" cy="198" r="16"/><circle cx="315" cy="198" r="16"/><path d="M180 35v45M158 57h44"/>'),
  fill('<path d="M180 20l28 70 72 8-55 48 16 72-61-37-61 37 16-72-55-48 72-8z"/><path d="M180 90v55M155 120h50" fill="none"/>'),
  wrap('<path d="M40 180h280M75 180l30-75h150l30 75"/><path d="M180 25l-22 45 32 12-30 45 58-60-34-12 18-30"/><circle cx="105" cy="185" r="17"/><circle cx="255" cy="185" r="17"/>')
 ],
car:[
  wrap('<path d="M30 160l25-60q8-18 28-18h194q20 0 28 18l25 60v38H30z"/><path d="M90 85l-20 65h220l-25-65z"/><circle cx="95" cy="200" r="19"/><circle cx="265" cy="200" r="19"/>'),
  fill('<path d="M40 130h280v85H40z"/><path d="M85 130l25-65h140l25 65z" fill="none"/><circle cx="100" cy="215" r="22"/><circle cx="260" cy="215" r="22"/>'),
  wrap('<path d="M55 190h250M80 190l20-75h160l20 75"/><path d="M125 115V75h110v40M145 75V50h70v25"/><circle cx="110" cy="195" r="16"/><circle cx="250" cy="195" r="16"/>')
 ],
property:[
  wrap('<path d="M25 115L180 20l155 95M55 100v125h250V100M145 225v-85h70v85"/><path d="M85 125h42v42H85zM235 125h42v42h-42z"/>'),
  fill('<path d="M60 35h240v185H60z"/><path d="M100 80h160M100 120h160M100 160h95" fill="none"/><path d="M180 15l25 20-25 20-25-20z"/>'),
  wrap('<path d="M45 210h270M70 210V90h220v120M100 90l80-60 80 60"/><path d="M115 125h45v45h-45zM200 125h45v45h-45z"/>')
 ],
contract:[
  wrap('<path d="M75 25h165l45 45v165H75zM240 25v45h45"/><path d="M110 105h140M110 140h140M110 175h100M110 205q40-30 75 0t60-5"/>'),
  fill('<rect x="55" y="40" width="250" height="175" rx="14"/><path d="M95 85h170M95 120h170M95 155h95" fill="none"/><path d="M210 175l20 20 42-48" fill="none"/>'),
  wrap('<path d="M65 55h230v150H65z"/><path d="M105 95h150M105 130h150M105 165h85"/><path d="M95 25l85 30 85-30"/>')
 ],
signature:[
  wrap('<path d="M65 35h230v180H65z"/><path d="M100 85h160M100 120h160M100 155h100"/><path d="M105 190q35-45 65-5t55-20 35-3"/>'),
  fill('<path d="M230 25l38 38-145 145-58 18 20-58z"/><path d="M90 205l-25 20 58-17" fill="none"/>'),
  wrap('<circle cx="180" cy="120" r="95" stroke-dasharray="9 9"/><path d="M105 145q30-65 60-20t55-20 35 15"/>')
 ],
court:[
  wrap('<path d="M25 215h310M55 215V95h250v120M80 95l100-70 100 70"/><path d="M110 125h140M110 165h140"/>'),
  fill('<path d="M45 80l135-60 135 60z"/><path d="M65 95v115M135 95v115M225 95v115M295 95v115M45 215h270" fill="none"/>'),
  wrap('<path d="M180 20v190M85 65h190M180 65l-80 55M180 65l80 55"/><path d="M60 120l-35 65h70zM300 120l-35 65h70z"/>')
 ],
justice:[
  wrap('<path d="M180 20v195M70 70h220M180 70l-75 55M180 70l75 55"/><path d="M65 125l-40 65h80zM295 125l-40 65h80zM30 195h70M260 195h70"/>'),
  fill('<path d="M180 20l115 65v95l-115 55L65 180V85z"/><path d="M120 130l40 40 85-95" fill="none"/>'),
  wrap('<circle cx="180" cy="120" r="92"/><path d="M180 28v184M88 120h184M115 55l130 130M245 55L115 185"/>')
 ],
family:[
  wrap('<circle cx="180" cy="65" r="30"/><circle cx="95" cy="105" r="23"/><circle cx="265" cy="105" r="23"/><path d="M125 220q0-90 55-90t55 90M20 220q0-65 75-65t75 65M190 220q0-65 75-65t75 65"/>'),
  fill('<path d="M180 55c-60-65-135 10 0 125 135-115 60-190 0-125z"/><path d="M55 220q125-85 250 0" fill="none"/>'),
  wrap('<path d="M45 55h270v165H45z"/><path d="M85 100h190M85 140h190M85 180h110"/><circle cx="180" cy="35" r="14"/>')
 ],
criminal:[
  wrap('<path d="M180 20l110 42v78q0 65-110 105Q70 205 70 140V62z"/><path d="M125 110h110M180 75v75"/>'),
  fill('<path d="M75 45h210v175H75z"/><path d="M110 90h140M110 130h140M110 170h95" fill="none"/><path d="M180 20v25"/>'),
  wrap('<circle cx="180" cy="90" r="55"/><path d="M140 90h80M180 50v80M100 165l-35 55M260 165l35 55"/>')
 ],
theft:[
  wrap('<path d="M90 90q0-70 90-70t90 70v125H90z"/><path d="M135 105h90M135 145h90M180 105v40"/>'),
  fill('<path d="M65 55h230v165H65z"/><path d="M105 95h150M105 135h150M105 175h100" fill="none"/><path d="M140 25h80v30"/>'),
  wrap('<path d="M55 205l25-120 100-55 100 55 25 120z"/><path d="M125 115h110M145 155h70"/>')
 ],
fraud:[
  wrap('<path d="M65 35h230v180H65z"/><path d="M105 80h150M105 120h150M105 160h95"/><path d="M215 165l22 22 48-55"/>'),
  fill('<circle cx="180" cy="120" r="90"/><path d="M125 65l110 110M235 65L125 175" fill="none"/>'),
  wrap('<path d="M80 40h200v175H80z"/><path d="M110 85h140M110 125h140M110 165h80"/><path d="M250 25l30 30"/>')
 ],
evidence:[
  wrap('<path d="M55 35h250v180H55z"/><circle cx="135" cy="105" r="35"/><path d="M190 85h75M190 120h75M95 175h170"/>'),
  fill('<path d="M180 20l95 45v65q0 65-95 95-95-30-95-95V65z"/><circle cx="180" cy="120" r="34" fill="none"/><path d="M180 86v68M146 120h68" fill="none"/>'),
  wrap('<circle cx="140" cy="105" r="45"/><path d="M175 140l70 70M105 105h70M140 70v70"/><path d="M230 35h75v65h-75z"/>')
 ],
inheritance:[
  wrap('<path d="M30 110L180 20l150 90M55 100v125h250V100M145 225v-85h70v85"/><circle cx="100" cy="145" r="17"/><circle cx="260" cy="145" r="17"/>'),
  fill('<path d="M180 20l110 65v100l-110 45L70 185V85z"/><path d="M125 130l35 35 75-85" fill="none"/>,
  wrap('<circle cx="180" cy="65" r="28"/><circle cx="95" cy="125" r="23"/><circle cx="265" cy="125" r="23"/><path d="M130 220q0-75 50-75t50 75M20 220q0-60 75-60t75 60M190 220q0-60 75-60t75 60"/>')
 ],
judge:[
  wrap('<path d="M180 25v65M135 90h90M145 90l-30 35h60zM215 90l-30 35h60z"/><path d="M90 210h180M115 180h130v30H115zM135 155h90v25h-90z"/><circle cx="180" cy="55" r="22"/>'),
  fill('<path d="M90 95h180v110H90z"/><circle cx="180" cy="65" r="34"/><path d="M125 155h110M145 185h70" fill="none"/><path d="M155 20h50v18h-50z"/>'),
  wrap('<path d="M180 20l55 25-15 35-55-25zM125 85l55 25-15 35-55-25z"/><path d="M95 180h170M115 155h130v25H115zM180 145v-35"/>'),
  fill('<path d="M65 205h230v-35H65z"/><circle cx="180" cy="85" r="38"/><path d="M110 165q5-55 70-55t70 55" fill="none"/><path d="M140 35h80v15h-80z"/>'),
  wrap('<path d="M65 215h230M90 215v-40h180v40M115 175v-35h130v35"/><circle cx="180" cy="75" r="34"/><path d="M145 75h70M180 41v68"/>,
  fill('<path d="M180 18l35 40-35 40-35-40z"/><path d="M80 130h200v85H80z"/><path d="M115 160h130M115 190h90" fill="none"/>')
 ],
verdict:[
  wrap('<path d="M85 20h155l40 40v175H85zM240 20v40h40"/><path d="M115 95h135M115 130h135M115 165h85"/><path d="M120 195l22 20 48-48"/>'),
  fill('<path d="M180 20l115 65v95l-115 55L65 180V85z"/><path d="M120 130l40 40 85-95" fill="none"/>'),
  wrap('<path d="M80 30h200v180H80z"/><path d="M110 75h140M110 110h140M110 145h90"/><circle cx="235" cy="175" r="28"/><path d="M220 175l12 12 22-26"/>'),
  fill('<path d="M100 30h160v180H100z"/><path d="M130 75h100M130 110h100M130 145h60" fill="none"/><path d="M145 175l20 20 45-50" fill="none"/>,
  wrap('<path d="M65 45h230v160H65z"/><path d="M100 85h160M100 120h160M100 155h90"/><path d="M220 175l18 18 38-42"/>,
  fill('<circle cx="180" cy="120" r="90"/><path d="M130 120l35 35 70-80" fill="none"/><path d="M180 25v-15"/>')
 ],
courtroom:[
  wrap('<path d="M25 210h310M50 210V65h260v145M50 65l130-45 130 45"/><path d="M115 95h130v55H115zM145 150v60M215 150v60"/><circle cx="180" cy="120" r="18"/>'),
  fill('<path d="M45 75h270v140H45z"/><path d="M75 105h210v25H75zM105 145h150v25H105z"/><circle cx="180" cy="50" r="25"/>'),
  wrap('<path d="M180 20v55M100 75h160M180 75l-70 50M180 75l70 50"/><path d="M75 125l-30 50h60zM285 125l-30 50h60z"/><path d="M40 205h280M70 205v-25h220v25"/>,
  fill('<path d="M55 35h250v180H55z"/><path d="M90 75h180M90 115h180M90 155h100" fill="none"/><circle cx="180" cy="25" r="14"/>,
  wrap('<path d="M35 215h290M65 215v-75h90v75M205 215v-75h90v75"/><circle cx="180" cy="65" r="30"/><path d="M130 125q50-55 100 0"/>,
  fill('<path d="M40 205h280V80H40z"/><path d="M75 110h210M75 145h210M75 180h110" fill="none"/><path d="M180 20l50 40-50 40-50-40z"/>
 ]
 };
 Object.keys(extraAssets).forEach(kind=>{ if(!bank[kind])bank[kind]=[]; bank[kind].push(...extraAssets[kind]); });
 window.LEGAL_VECTOR_BANK=bank;
})();