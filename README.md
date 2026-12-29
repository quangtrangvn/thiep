# Thiệp Đám Hỏi Online (GitHub + Cloudflare Pages)

Bộ mã nguồn tĩnh thuần HTML/CSS/JS, không cần bước build, tối ưu mở trên điện thoại qua Zalo/Messenger và dễ nâng cấp thành thiệp cưới sau này.

## 1. Cấu trúc thư mục
- `index.html`: Khung giao diện và thẻ meta Open Graph (hiển thị ảnh đẹp khi gửi Zalo/Messenger).
- `assets/js/data.js`: **File duy nhất bạn cần sửa** để điền tên, ngày giờ, địa chỉ, link Google Maps, đường dẫn ảnh và bật/tắt QR.
- `assets/css/style.css`: Giao diện tông Đỏ Đô – Kem – Vàng Đồng.
- `assets/js/app.js`: Xử lý cá nhân hóa `?guest=`, đếm ngược, nhạc nền, lightbox và form RSVP.
- `assets/images/`: Nơi thả ảnh cưới/đính hôn của bạn.
- `assets/audio/`: Nơi thả file nhạc nền `bg-music.mp3` (tùy chọn).
- `apps-script/Code.gs`: Mã nguồn Google Apps Script để lưu RSVP & lời chúc miễn phí về Google Sheets.

## 2. Cách bổ sung ảnh sau này
1. Nén ảnh sang định dạng WebP (hoặc JPG nhẹ dưới ~200 KB) và đặt vào `assets/images/`:
   - `cover.webp` (ảnh bìa chính, tỷ lệ ngang 4:3)
   - `og-cover.jpg` (ảnh hiển thị khi gửi link Zalo/Messenger, đúng tỷ lệ `1200x630px`)
   - `album-1.webp` đến `album-4.webp` (có thể thêm nhiều hơn)
2. Mở `assets/js/data.js` và điền đường dẫn ảnh vào mục `photos`.
3. Mở `index.html`, thay `tenmiencuaban.id.vn` ở các thẻ `og:url` và `og:image` thành tên miền thật của bạn.

## 3. Đẩy lên GitHub & chạy trên Cloudflare Pages
1. Giải nén thư mục này và push toàn bộ file lên repository GitHub (Private hoặc Public đều được).
2. Vào **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**, chọn repo vừa tạo.
3. Cấu hình build:
   - **Framework preset**: `None`
   - **Build command**: để trống
   - **Build output directory**: `/`
4. Bấm **Save and Deploy**.
5. Vào tab **Custom domains -> Set up a custom domain** và gắn tên miền riêng của bạn.
