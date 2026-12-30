"""Dựng trang blog tĩnh từ blog/bai/*.json: docs/blog (Việt) + docs/en/blog (Anh) + sitemap + RSS + llms.txt.   python3 blog/dung.py
Trang nào cũng phải có đủ hai tiếng."""
import datetime as dt, json, re, shutil
from html import escape as h
from pathlib import Path

G = Path(__file__).parent; D = G.parent / "docs"; W = "https://mmtai.app"
KHOA_INDEXNOW = "7c1f0b6e2d9a4f53b8e1a6d2c94f7035"     # khoá công khai, chỉ để chứng minh chủ trang
MOI_TRANG = 18
BAI = sorted((json.loads(f.read_text()) for f in (G / "bai").glob("*.json")), key=lambda b: b["luc"], reverse=True)
C = {"vi": dict(
        ten="Blog MMTAI", goc="/blog/", nha="/", kia="English", nhom_duong="chu-de", trang_duong="trang",
        h1="Học kiếm tiền online và làm YouTube", mo="Mỗi ngày, MMTAI chọn những video hướng dẫn từ 1 triệu lượt xem trên YouTube và viết lại thành bài làm theo được.",
        title="Blog MMTAI: học kiếm tiền online, làm YouTube, dựng video", md="Bài hướng dẫn kiếm tiền online, làm kênh YouTube và dựng video, viết lại từ những video có từ 1 triệu lượt xem. Có bài mới mỗi ngày.",
        nhom={"kiem-tien": ("Kiếm tiền online", "kiem-tien-online", "Các cách kiếm tiền online cho người mới: cần gì, làm từng bước ra sao, chỗ nào dễ vấp."),
              "lam-youtube": ("Làm YouTube", "lam-youtube", "Mở kênh, chọn đề tài, tăng lượt xem và bật kiếm tiền trên YouTube."),
              "dung-video": ("Dựng video", "dung-video", "Quay, dựng, làm ảnh bìa và kể chuyện bằng video cho người mới.")},
        tat_ca="Tất cả", app="Xem ứng dụng", moi="Mới nhất", tu="Từ video của", luot="lượt xem", phut_doc="phút đọc", dang="Đăng ngày", boi="MMTAI",
        ngan="Trả lời ngắn", muc_luc="Trong bài này", goc_vd="Video gốc", phat="Phát video", hoi="Câu hỏi thường gặp", xem_doan="Xem đoạn", luu_y="Lưu ý", lien="Bài liên quan", truoc="Bài mới hơn", sau="Bài cũ hơn", trang="Trang",
        cach="Bài này viết ra sao", cach_mo="Bài do AI viết lại từ lời trong video “{t}” của {k}, rồi máy đối chiếu lại với lời gốc trước khi đăng. MMTAI không có quan hệ gì với kênh này. Con số thu nhập là lời của người làm video, không phải mức bạn sẽ đạt được. Giá và quy định có thể đã đổi từ khi video ra ({n}).",
        cta="Muốn làm video mà không cần tự dựng?", cta_mo="Ứng dụng MMTAI chạy trên máy Windows: bạn gõ tiêu đề, app làm giọng đọc, nhạc, hình và 3 ảnh bìa. Bạn xem lại rồi tự đăng.", cta_nut="Xem các ứng dụng",
        chua="Chủ đề này sắp có bài.", chan="Nền tảng, giá và luật thay đổi thường xuyên. Hãy kiểm tra lại trước khi bỏ tiền.", bo_qua="Tới nội dung"),
     "en": dict(
        ten="MMTAI Blog", goc="/en/blog/", nha="/en/", kia="Tiếng Việt", nhom_duong="topic", trang_duong="page",
        h1="Learn to earn online and grow on YouTube", mo="Every day MMTAI picks tutorials with over a million YouTube views and turns them into guides you can follow.",
        title="MMTAI Blog: earn online, grow on YouTube, edit videos", md="Step-by-step guides on making money online, running a YouTube channel and editing videos, based on tutorials with over a million views. New every day.",
        nhom={"kiem-tien": ("Make money online", "make-money-online", "Ways to earn online for beginners: what you need, the steps, and where people get stuck."),
              "lam-youtube": ("Grow on YouTube", "grow-on-youtube", "Start a channel, pick topics, get more views and turn on monetization."),
              "dung-video": ("Video editing", "video-editing", "Shooting, editing, thumbnails and storytelling for beginners.")},
        tat_ca="All", app="See the apps", moi="Latest", tu="From a video by", luot="views", phut_doc="min read", dang="Published", boi="MMTAI",
        ngan="Short answer", muc_luc="In this article", goc_vd="Source video", phat="Play video", hoi="Common questions", xem_doan="Watch at", luu_y="Note", lien="Related articles", truoc="Newer", sau="Older", trang="Page",
        cach="How this article was made", cach_mo="AI wrote this article from what is said in “{t}” by {k}, and a second pass checked it against the original words before publishing. MMTAI has no connection with the channel. Income figures are the creator’s own claims, not what you should expect. Prices and rules may have changed since the video came out ({n}).",
        cta="Want videos without editing them yourself?", cta_mo="MMTAI apps run on Windows. You type a title; the app makes the narration, music, visuals and 3 thumbnails. You review the video and upload it yourself.", cta_nut="See the apps",
        chua="Articles on this topic are coming soon.", chan="Platforms, prices and rules change often. Check the current ones before you spend money.", bo_qua="Skip to content")}
