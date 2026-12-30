/* Cửa hàng MMTAI, dùng chung hai tiếng. Chữ nằm ở chu-vi.js + chu-en.js. cho:1 = chưa bán (đổi thì sửa cả BAN trong functions/cua-hang). */
const APPS=[{"id": "how-things-work-3d", "ten": "How Things Work 3D", "phut": "3–12", "dt": ["Exploded Works", 1.58, "OkzLRwFWHAQ"]},
{"id": "animated-history", "ten": "Animated History", "phut": "8–12", "dt": ["Don Explains History", 3.6, "7WozrK6xWsc"]},
{"id": "war-map-3d", "ten": "War Map 3D", "phut": "3–25", "dt": ["The Operations Room", 6.2, ""]},
{"id": "why-maps", "ten": "Why Maps", "phut": "8–15", "dt": ["RealLifeLore", 25, "hOFRbjjjwCE"]},
{"id": "world-economy", "ten": "World Economy Checkup", "phut": "8–12", "dt": ["Economics Explained", 14, "kVOTPAxrrP4"]},
{"id": "animated-country-maps", "ten": "Animated Country Maps", "phut": "6–10", "dt": ["El Mapa Animado", 0.363, "5D7795VVofo"]},
{"id": "us-election-maps", "ten": "US Election Maps", "phut": "8–12", "dt": ["Election Time", 1.6, "_cciEXNhfAU"]},
{"id": "us-politics", "ten": "US Politics", "phut": "8–14", "dt": ["US Explains 168", 0.447, "U2enFnFbAds"]},
{"id": "gold-silver-news", "ten": "Gold & Silver News", "phut": "6–10", "cho": 1, "dt": ["Summit Metals", 0.12, "riW70cTQ7w4"]}].map(a=>({...a,...CHU.APP[a.id]}));
const EN=document.documentElement.lang==="en",GOC=EN?"../":"",{T,LOI,BUOC,CO,LO,HOI,GIA}=CHU;
/* Điền link Zalo thì nút nhắn hiện ra, vd "https://zalo.me/09xxxxxxxx" */
const LIEN_HE="";
const TAI="https://github.com/tanseven102/mmtai-apps-setup/releases/latest/download/MMTAI-Apps-Setup.exe";
const MAY_CHU="https://idnfafxgrbabypfokgve.supabase.co/functions/v1/cua-hang";
const NH={ma:"MB",so:"50223344556688",ten:"LE VAN TAN"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const TINH=matchMedia("(prefers-reduced-motion:reduce)").matches;
const view=v=>EN?(v>=1?v+"M views":Math.round(v*1000)+"K views"):(v>=1?String(v).replace(".",",")+" triệu view":Math.round(v*1000)+" nghìn view");
const L=GOC+"assets/loop/";
const vid=(a,them="")=>`<video muted loop playsinline preload="none" poster="${L+a.id}.jpg" data-src="${L+a.id}.mp4" aria-label="${T.doan_mau} ${a.ten}" ${them}></video>`;
const ds=f=>APPS.map(f).join("");
/* chỉ chạy video đang nằm trong màn hình */
const mat=new IntersectionObserver(e=>e.forEach(({target:v,isIntersecting:i})=>{if(i&&!TINH){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{rootMargin:"80px"});
const canh=(r=document)=>$$("video[data-src]",r).forEach(v=>mat.observe(v));
const hoi=()=>HOI.map(([q,a],i)=>`<details ${i?"":"open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
const li=x=>x.map(t=>`<li>${t}</li>`).join("");
const AI=`<span class="ai"><img src="${GOC}cua-hang/claude.svg" alt="">Claude</span><span class="ai"><img src="${GOC}cua-hang/codex.svg" alt="">Codex</span>`;
const kho={doc:()=>{try{return JSON.parse(localStorage.getItem("mmtai-don"))||{}}catch{return{}}},ghi:d=>{try{localStorage.setItem("mmtai-don",JSON.stringify(d))}catch{}}};

/* khung chi tiết */
document.body.insertAdjacentHTML("beforeend",`<dialog id="hop"><button class="tat" aria-label="${T.dong}">×</button><div id="trong"></div></dialog>`);
const hop=$("#hop");let hen=0,luot=0;
function mo(id){const a=APPS.find(x=>x.id===id);if(!a)return;clearTimeout(hen);luot++;
$("#trong").innerHTML=`${vid(a,"controls")}<div class="than">${a.cho?`<span class="sap">${T.sap}</span>`:""}<h2>${a.ten}</h2><p class="vi">${a.vi} · ${a.phut} ${T.phut_moi}</p><p>${a.mo}</p><p class="vd">${T.vi_du}: “${a.de}”</p>
<div class="hinh">${[1,2,3].map(n=>`<img src="${GOC}assets/hinh/${a.id}-${n}.jpg" alt="${T.hinh_trong} ${a.ten}" loading="lazy">`).join("")}</div>
<dl><dt>${T.lam_duoc}</dt><dd><ul>${li(a.co)}</ul></dd><dt>${T.khong_lam}</dt><dd>${a.khong}</dd><dt>${T.tieng_doc}</dt><dd>${a.tieng}</dd></dl>
<p class="dt">${T.dang_nay}: <a href="https://www.youtube.com/${a.dt[2]?"watch?v="+a.dt[2]:"results?search_query="+encodeURIComponent(a.dt[0])}" target="_blank" rel="noopener"><b>${view(a.dt[1])}</b> ${T.tren_kenh} ${a.dt[0]}</a>. <small>${T.ghi}</small></p>
${a.cho?`<div class="mua"><b>${T.chua_ban}</b><small>${T.chua_ban_vi}</small></div>`:`<div class="mua"><b>${GIA}</b><small>${T.mua_1}</small></div>
<ol class="cm"><li>${T.b1}</li><li>${T.b2}</li><li>${T.b3}</li></ol>
<div class="nm"><a class="nut" href="${TAI}">${T.tai}</a>${LIEN_HE?`<a class="nut nhat" href="${LIEN_HE}" target="_blank" rel="noopener">${T.zalo}</a>`:""}</div><div class="don" id="don"></div>`}</div>`;
if(!hop.open)hop.showModal();hop.scrollTop=0;canh(hop);
if(!a.cho){const bm=kho.doc()[id];bm?theo(id,bm):mau(id)}}
const chu=(p,t)=>{p.textContent=t;return p};
function mau(id){const d=$("#don");d.innerHTML=`<h3>${T.mua}</h3><form novalidate><label>${T.ma_may}<input name="may" placeholder="${T.ma_may_vd}" autocomplete="off" spellcheck="false" maxlength="40"></label><label>${T.lien_he}<input name="lien_he" autocomplete="email" maxlength="120"></label><p class="phu2">${T.lien_he_vi}</p><p class="phu2"><b>${T.khong_hoan}</b></p><button class="nut">${T.tao_don}</button><p role="status" class="sai"></p></form>`;
const f=$("form",d),b=$("button",f),bao=$("[role=status]",f);
f.onsubmit=async e=>{e.preventDefault();const may=f.may.value,lh=f.lien_he.value.trim();
if(may.toUpperCase().replace(/[^0-9A-F]/g,"").length!==16){chu(bao,LOI.may);return f.may.focus()}
if(lh.length<6){chu(bao,LOI.lien_he);return f.lien_he.focus()}
b.disabled=true;chu(b,T.dang_tao);chu(bao,"");let x;
try{const r=await fetch(MAY_CHU+"/don",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({app:id,may,lien_he:lh,tieng:EN?"en":"vi"})});x=await r.json()}catch{x={loi:"he_thong"}}
if(!x.bi_mat){b.disabled=false;chu(b,T.tao_don);return chu(bao,LOI[x.loi]||LOI.he_thong)}
kho.ghi({...kho.doc(),[id]:x.bi_mat});if(hop.open&&$("#don")===d)theo(id,x.bi_mat,x)}}
/* theo dõi một đơn tới khi có KEY; đóng khung là thôi hỏi */
async function theo(id,bm,x){const d=$("#don"),l=luot;let cu="";clearTimeout(hen);
const hoiLai=async()=>{let y;try{const r=await fetch(MAY_CHU+"/don/"+bm);y=await r.json()}catch{y={loi:"mang"}}
if(l!==luot||!hop.open)return;
if(y.loi==="khong_thay"){const k=kho.doc();delete k[id];kho.ghi(k);mau(id);return chu($("[role=status]",d),LOI.khong_thay)}
if(y.loi){const s=$("[role=status]",d);s?chu(s,T.mat_mang):d.innerHTML=`<p role="status">${T.mat_mang}</p>`;cu="";hen=setTimeout(hoiLai,8000);return}
ve2(y);if(!y.key)hen=setTimeout(hoiLai,y.status==="paid"?5000:4000)};
const ve2=y=>{const n=y.status+!!y.key;if(n===cu)return;cu=n;const link=location.origin+location.pathname+"#don="+bm+"&app="+id;
d.innerHTML=y.key?`<h3>${T.key_day}</h3><textarea readonly aria-label="KEY"></textarea><button class="nut">${T.chep}</button><p class="phu2">${T.key_dung} <b>${y.ma_may}</b>.</p>`
:y.status==="paid"?`<h3>${T.don_so} ${y.code}</h3><p role="status" class="ok">${T.tao_key}</p>`
:`<h3>${T.quet}</h3><div class="qr"><img alt="QR ${y.code}" src="https://qr.sepay.vn/img?acc=${NH.so}&bank=${NH.ma}&amount=${y.amount_vnd}&des=${y.code}"><dl><dt>${T.ngan_hang}</dt><dd>${NH.ma}</dd><dt>${T.so_tk}</dt><dd>${NH.so}</dd><dt>${T.chu_tk}</dt><dd>${NH.ten}</dd><dt>${T.so_tien}</dt><dd>${Number(y.amount_vnd).toLocaleString(EN?"en-US":"vi-VN")} VND</dd><dt>${T.noi_dung}</dt><dd>${y.code}</dd><dt>${T.ma_may}</dt><dd>${y.ma_may}</dd></dl></div><p>${T.giu_nguyen}</p><p role="status">${T.dang_cho}</p>`;
d.insertAdjacentHTML("beforeend",`<p class="phu2">${T.luu_link}: <a href="${link}">${T.don_so} ${y.code}</a></p>${y.status==="pending"||y.key?`<button class="doi">${T.doi}</button>`:""}`);
if(y.key){const t=$("textarea",d),b=$(".nut",d);t.value=y.key;b.onclick=async()=>{try{await navigator.clipboard.writeText(y.key)}catch{t.select();document.execCommand("copy")}chu(b,T.da_chep);setTimeout(()=>chu(b,T.chep),2000)}}
const o=$(".doi",d);if(o)o.onclick=()=>{clearTimeout(hen);luot++;const k=kho.doc();delete k[id];kho.ghi(k);mau(id)}};
if(x)ve2(x);x?hen=setTimeout(hoiLai,4000):hoiLai()}
const dong=()=>{$$("video",hop).forEach(v=>v.pause());hop.close()};
hop.addEventListener("close",()=>{clearTimeout(hen);luot++});
$(".tat").onclick=dong;hop.onclick=e=>{if(e.target===hop)dong()};
document.addEventListener("click",e=>{const n=e.target.closest("[data-app]");if(n&&!n.dataset.keo)mo(n.dataset.app)});
function theoLink(){const q=new URLSearchParams(location.hash.slice(1)),a=q.get("app"),b=q.get("don");
if(b&&/^[0-9a-f-]{36}$/.test(b)&&APPS.some(x=>x.id===a))kho.ghi({...kho.doc(),[a]:b});if(a)mo(a)}
addEventListener("load",()=>{canh();theoLink()});addEventListener("hashchange",theoLink);
