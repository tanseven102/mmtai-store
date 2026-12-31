/* Video hướng dẫn. Chỉ hiện khi YouTube đã công khai: video chưa công khai thì ảnh bìa trả về ô xám 120px. */
{const ID="RtJ1BaBc2fE",xem=document.getElementById("xem"),man=document.getElementById("man"),phim=document.getElementById("phim"),do_=new Image();
do_.onload=()=>{if(do_.naturalWidth>120){xem.hidden=false;phim.hidden=false}};
do_.src=`https://i.ytimg.com/vi/${ID}/mqdefault.jpg?`+Math.floor(Date.now()/3e5);
const phat=s=>{const f=document.createElement("iframe");
f.src=`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&playsinline=1&start=${s}`;
f.title=man.dataset.ten;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
man.replaceChildren(f)};
man.dataset.ten=man.firstElementChild.getAttribute("aria-label");
man.firstElementChild.onclick=()=>phat(0);
phim.onclick=()=>phat(0);
for(const b of document.querySelectorAll("#moc button"))b.onclick=()=>{phat(b.dataset.giay);
for(const x of document.querySelectorAll("#moc button"))x.toggleAttribute("aria-current",x===b);
if(innerWidth<901)man.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}}