THANG = "January February March April May June July August September October November December".split()



def nut_ngon_ngu(n, kia):                      # cùng một nút với trang chủ (khuon.html)
    muc = [("vi", "Tiếng Việt"), ("en", "English")]
    ds = "".join(f'<a href="{"" if x == n else kia}" lang="{x}"' + (' aria-current="true"' if x == n else f' hreflang="{x}"') + f">{t}</a>" for x, t in muc)
    nhan = {"vi": "Ngôn ngữ: Tiếng Việt", "en": "Language: English"}[n]
    return f'''<details class="nn"><summary aria-label="{nhan}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg><span>{n.upper()}</span><svg class="mui" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div>{ds}</div></details>'''


def ngay(s, n): y, m, d = map(int, s[:10].split("-")); return f"{d}/{m}/{y}" if n == "vi" else f"{THANG[m-1]} {d}, {y}"
def view(v, n):
    x = f"{v/1e6:.1f}".rstrip("0").rstrip(".")
    return f"{x.replace('.', ',')} triệu {C[n]['luot']}" if n == "vi" else f"{x}M {C[n]['luot']}"
def gio(s): return (f"{s//3600}:{s//60%60:02d}:{s%60:02d}" if s >= 3600 else f"{s//60}:{s%60:02d}")
def dg(b, n): return f"{C[n]['goc']}{b[n]['slug']}/"
def dn(k, n): return f"{C[n]['goc']}{C[n]['nhom_duong']}/{C[n]['nhom'][k][1]}/"
def dt_trang(goc, i, n): return goc if i == 1 else f"{goc}{C[n]['trang_duong']}/{i}/"
def anh(b, co="mqdefault"): return f"https://i.ytimg.com/vi/{b['id']}/{co}.jpg"
def dem_tu(x): return len(re.findall(r"\w+", json.dumps(x, ensure_ascii=False)))
def doc(b, n): return max(3, round(dem_tu(b[n]["muc"]) / (270 if n == "vi" else 220)))
def ld(x): return '<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False).replace("<", "\\u003c") + "</script>"


