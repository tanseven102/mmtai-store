#!/bin/bash
# Mỗi sáng: viết bài mới → dựng trang → đẩy lên mmtai.app/blog → báo Bing. Crontab gọi, nhật ký ~/.config/mmtai-apps/blog.log
#   blog/hang_ngay.sh [số bài, mặc định 2]
set -uo pipefail
export PATH="$HOME/.local/bin:$(ls -d "$HOME"/.nvm/versions/node/*/bin | sort -V | tail -1):/usr/bin:/bin"
cd "$(dirname "$0")/.." || exit 1
echo "=== $(date '+%F %T')"
hong() { echo "HỎNG: $1"; python3 blog/bao.py "Blog mmtai.app hôm nay chưa ra bài mới: $1. Bài cũ vẫn bình thường, mai máy tự thử lại."; exit 1; }
git pull -q --rebase --autostash || hong "không lấy được mã từ GitHub"
timeout 5400 python3 blog/lay.py "${1:-2}" || hong "máy không viết được bài"
python3 blog/dung.py || hong "lỗi dựng trang"
# chỉ đưa lên phần của blog, việc đang sửa dở ở trang bán thì để yên
P=(blog/bai docs/blog docs/en/blog docs/sitemap.xml docs/llms.txt docs/*.txt); [ -f blog/da-xem.json ] && P+=(blog/da-xem.json)
git add -- "${P[@]}"
git commit -qm "Blog $(date +%F)" -- "${P[@]}" && git push -q || hong "không đẩy được lên GitHub"
sleep 90; python3 blog/bao.py --bing || echo "Bing chưa nhận, bỏ qua"
echo "xong $(date +%T)"
