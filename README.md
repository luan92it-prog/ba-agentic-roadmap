# BA Agentic Roadmap

Dự án localhost từ HTML gốc, giữ giao diện và 21 BA states / 5 phases.

## Chạy dự án

Cần Node.js 18 trở lên. Không cần cài thư viện.

```sh
npm run dev
```

Mở http://localhost:3000. Khi lưu HTML, CSS hoặc JavaScript, trình duyệt tự tải lại.
Dừng server bằng Ctrl+C. Đổi cổng: `PORT=3001 npm run dev`.

## Chỉnh sửa

- `index.html`: bố cục kiến trúc và các tiêu đề chung.
- `src/styles.css`: màu sắc, bố cục, animation và responsive.
- `src/data.js`: nội dung 5 phases và 21 states. Mỗi state có thứ tự: mã, tên, entry trigger, inputs, activities, deliverables, exit trigger.
- `src/app.js`: render, chọn state và AI workflow chi tiết của State 01.
- `server.js`: server localhost và tự tải lại khi lưu.

Sau khi sửa `server.js`, khởi động lại server.

## Xuất tài liệu

- Các phase mặc định thu gọn và có thể mở độc lập.
- **Export HTML**: tải một file HTML độc lập, giữ CSS, nội dung và tương tác; mở được khi không chạy server.
- **Export PDF**: mở hộp thoại in, chọn **Save as PDF**. Các phase tự mở khi in và trở về trạng thái trước đó sau khi đóng hộp thoại. Phần State Explorer xuất state đang được chọn.

### Timeline và PDF

Timeline Phase A dùng khoảng 10/12/2026–31/03/2027, chia 4 milestone đề xuất trong `src/data.js` (`implementation.milestones`). Các mốc cần BA Lead xác nhận.

Chọn chế độ PDF cạnh nút Export PDF:
- **Executive overview**: kiến trúc, timeline và tổng quan 21 states; bỏ phần State Explorer.
- **Full detail · 21 states**: thêm nội dung chi tiết đủ 21 states, mỗi state bắt đầu trên trang mới.

Chọn Save as PDF trong hộp thoại in. Đóng hộp thoại sẽ khôi phục trạng thái các phase. Hai chế độ cũng có trong HTML độc lập được tải xuống.