def khung(n, duong, kia, title, md, than, them="", anh_og=W + "/assets/loop/animated-history.jpg", loai="website", chon=None):
    c, k = C[n], "en" if n == "vi" else "vi"
    vi, en = (duong, kia) if n == "vi" else (kia, duong)
    nav = "".join(f'<a href="{dn(x, n)}"{" aria-current=page" if chon == x else ""}>{c["nhom"][x][0]}</a>' for x in c["nhom"])
    return f"""<!DOCTYPE html><html lang="{n}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{h(title)}</title><meta name="description" content="{h(md)}"><link rel="canonical" href="{W}{duong}"><link rel="alternate" hreflang="vi" href="{W}{vi}"><link rel="alternate" hreflang="en" href="{W}{en}"><link rel="alternate" hreflang="x-default" href="{W}{en}"><link rel="alternate" type="application/rss+xml" title="{c['ten']}" href="{c['goc']}rss.xml"><meta property="og:type" content="{loai}"><meta property="og:title" content="{h(title)}"><meta property="og:description" content="{h(md)}"><meta property="og:url" content="{W}{duong}"><meta property="og:image" content="{anh_og}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/blog/blog.css">{them}</head><body>
<a class="boqua" href="#nd">{c['bo_qua']}</a><header class="dau"><div class="w"><a class="logo" href="{c['nha']}">MMTAI</a><nav aria-label="Blog"><a href="{c['goc']}"{" aria-current=page" if chon == "goc" else ""}>Blog</a>{nav}</nav>{nut_ngon_ngu(n, kia)}<a class="nut" href="{c['nha']}#app">{c['app']}</a></div></header>
<main id="nd">{than}</main>
<footer><div class="w"><a class="logo" href="{c['nha']}">MMTAI</a><p>{c['chan']}</p><p><a href="{c['goc']}">Blog</a> · <a href="{c['goc']}rss.xml">RSS</a> · <a href="{c['nha']}">mmtai.app</a></p></div></footer></body></html>"""


def the(b, n, to=False):
    c, x, v = C[n], b[n], b["video"]
    return f"""<article class="the{' to' if to else ''}"><a class="anh" href="{dg(b, n)}" tabindex="-1" aria-hidden="true"><img src="{anh(b, 'hqdefault' if to else 'mqdefault')}" alt="" {'' if to else 'loading="lazy" '}width="320" height="180"><span>{gio(v['giay'])}</span></a><div><p class="meta"><b>{c['nhom'][b['nhom']][0]}</b> {ngay(b['luc'], n)} · {doc(b, n)} {c['phut_doc']}</p><h{2 if to else 3}><a href="{dg(b, n)}">{h(x['tieu_de'])}</a></h{2 if to else 3}><p>{h(x['mo_ta'])}</p><p class="nguon">{c['tu']} {h(v['kenh'])} · {view(v['view'], n)}</p></div></article>"""


def cta(n): c = C[n]; return f'<aside class="cta"><div><h2>{c["cta"]}</h2><p>{c["cta_mo"]}</p></div><a class="nut" href="{c["nha"]}#app">{c["cta_nut"]}</a></aside>'


