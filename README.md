# mmtai.app

Trang bán MMTAI Apps, hai tiếng Việt + Anh. **Sửa gì trên trang cũng phải làm cả hai tiếng.**

| File | Là gì |
|---|---|
| `khuon.html` | khuôn chung; chữ nằm trong `chu-vi.json`, `chu-en.json` |
| `docs/cua-hang/chu-vi.js`, `chu-en.js` | chữ của app, câu hỏi, khung mua |
| `docs/cua-hang/chung.js` | danh sách app, khung mua, mã QR, nhận KEY |
| `python3 tao.py` | xuất `docs/index.html` + `docs/en/index.html`; thiếu chữ một tiếng là dừng |

## Blog (mmtai.app/blog + /en/blog)

Mỗi sáng crontab máy chính chạy `blog/hang_ngay.sh`: tìm video từ 1 triệu lượt xem → viết 2 bài Việt + Anh → đẩy lên.

| File | Là gì |
|---|---|
| `blog/lay.py` | tìm video, viết bài, soát bài với lời gốc; `--id <mã video> <nhóm>` để viết đúng một video |
| `blog/dung.py` | dựng mọi trang blog, sitemap, RSS |
| `blog/bai/<mã>.json` | nội dung từng bài; muốn gỡ bài: xoá file, thêm mã vào `blog/da-xem.json`, chạy lại `blog/dung.py` |
