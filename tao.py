"""Tạo docs/index.html (Việt) + docs/en/index.html (Anh) từ khuon.html. LUẬT: sửa gì trên trang bán là làm luôn cả tiếng Anh.
Thiếu chữ ở một trong hai tiếng là DỪNG, không xuất trang.   python3 tao.py"""
import json, re, subprocess, sys
from pathlib import Path
G = Path(__file__).parent
khuon = (G / "khuon.html").read_text()
chu = {n: json.loads((G / f"chu-{n}.json").read_text()) for n in ("vi", "en")}
can = set(re.findall(r"\{\{(\w+)\}\}", khuon))
for n, d in chu.items():
    if can ^ set(d):
        sys.exit(f"chu-{n}.json lệch khuôn: {sorted(can ^ set(d))}")
def hinh(x):                                    # bộ khung ô chữ, để so hai tiếng
    return {k: hinh(v) for k, v in x.items()} if isinstance(x, dict) else [hinh(v) for v in x] if isinstance(x, list) else type(x).__name__
js = {n: json.loads(subprocess.run(["node", "-e", f"global.window=global;require('{G}/docs/cua-hang/chu-{n}.js');console.log(JSON.stringify(window.CHU,(k,v)=>typeof v==='function'?'ham':v))"], capture_output=True, text=True, check=True).stdout) for n in chu}
if hinh(js["vi"]) != hinh(js["en"]):
    sys.exit("chu-vi.js và chu-en.js không khớp nhau: thêm bớt mục nào phải làm cả hai tiếng")
for n, d in chu.items():
    out = re.sub(r"\{\{(\w+)\}\}", lambda m: d[m[1]], khuon)
    if n == "en" and re.search(r"[À-ÖØ-ỹ]", out.replace("Tiếng Việt", "")):
        sys.exit("Trang tiếng Anh còn sót chữ Việt")
    (G / "docs" / ("index.html" if n == "vi" else "en/index.html")).write_text(out)
if re.search(r"[À-ÖØ-ỹ]", json.dumps(js["en"], ensure_ascii=False)):
    sys.exit("chu-en.js còn sót chữ Việt")
print("xong: docs/index.html + docs/en/index.html")