def danh_sach(n, k=None):
    """Trang chủ blog hoặc một chủ đề, chia trang."""
    c, kia = C[n], "en" if n == "vi" else "vi"
    ds = [b for b in BAI if k in (None, b["nhom"])]
    goc, goc_kia = (c["goc"], C[kia]["goc"]) if not k else (dn(k, n), dn(k, kia))
    tieu, mo = (c["h1"], c["mo"]) if not k else (c["nhom"][k][0], c["nhom"][k][2])
    so = max(1, -(-len(ds) // MOI_TRANG))
    for i in range(1, so + 1):
        lo = ds[(i - 1) * MOI_TRANG:i * MOI_TRANG]; dau = i == 1 and lo
        tab = "".join(f'<a href="{u}"{" aria-current=page" if u == goc else ""}>{t}</a>' for u, t in
                      [(c["goc"], c["tat_ca"])] + [(dn(x, n), c["nhom"][x][0]) for x in c["nhom"]])
        sang = "".join(f'<a href="{dt_trang(goc, j, n)}">{t}</a>' for j, t in ((i - 1, "← " + c["truoc"]), (i + 1, c["sau"] + " →")) if 1 <= j <= so)
        than = f'<div class="w"><div class="mo"><h1>{tieu}</h1><p>{mo}</p></div><div class="tab">{tab}</div>' + \
               (the(lo[0], n, True) if dau else "") + f'<div class="luoi">{"".join(the(b, n) for b in (lo[1:] if dau else lo))}</div>' + \
               ("" if lo else f"<p>{c['chua']}</p>") + (f'<div class="sang">{sang}</div>' if sang else "") + cta(n) + "</div>"
        t = (c["title"] if not k else f"{tieu} | {c['ten']}") + (f" · {c['trang']} {i}" if i > 1 else "")
        ghi(dt_trang(goc, i, n), khung(n, dt_trang(goc, i, n), dt_trang(goc_kia, i, kia), t, c["md"] if not k else mo, than, chon=k or "goc"))


def khoi(k, n):
    l = k["loai"]
    if l == "p": return f"<p>{h(k['chu'])}</p>"
    if l == "luu_y": return f'<p class="luuy"><b>{C[n]["luu_y"]}:</b> {h(k["chu"])}</p>'
    if l in ("ds", "buoc"): t = "ul" if l == "ds" else "ol"; return f"<{t}>" + "".join(f"<li>{h(y)}</li>" for y in k["y"]) + f"</{t}>"
    return '<div class="bang"><table><thead><tr>' + "".join(f'<th scope="col">{h(x)}</th>' for x in k["cot"]) + "</tr></thead><tbody>" + \
           "".join("<tr>" + "".join(f"<td>{h(x)}</td>" for x in r) + "</tr>" for r in k["hang"]) + "</tbody></table></div>"


def bai(b, n):
    c, x, v, kia = C[n], b[n], b["video"], "en" if n == "vi" else "vi"
    yt = f"https://www.youtube.com/watch?v={b['id']}"; url = W + dg(b, n); nhom = c["nhom"][b["nhom"]][0]
    ml = "".join(f'<li><a href="#m{i}">{h(m["h"])}</a></li>' for i, m in enumerate(x["muc"], 1))
    muc = "".join(f'<section id="m{i}"><h2>{h(m["h"])}</h2>' + (f'<a class="doan" href="{yt}&t={m["giay"]}s" data-giay="{m["giay"]}" target="_blank" rel="noopener">{c["xem_doan"]} {gio(m["giay"])}</a>' if m.get("giay") else "")
                  + "".join(khoi(k, n) for k in m["khoi"]) + "</section>" for i, m in enumerate(x["muc"], 1))
    faq = "".join(f"<details{' open' if i == 0 else ''}><summary>{h(f['h'])}</summary><p>{h(f['d'])}</p></details>" for i, f in enumerate(x["faq"]))
    lien = sorted((o for o in BAI if o["id"] != b["id"]), key=lambda o: o["nhom"] != b["nhom"])[:3]
    than = f"""<div class="w bai"><article><nav class="duong" aria-label="Breadcrumb"><a href="{c['goc']}">Blog</a> / <a href="{dn(b['nhom'], n)}">{nhom}</a></nav>
<h1>{h(x['tieu_de'])}</h1><p class="meta">{c['dang']} <time datetime="{b['luc'][:10]}">{ngay(b['luc'], n)}</time> · {doc(b, n)} {c['phut_doc']} · {c['tu']} {h(v['kenh'])}</p>
<p class="ngan"><b>{c['ngan']}:</b> {h(x['tra_loi_ngan'])}</p>{"".join(f"<p>{h(p)}</p>" for p in x['mo_bai'])}
<figure class="vd"><button type="button" data-yt="{b['id']}" aria-label="{c['phat']}: {h(v['tieu_de'])}"><img src="{anh(b, 'hqdefault')}" alt="" width="480" height="360"><i aria-hidden="true"></i></button><figcaption>{c['goc_vd']}: <a href="{yt}" target="_blank" rel="noopener">{h(v['tieu_de'])}</a>, <a href="{h(v['kenh_url'])}" target="_blank" rel="noopener">{h(v['kenh'])}</a> · {view(v['view'], n)} ({ngay(b['luc'], n)})</figcaption></figure>
<details class="ml-nho"><summary>{c['muc_luc']}</summary><ol>{ml}</ol></details>{muc}<section id="hoi"><h2>{c['hoi']}</h2>{faq}</section>
<section class="cach"><h2>{c['cach']}</h2><p>{c['cach_mo'].format(t=h(v['tieu_de']), k=h(v['kenh']), n=ngay(v['ngay'], n))}</p></section></article>
<aside class="ml"><b>{c['muc_luc']}</b><ol>{ml}</ol></aside></div><div class="w">{cta(n)}{f'<h2 class="h-lien">{c["lien"]}</h2><div class="luoi">{"".join(the(o, n) for o in lien)}</div>' if lien else ""}</div>
<script>{{const f=document.querySelector(".vd"),phat=g=>{{const id=f.dataset.id||f.querySelector("button").dataset.yt;f.dataset.id=id;const c=f.querySelector("button,iframe"),i=document.createElement("iframe");i.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&start="+g;i.title={json.dumps(c['goc_vd'], ensure_ascii=False)};i.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";i.referrerPolicy="strict-origin-when-cross-origin";i.allowFullscreen=true;c.replaceWith(i)}};
f.querySelector("button").onclick=()=>phat(0);document.querySelectorAll("[data-giay]").forEach(a=>a.onclick=e=>{{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();phat(a.dataset.giay);f.scrollIntoView({{block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}})}})}}</script>"""
    to = {"@type": "Organization", "name": "MMTAI", "url": W}
    so = ld({"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "headline": x["tieu_de"], "description": x["mo_ta"], "datePublished": b["luc"], "dateModified": b["luc"], "inLanguage": n, "author": to, "publisher": to, "image": anh(b, "hqdefault"), "mainEntityOfPage": url, "articleSection": nhom, "isBasedOn": yt},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": f["h"], "acceptedAnswer": {"@type": "Answer", "text": f["d"]}} for f in x["faq"]]},
        {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i, "name": t, "item": W + u} for i, (t, u) in enumerate([("Blog", c["goc"]), (nhom, dn(b["nhom"], n)), (x["tieu_de"], dg(b, n))], 1)]}]})
    ghi(dg(b, n), khung(n, dg(b, n), dg(b, kia), f"{x['tieu_de']} | MMTAI", x["mo_ta"], than, so, anh(b, "hqdefault"), "article", b["nhom"]))


