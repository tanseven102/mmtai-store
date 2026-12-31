/* Cửa hàng MMTAI, dùng chung hai tiếng. Chữ nằm ở chu-vi.js + chu-en.js. cho:1 = chưa bán (đổi thì sửa cả BAN trong functions/cua-hang). App miễn phí do máy chủ báo giá 0 (TANG trong functions/cua-hang). */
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

const giaCua=a=>a.cho?T.sap:a.tang?T.tang:GIA;
/* tài khoản Google: phiên 30 ngày. Máy chủ chưa có mã Google thì ẩn, mua bằng khung cũ */
const PHIEN="mmtai-khach";let khach=null,GOOGLE="";try{khach=JSON.parse(localStorage.getItem(PHIEN))}catch{}
const nho=k=>{khach=k;try{k?localStorage.setItem(PHIEN,JSON.stringify(k)):localStorage.removeItem(PHIEN)}catch{}nutTK()};
async function gui(duong,d={}){let x;try{const r=await fetch(MAY_CHU+duong,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...d,phien:khach?.phien})});x=await r.json()}catch{x={loi:"he_thong"}}
if(x.loi==="dang_nhap"&&duong!=="/vao")nho(null);return x}
function nutTK(){const b=$("#tk");if(!b)return;b.hidden=!GOOGLE;b.textContent=khach?T.tk_app:T.dang_nhap}
const cauHinh=fetch(MAY_CHU+"/cau-hinh").then(r=>r.ok?r.json():{}).catch(()=>({})).then(x=>{GOOGLE=x.google||"";for(const a of APPS)if(x.gia?.[a.id]===0){a.tang=1;const e=$(`.the[data-app="${a.id}"] small`);if(e)e.textContent=e.textContent.replace(GIA,T.tang)}nutTK()});
function dangNhap(d,tieu,xong){d.innerHTML=`<h3>${tieu}</h3><p>${T.dn_vi}</p><div class="gg"></div><p class="phu2">${T.dn_rieng}</p><p role="status" class="sai"></p>`;const s=$("[role=status]",d);
const ve=()=>{google.accounts.id.initialize({client_id:GOOGLE,ux_mode:"popup",callback:async r=>{chu(s,T.dn_dang);const x=await gui("/vao",{id_token:r.credential});if(!x.phien)return chu(s,LOI[x.loi]||LOI.he_thong);nho(x);if(d.isConnected)xong()}});
google.accounts.id.renderButton($(".gg",d),{theme:"outline",size:"large",shape:"pill",text:"continue_with",locale:EN?"en":"vi",width:Math.min(320,d.clientWidth-44)})};
if(window.google?.accounts)return ve();const k=document.createElement("script");k.src="https://accounts.google.com/gsi/client";k.onload=ve;k.onerror=()=>chu(s,T.dn_hong);document.head.append(k)}
const thoat=t=>String(t??"").replace(/[&<>"]/g,c=>"&#"+c.charCodeAt()+";");
/* App của tôi */
async function taiKhoan(){clearTimeout(hen);const l=++luot;$("#trong").innerHTML=`<div class="than"><h2>${T.tk_app}</h2><div class="don" id="don"></div></div>`;if(!hop.open)hop.showModal();hop.scrollTop=0;
const d=$("#don");if(!khach)return dangNhap(d,T.dang_nhap,taiKhoan);d.innerHTML=`<p role="status">…</p>`;veTK(await gui("/toi"),l)}
function veTK(x,l){if(l!==luot||!hop.open)return;const d=$("#don");if(x.loi==="dang_nhap")return taiKhoan();if(x.loi){d.innerHTML=`<p role="status">${T.mat_mang}</p>`;hen=setTimeout(taiKhoan,8000);return}
const ngay=t=>new Date(t).toLocaleDateString(EN?"en-GB":"vi-VN");
$(".than").innerHTML=`<h2>${T.tk_app}</h2><p class="ai2">${thoat(x.nguoi.email)} <button class="doi" id="ra">${T.tk_ra}</button></p><div id="don">${x.don.map((o,i)=>{const a=APPS.find(z=>z.id===o.app)||{ten:o.app,id:""};return `<article class="cua" data-i="${i}">${a.id?`<img src="${L+a.id}.jpg" alt="">`:""}<div><h3>${a.ten}</h3>${o.status!=="paid"?`<p>${T.tk_doi_tien} · ${o.code}</p><button class="doi" data-mo>${T.tk_mo}</button>`
:`<p class="phu2">${o.amount_vnd?T.tk_mua:T.tk_tang} ${ngay(o.paid_at)} · ${o.code}</p>${o.ma_may?`<p>${T.tk_may} <b>${o.ma_may}</b></p>${o.key?`<div class="hang"><button class="nut" data-chep>${T.chep}</button><button class="doi" data-xoa>${T.tk_xoa}</button></div>`:`<p role="status" class="ok">${T.tk_cho}</p>`}`
:`<form novalidate><label>${T.tk_chua}<input name="may" placeholder="${T.ma_may_vd}" aria-label="${T.ma_may}" autocomplete="off" spellcheck="false" maxlength="40"></label><button class="nut">${T.tk_gan}</button></form>`}`}<p role="status" class="sai" data-bao></p></div></article>`}).join("")||`<p>${T.tk_trong}</p><p><button class="nut" id="chon">${T.tk_chon}</button></p>`}</div>`;
$("#ra").onclick=async()=>{await gui("/ra");nho(null);try{google.accounts.id.disableAutoSelect()}catch{}dong()};const c=$("#chon");if(c)c.onclick=()=>{dong();$("#app").scrollIntoView()};
$$(".cua").forEach(r=>{const o=x.don[r.dataset.i],bao=$("[data-bao]",r),lam=async(b,duong,them)=>{b.disabled=true;chu(bao,"");const y=await gui(duong,{code:o.code,...them});if(y.loi&&y.loi!=="dang_nhap"){b.disabled=false;return chu(bao,LOI[y.loi]||LOI.he_thong)}clearTimeout(hen);veTK(y,l)};
const m=$("[data-mo]",r),k=$("[data-chep]",r),xo=$("[data-xoa]",r),f=$("form",r);
if(m)m.onclick=()=>{kho.ghi({...kho.doc(),[o.app]:o.bi_mat});mo(o.app)};if(k)k.onclick=()=>chepKey(k,o.key);
if(xo)xo.onclick=()=>{const h=$(".hang",r);h.innerHTML=`<p>${T.tk_hoi}</p><button class="nut do">${T.tk_co}</button><button class="doi">${T.tk_thoi}</button>`;const[co,thoi]=$$("button",h);co.onclick=()=>lam(co,"/bo-may");thoi.onclick=()=>veTK(x,l);thoi.focus()};
if(f)f.onsubmit=e=>{e.preventDefault();if(f.may.value.toUpperCase().replace(/[^0-9A-F]/g,"").length!==16){chu(bao,LOI.may);return f.may.focus()}lam($("button",f),"/gan-may",{may:f.may.value})}});
if(x.don.some(o=>o.status==="paid"&&o.ma_may&&!o.key)&&!$$(".cua input").some(i=>i.value))hen=setTimeout(async()=>{const y=await gui("/toi");if(!$$(".cua input").some(i=>i.value)&&!$(".hang p"))veTK(y,l)},5000)}
async function chepKey(b,key){try{await navigator.clipboard.writeText(key)}catch{const t=document.createElement("textarea");t.value=key;hop.append(t);t.select();document.execCommand("copy");t.remove()}chu(b,T.da_chep);setTimeout(()=>chu(b,T.chep),2000)}
/* video hướng dẫn của từng app: [mã YouTube, độ dài]. Chưa công khai thì ảnh bìa YouTube chỉ rộng 120px, nút không hiện */
const HD={"war-map-3d":["RtJ1BaBc2fE","11:40"]};
const congKhai=v=>new Promise(xong=>{const i=new Image();i.onload=()=>xong(i.naturalWidth>120);i.onerror=()=>xong(false);i.src=`https://i.ytimg.com/vi/${v}/mqdefault.jpg?`+Math.floor(Date.now()/3e5)});
const khungYT=(v,giay,ten)=>{const f=document.createElement("iframe");f.src=`https://www.youtube-nocookie.com/embed/${v}?autoplay=1&rel=0&playsinline=1&start=${giay}`;f.title=ten;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";return f};
/* khung chi tiết */
document.body.insertAdjacentHTML("beforeend",`<dialog id="hop"><button class="tat" aria-label="${T.dong}">×</button><div id="trong"></div></dialog>`);
const hop=$("#hop");let hen=0,luot=0;
async function mo(id){const a=APPS.find(x=>x.id===id);if(!a)return;await Promise.race([cauHinh,new Promise(r=>setTimeout(r,1500))]);clearTimeout(hen);luot++;
$("#trong").innerHTML=`${vid(a,"controls")}<div class="than">${a.cho?`<span class="sap">${T.sap}</span>`:""}<h2>${a.ten}</h2><p class="vi">${a.vi} · ${a.phut} ${T.phut_moi}</p><p>${a.mo}</p>${HD[id]?`<button class="phim" id="hd" hidden><i aria-hidden="true"></i>${T.xem_hd} · ${HD[id][1]}</button>`:""}<p class="vd">${T.vi_du}: “${a.de}”</p>
<div class="hinh">${[1,2,3].map(n=>`<img src="${GOC}assets/hinh/${a.id}-${n}.jpg" alt="${T.hinh_trong} ${a.ten}" loading="lazy">`).join("")}</div>
<dl><dt>${T.lam_duoc}</dt><dd><ul>${li(a.co)}</ul></dd><dt>${T.khong_lam}</dt><dd>${a.khong}</dd><dt>${T.tieng_doc}</dt><dd>${a.tieng}</dd></dl>
<p class="dt">${T.dang_nay}: <a href="https://www.youtube.com/${a.dt[2]?"watch?v="+a.dt[2]:"results?search_query="+encodeURIComponent(a.dt[0])}" target="_blank" rel="noopener"><b>${view(a.dt[1])}</b> ${T.tren_kenh} ${a.dt[0]}</a>. <small>${T.ghi}</small></p>
${a.cho?`<div class="mua"><b>${T.chua_ban}</b><small>${T.chua_ban_vi}</small></div>`:`<div class="mua"><b>${giaCua(a)}</b><small>${a.tang?T.tang_1:T.mua_1}</small></div>
<ol class="cm"><li>${T.b1}</li><li>${T.b2}</li><li>${a.tang?T.b3_tang:T.b3}</li></ol>
<div class="nm"><a class="nut" href="${TAI}">${T.tai}</a>${LIEN_HE?`<a class="nut nhat" href="${LIEN_HE}" target="_blank" rel="noopener">${T.zalo}</a>`:""}</div><div class="don" id="don"></div>`}</div>`;
if(!hop.open)hop.showModal();hop.scrollTop=0;canh(hop);
const hd=$("#hd");if(hd){congKhai(HD[id][0]).then(x=>{hd.hidden=!x});hd.onclick=()=>{$("#trong>video,#trong>iframe").replaceWith(khungYT(HD[id][0],0,T.xem_hd));hop.scrollTop=0}}
if(!a.cho){const bm=kho.doc()[id];bm?theo(id,bm):cauHinh.then(()=>{if(hop.open&&$("#don"))mau(id)})}}
const chu=(p,t)=>{p.textContent=t;return p};
function mau(id){const d=$("#don"),a=APPS.find(x=>x.id===id),tang=a.tang;if(GOOGLE&&!khach)return dangNhap(d,tang?T.tang_ten:T.dn_de,()=>mau(id));d.innerHTML=`<h3>${tang?T.tang_ten:T.mua}</h3><form novalidate><label>${T.ma_may}<input name="may" placeholder="${T.ma_may_vd}" autocomplete="off" spellcheck="false" maxlength="40"></label>${GOOGLE?`<p class="phu2">${thoat(khach.nguoi.email)}</p>`:`<label>${T.lien_he}<input name="lien_he" autocomplete="email" maxlength="120"></label><p class="phu2">${T.lien_he_vi}</p>`}${tang?"":`<p class="phu2"><b>${T.khong_hoan}</b></p>`}<button class="nut">${tang?T.tang_nhan:T.tao_don}</button><p role="status" class="sai"></p></form>`;
const f=$("form",d),b=$("button",f),bao=$("[role=status]",f);
f.onsubmit=async e=>{e.preventDefault();const may=f.may.value,lh=f.lien_he?f.lien_he.value.trim():"";
if(may.toUpperCase().replace(/[^0-9A-F]/g,"").length!==16){chu(bao,LOI.may);return f.may.focus()}
if(f.lien_he&&lh.length<6){chu(bao,LOI.lien_he);return f.lien_he.focus()}
b.disabled=true;chu(b,T.dang_tao);chu(bao,"");let x;
x=await gui("/don",{app:id,may,lien_he:lh,tieng:EN?"en":"vi"});
if(x.loi==="dang_nhap")return mau(id);if(!x.bi_mat){b.disabled=false;chu(b,tang?T.tang_nhan:T.tao_don);return chu(bao,LOI[x.loi]||LOI.he_thong)}
kho.ghi({...kho.doc(),[id]:x.bi_mat});if(hop.open&&$("#don")===d)theo(id,x.bi_mat,x)}}
/* theo dõi một đơn tới khi có KEY; đóng khung là thôi hỏi */
async function theo(id,bm,x){const d=$("#don"),l=luot;let cu="";clearTimeout(hen);
const hoiLai=async()=>{let y;try{const r=await fetch(MAY_CHU+"/don/"+bm);y=await r.json()}catch{y={loi:"mang"}}
if(l!==luot||!hop.open)return;
if(y.loi==="khong_thay"){const k=kho.doc();delete k[id];kho.ghi(k);mau(id);return chu($("[role=status]",d),LOI.khong_thay)}
if(y.loi){const s=$("[role=status]",d);s?chu(s,T.mat_mang):d.innerHTML=`<p role="status">${T.mat_mang}</p>`;cu="";hen=setTimeout(hoiLai,8000);return}
if(y.status==="paid"&&!y.ma_may){const k=kho.doc();delete k[id];kho.ghi(k);return taiKhoan()}
ve2(y);if(!y.key)hen=setTimeout(hoiLai,y.status==="paid"?5000:4000)};
const ve2=y=>{const n=y.status+!!y.key;if(n===cu)return;cu=n;const link=location.origin+location.pathname+"#don="+bm+"&app="+id;
d.innerHTML=y.key?`<h3>${T.key_day}</h3><textarea readonly aria-label="KEY"></textarea><button class="nut">${T.chep}</button><p class="phu2">${T.key_dung} <b>${y.ma_may}</b>.</p>`
:y.status==="paid"?`<h3>${T.don_so} ${y.code}</h3><p role="status" class="ok">${APPS.find(x=>x.id===id).tang?T.tk_cho:T.tao_key}</p>`
:`<h3>${T.quet}</h3><div class="qr"><img alt="QR ${y.code}" src="https://qr.sepay.vn/img?acc=${NH.so}&bank=${NH.ma}&amount=${y.amount_vnd}&des=${y.code}"><dl><dt>${T.ngan_hang}</dt><dd>${NH.ma}</dd><dt>${T.so_tk}</dt><dd>${NH.so}</dd><dt>${T.chu_tk}</dt><dd>${NH.ten}</dd><dt>${T.so_tien}</dt><dd>${Number(y.amount_vnd).toLocaleString(EN?"en-US":"vi-VN")} VND</dd><dt>${T.noi_dung}</dt><dd>${y.code}</dd><dt>${T.ma_may}</dt><dd>${y.ma_may}</dd></dl></div><p>${T.giu_nguyen}</p><p role="status">${T.dang_cho}</p>`;
d.insertAdjacentHTML("beforeend",`<p class="phu2">${T.luu_link}: <a href="${link}">${T.don_so} ${y.code}</a></p>${y.status==="pending"||y.key?`<button class="doi">${T.doi}</button>`:""}`);
if(y.key){const t=$("textarea",d),b=$(".nut",d);t.value=y.key;b.onclick=()=>chepKey(b,y.key)}
const o=$(".doi",d);if(o)o.onclick=()=>{clearTimeout(hen);luot++;const k=kho.doc();delete k[id];kho.ghi(k);mau(id)}};
if(x)ve2(x);x?hen=setTimeout(hoiLai,4000):hoiLai()}
const dong=()=>{$$("video",hop).forEach(v=>v.pause());hop.close()};
hop.addEventListener("close",()=>{clearTimeout(hen);luot++;$$("iframe",hop).forEach(f=>{if(f.src.includes("youtube"))f.remove()})});
const nutT=$("#tk");if(nutT)nutT.onclick=taiKhoan;
document.addEventListener("click",e=>$$("details.nn[open]").forEach(n=>{if(!n.contains(e.target))n.open=false}));document.addEventListener("keydown",e=>{if(e.key==="Escape")$$("details.nn[open]").forEach(n=>{n.open=false;$("summary",n).focus()})});
$(".tat").onclick=dong;hop.onclick=e=>{if(e.target===hop)dong()};
document.addEventListener("click",e=>{const n=e.target.closest("[data-app]");if(n&&!n.dataset.keo)mo(n.dataset.app)});
function theoLink(){const q=new URLSearchParams(location.hash.slice(1)),a=q.get("app"),b=q.get("don");
if(b&&/^[0-9a-f-]{36}$/.test(b)&&APPS.some(x=>x.id===a))kho.ghi({...kho.doc(),[a]:b});if(a)mo(a)}
addEventListener("load",()=>{canh();theoLink()});addEventListener("hashchange",theoLink);
