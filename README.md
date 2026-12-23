# Shop-NDiep – front-end tiệm hoa tươi (Lab 1 đến Lab 8)

Trang web bán hoa **Shop-NDiep** viết bằng React 19 + TypeScript + Vite cho môn *Công nghệ lập trình hiện đại*.
Lab 1–4 chạy với dữ liệu giả trong máy, từ Lab 7 lấy hoa và đặt đơn qua API của
[Shop-NDiep-server](https://github.com/ngocdiep-ctrl/shop-NDiep-server), Lab 8 có đăng nhập và trang quản trị cho chủ tiệm.

## Chạy thử

1. Bật back-end trước (xem README của Shop-NDiep-server), mặc định ở `http://localhost:4000`.
2. Tạo file `.env` từ `.env.example`. Server chạy cổng khác thì sửa `VITE_API_URL` cho khớp.
3. Cài và chạy:

   ```bash
   npm install
   npm run dev
   ```

4. Mở `http://localhost:5173`. Tài khoản chủ tiệm tạo bằng lệnh `npm run create-admin` bên server.

Kiểm tra trước khi nộp: `npm run lint` (oxlint) và `npm run build`.

## Mỗi buổi làm gì

| Buổi | Nội dung chính |
|---|---|
| Lab 1 | Trang chủ, Banner ưu đãi, danh mục hoa, thẻ hoa có nhãn hết hàng |
| Lab 2 | Thư mục `utils` (định dạng giá, lọc hoa, hàm giỏ), `playground/` thực hành ES6, khu hoa sắp hết |
| Lab 3 | Ô tìm hoa, chọn danh mục, sắp xếp giá, giỏ hoa thêm/bớt/xóa |
| Lab 4 | React Router (Layout + Outlet), CartContext lưu giỏ vào localStorage, trang chi tiết, `/category/:name` |
| Lab 7 | axios gọi API thật, bộ lọc nằm trên URL, phân trang từ server, form đặt hoa và trang cảm ơn |
| Lab 8 | Đăng ký, đăng nhập, giữ phiên bằng JWT, chặn trang theo vai trò, quản trị mẫu hoa và đơn hàng, đổi mật khẩu |

## Lab 8: đăng nhập và quản trị

- **Token:** lưu ở `localStorage` (khóa `shopmini-token`). Interceptor của axios tự gắn `Authorization: Bearer ...`.
  Gặp 401 thì xóa token và chuyển về `/login`, trừ lúc đang hỏi `/auth/me` ở trang công khai
  (token hỏng ở trang chủ thì chỉ bị xóa, khách vẫn xem hoa bình thường).
- **AuthContext:** mở trang là hỏi `/auth/me` để lấy lại người dùng, nhờ vậy F5 không bị đăng xuất.
- **RequireAuth:** bọc các route cần đăng nhập. Chưa đăng nhập thì sang `/login` và nhớ trang đang vào,
  đăng nhập (hoặc đăng ký) xong quay lại đúng trang đó, ví dụ đang đặt hoa thì về `/checkout`.
  Khách vào trang admin thì thấy dòng "Bạn không có quyền xem trang này".
- **Khách:** đặt hoa phải đăng nhập, form giao hoa điền sẵn họ tên. Trang `/my-orders` liệt kê đơn của mình,
  bên dưới có form đổi mật khẩu (bài tập về nhà).
- **Chủ tiệm:** `/admin/products` thêm, sửa, xóa mẫu hoa (hoa đã có trong đơn thì server không cho xóa);
  `/admin/orders` lọc đơn theo trạng thái và đổi trạng thái ngay trong bảng. Đơn đã hủy thì ô trạng thái bị khóa.

## Chức năng làm thêm (ngoài các buổi lab)

Ba chức năng dưới đây cần back-end Shop-NDiep-server bản mới (có bảng `favorites` và các cột hẹn giao).
CSDL cũ từ Lab 8 thì chạy file `database/migrations/2026-12-24-chuc-nang-them.sql` bên server, cách làm ghi trong README của server.

### 1. Hoa yêu thích

Mỗi thẻ hoa có nút trái tim ở góc ảnh, trang chi tiết có nút "Yêu thích" cạnh nút Mua ngay.
Nút dùng `aria-pressed` nên trình đọc màn hình đọc được đang bật hay tắt. Khách chưa đăng nhập bấm tim thì được đưa sang
`/login`, đăng nhập hoặc đăng ký xong quay về đúng trang đang xem.

`FavoritesContext` chỉ giữ danh sách id mẫu hoa đã thả tim, tải một lần mỗi khi đổi người đăng nhập.
Kết quả tải gắn kèm id người dùng, nên đăng xuất xong không còn thấy tim của người trước. Trên thanh tài khoản có liên kết
"Yêu thích (số mẫu)" dẫn tới trang `/favorites`. Bỏ tim ngay trên trang đó thì thẻ hoa biến mất luôn,
chưa thả tim mẫu nào thì trang hiện lời hướng dẫn và liên kết về bộ sưu tập.

### 2. Hẹn ngày giao và lời nhắn thiệp

Form đặt hoa có thêm ô chọn ngày (từ hôm nay đến 30 ngày sau), ô khung giờ (sáng 8h đến 12h, chiều 13h đến 17h,
tối 18h đến 21h) và ô lời nhắn viết lên thiệp có bộ đếm ký tự, tối đa 200. Chọn ngày hôm nay thì khung giờ đã bắt đầu
bị khóa và ghi "(đã qua)". Sau 18h thì ngày sớm nhất tự chuyển sang ngày mai. Giờ luôn tính theo giờ Việt Nam
(`src/utils/delivery.ts`), máy khách đặt múi giờ khác cũng không lệch. Server vẫn kiểm tra lại cùng luật này.

Trang cảm ơn hiện ngày giờ hẹn và lời nhắn, trang "Đơn của tôi" có thêm cột Hẹn giao.
Trang quản trị đơn có cột Hẹn giao (đơn giao trong hôm nay tô màu hồng) và nút "Giao hôm nay" để lọc nhanh,
dùng chung được với ô lọc trạng thái.

### 3. Tự hủy đơn và mua lại

Ở "Đơn của tôi", đơn đang chờ xác nhận có nút "Hủy đơn". Bấm vào sẽ hỏi lại một lần, đồng ý thì gọi
`PATCH /api/orders/:id/cancel` và tải lại bảng. Đơn nào cũng có nút "Mua lại": trang lấy giá và tồn kho hiện tại của
từng mẫu trong đơn, bỏ vào giỏ phần tiệm còn bán được (không vượt tồn kho, có tính cả số đang nằm sẵn trong giỏ),
rồi chuyển sang giỏ hàng kèm dòng báo mẫu nào bị bỏ qua hoặc thiếu số lượng. Không thêm được mẫu nào thì ở lại trang và báo lý do.

## Thư mục `src`

```text
components/   Header, Banner, SearchBar, ProductCard, Pagination, OrderTable,
              RequireAuth, ChangePasswordForm, AdminTabs, FavoriteButton ...
context/      CartContext (giỏ hoa), AuthContext (người đang đăng nhập), FavoritesContext (hoa đã thả tim)
hooks/        useCart, useAuth, useFavorites, useProductFilters (bộ lọc trên URL), useDebouncedValue,
              useLowStock, useRemote (gọi API kèm trạng thái đang tải / lỗi)
pages/        trang cho khách; pages/admin/ cho chủ tiệm
services/     api.ts (axios + interceptor), productService, orderService, authService, favoriteService
types/        kiểu dữ liệu trả về từ API
utils/        định dạng giá và ngày, lọc hoa, hàm giỏ hàng (từ Lab 2), luật hẹn giờ giao (delivery.ts)
```

## Kết quả npm audit

Ngày kiểm tra: 2026-12-17 (Node.js 24.19.0, npm 11.17.0), chạy `npm audit` trong thư mục front-end.

- Quét 126 gói (36 gói chạy thật, 91 gói dev): **found 0 vulnerabilities**, không có mức nào từ low tới critical.
- Không phải nâng hay gỡ thư viện nào. Lần sau có cảnh báo thì thử `npm audit fix`, rồi chạy lại
  `npm run build` và bấm thử các trang chính.