TRANG = []
def ghi(duong, chu):
    f = D / duong.strip("/") / "index.html"; f.parent.mkdir(parents=True, exist_ok=True); f.write_text(chu); TRANG.append(duong)


def rss(n):
    from email.utils import format_datetime as fd
    c = C[n]
    (D / c["goc"].strip("/") / "rss.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>{c["ten"]}</title><link>{W}{c["goc"]}</link><description>{h(c["md"])}</description><language>{n}</language>'
        + "".join(f"<item><title>{h(b[n]['tieu_de'])}</title><link>{W}{dg(b, n)}</link><guid>{W}{dg(b, n)}</guid><pubDate>{fd(dt.datetime.fromisoformat(b['luc']))}</pubDate><description>{h(b[n]['mo_ta'])}</description></item>" for b in BAI[:30]) + "</channel></rss>")


if __name__ == "__main__":
    for n in C: shutil.rmtree(D / C[n]["goc"].strip("/"), ignore_errors=True)
    for n in C:
        danh_sach(n)
        for k in C[n]["nhom"]: danh_sach(n, k)
        for b in BAI: bai(b, n)
        rss(n)
    shutil.copy(G / "blog.css", D / "blog/blog.css")
    luc = {dg(b, n): b["luc"][:10] for b in BAI for n in C}
    (D / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        + "".join(f"<url><loc>{W}{t}</loc>{f'<lastmod>{luc[t]}</lastmod>' if t in luc else ''}</url>" for t in ["/", "/en/", *TRANG]) + "</urlset>")
    (D / f"{KHOA_INDEXNOW}.txt").write_text(KHOA_INDEXNOW)
    (D / "llms.txt").write_text("# MMTAI\n\n> Windows apps that make YouTube videos from a title, plus a daily blog of how-to guides in English and Vietnamese on earning online, YouTube and video editing.\n\n"
        f"- [Apps]({W}/en/)\n- [Blog]({W}/en/blog/)\n- [Blog tiếng Việt]({W}/blog/)\n\n## Articles\n\n" + "".join(f"- [{b['en']['tieu_de']}]({W}{dg(b, 'en')}): {b['en']['mo_ta']}\n" for b in BAI))
    print(f"{len(BAI)} bài, {len(TRANG)} trang")
