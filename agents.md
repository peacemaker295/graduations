# Dự án thiệp mời tốt nghiệp

## Thiệp cá nhân

Trang chung ở `/`. Mỗi bản ghi trong `data/guests.json` tạo trang `/invite/<slug>`.

- Thêm slug viết thường, phân tách bằng dấu gạch ngang, tên khách và lời mời cá nhân. Dùng `\n\n` để ngắt đoạn trong JSON.
- Giữ slug ổn định sau khi gửi link.
- Chạy lại build và triển khai sau khi sửa danh sách. Next.js tạo sẵn trang khách. `data/guests.js` kiểm tra slug trùng và dữ liệu bắt buộc.
- Giữ danh sách khách phía máy chủ, chỉ truyền thông tin người đang mở thiệp vào giao diện.

## Phát triển

- Chạy `npm install`, `npm run dev` để phát triển và `npm run build` để kiểm tra.
- Các trang dùng chung `components/GraduationPage.jsx`. Mỗi section có component riêng.
- Sửa thông tin người tốt nghiệp và buổi lễ trong `data/graduation.js`. Ghi thời gian với múi giờ Việt Nam. Trang và file lịch dùng chung dữ liệu này.
- Ảnh chân dung là `public/photos/portrait.jpg`. Năm ảnh album có tên tiếng Việt trong `public/photos/`, với chú thích và đường dẫn ở `data/photos.js`.
- Nhạc nền nằm ở `public/background-music.mp3`. Nút phát hiện sau khi mở phong bì.
- Giữ bảng màu kem và hồng pastel, chữ mận đậm, font DejaVu Serif cục bộ, hỗ trợ bàn phím và giảm chuyển động.
- Form phản hồi mô phỏng xác nhận trên trang. Chưa có dịch vụ gửi hay lưu phản hồi.
