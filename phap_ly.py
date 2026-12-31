"""Trang Riêng tư & điều khoản, Việt + Anh (Google đòi link này để mở đăng nhập cho mọi khách). Sửa là sửa cả hai tiếng.   python3 phap_ly.py"""
from pathlib import Path
D = Path(__file__).parent / "docs"
LH = "tanseven5@gmail.com"
C = {
"vi": ("rieng-tu/", "Riêng tư và điều khoản", "Áp dụng từ 31/12/2026", "Trang chủ", "/", "/en/privacy/", "English", "en", [
 ("Trang lưu gì về bạn", ["Khi bạn đăng nhập Google: tên, email và ảnh đại diện. Trang không đọc được thư, danh bạ, Drive hay YouTube của bạn.",
  "Khi bạn mua app: tên app, mã máy, số tiền, giờ mua, KEY và mã giao dịch ngân hàng.", "Địa chỉ mạng được lưu dưới dạng đã mã hoá một chiều, chỉ để chặn người đặt đơn hàng loạt."]),
 ("Dùng để làm gì", ["Tạo KEY, cho bạn xem lại app đã mua và đổi máy.", "Tìm lại đơn khi bạn cần hỗ trợ.", "Trang không bán thông tin của bạn và không dùng để quảng cáo."]),
 ("Ai xử lý cùng", ["Google xác nhận đăng nhập, Supabase lưu dữ liệu, SePay báo tiền vào, GitHub chứa trang này và bộ cài, YouTube phát video hướng dẫn."]),
 ("App trên máy bạn", ["Kịch bản và video nằm trên máy của bạn.", "Lời cần đọc được gửi tới MMTAI để tạo giọng. Phần viết đi qua tài khoản Claude hoặc ChatGPT của chính bạn.", "App hỏi máy chủ xem có bản mới và KEY còn dùng trên máy đó không."]),
 ("Xoá thông tin", [f"Gửi email tới <a href=\"mailto:{LH}\">{LH}</a> bằng đúng Gmail đã đăng nhập. Xoá xong bạn không xem lại KEY trên trang được nữa.", "Hồ sơ giao dịch có thể được giữ lại khi luật kế toán yêu cầu."]),
 ("Điều khoản mua app", ["Mỗi lần mua dùng lâu dài trên 1 máy. Bạn đổi được máy 2 lần trong 30 ngày.", "App đã mua không hoàn tiền. Hãy xem đoạn mẫu và phần Không làm trước khi trả tiền.",
  "Phí ký tự MMTAI và gói Claude hoặc ChatGPT tính riêng.", "Bạn tự kiểm nội dung trước khi đăng và chịu trách nhiệm với video của mình.", "Không chia sẻ, bán lại hoặc bẻ khoá KEY. KEY vi phạm có thể bị khoá."])]),
"en": ("en/privacy/", "Privacy and terms", "In effect from December 31, 2026", "Home", "/en/", "/rieng-tu/", "Tiếng Việt", "vi", [
 ("What this site keeps about you", ["When you sign in with Google: your name, email and profile picture. The site cannot read your mail, contacts, Drive or YouTube.",
  "When you get an app: the app, machine code, amount, time, KEY and bank transaction number.", "Your network address is kept only as a one-way hash, to stop bulk orders."]),
 ("What it is for", ["Making your KEY, showing the apps you own and letting you change computers.", "Finding your order when you need help.", "Your information is not sold and not used for advertising."]),
 ("Who else handles it", ["Google confirms the sign-in, Supabase stores the data, SePay reports incoming payments, GitHub hosts this site and the installer, YouTube plays the tutorial video."]),
 ("The apps on your computer", ["Scripts and videos stay on your computer.", "The text to be read aloud is sent to MMTAI to make the voice. Writing goes through your own Claude or ChatGPT account.", "The app asks our server whether there is a new version and whether its KEY is still active on that computer."]),
 ("Deleting your information", [f"Email <a href=\"mailto:{LH}\">{LH}</a> from the Gmail address you signed in with. After that you can no longer see your KEYs on this site.", "Payment records may be kept where accounting law requires it."]),
 ("Terms for the apps", ["Each purchase is yours to keep on one computer. You can change computers twice in 30 days.", "Apps are not refundable. Watch the sample and read what the app does not do before you pay.",
  "MMTAI characters and your Claude or ChatGPT plan are billed separately.", "Check the content before you publish it. You are responsible for your own videos.", "Do not share, resell or crack a KEY. A misused KEY can be blocked."])])}
for n, (duong, ten, ngay, nha_ten, nha, kia, kia_ten, kia_n, muc) in C.items():
    vi, en = ("/rieng-tu/", "/en/privacy/")
    than = "".join(f"<h2>{a}</h2><ul>{''.join(f'<li>{x}</li>' for x in b)}</ul>" for a, b in muc)
    f = D / duong / "index.html"; f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(f"""<!DOCTYPE html><html lang="{n}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{ten} · MMTAI</title><link rel="canonical" href="https://mmtai.app/{duong}"><link rel="alternate" hreflang="vi" href="https://mmtai.app{vi}"><link rel="alternate" hreflang="en" href="https://mmtai.app{en}"><link rel="stylesheet" href="/cua-hang/trang.css"><style>
.pl{{width:min(720px,100% - 40px);margin:0 auto;padding:28px 0 90px}}.pl nav{{display:flex;justify-content:space-between;align-items:center;padding-bottom:56px}}.pl h1{{font-size:clamp(34px,6vw,52px)}}.pl h1+p{{margin-top:12px;opacity:.7}}.pl h2{{font-size:23px;margin:44px 0 14px}}.pl ul{{list-style:disc;padding-left:22px}}.pl li{{margin:8px 0}}</style></head><body class="m1"><div class="pl"><nav><a class="logo" href="{nha}">MMTAI</a><a href="{kia}" lang="{kia_n}" hreflang="{kia_n}">{kia_ten}</a></nav><main><h1>{ten}</h1><p>{ngay}</p>{than}</main></div></body></html>""")
print("xong: docs/rieng-tu + docs/en/privacy")
