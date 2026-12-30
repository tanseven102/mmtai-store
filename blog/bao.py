"""python3 blog/bao.py "chữ"  → nhắn Telegram anh Tân.   python3 blog/bao.py --bing  → báo IndexNow (Bing, Copilot) các bài ra hôm nay."""
import datetime as dt, json, sys, urllib.request
from pathlib import Path
G = Path(__file__).parent
if sys.argv[1] == "--bing":
    from dung import BAI, C, KHOA_INDEXNOW as K, W, dg
    u = [W + dg(b, n) for b in BAI if b["luc"][:10] == str(dt.date.today()) for n in C] + [W + C[n]["goc"] for n in C]
    r = urllib.request.urlopen(urllib.request.Request("https://api.indexnow.org/indexnow", json.dumps({"host": "mmtai.app", "key": K, "keyLocation": f"{W}/{K}.txt", "urlList": u}).encode(), {"Content-Type": "application/json; charset=utf-8"}), timeout=30)
    print("IndexNow", r.status, len(u), "đường dẫn")
else:
    try:
        sys.path.insert(0, str(Path.home() / "projects/SEPTANSEVEN/telegram"))
        import tele_hq
        tele_hq.gui_anh_tan(sys.argv[1])
    except (Exception, SystemExit) as e:
        print("không gửi được Telegram:", e)
