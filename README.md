# Shop-NDiep – Lab 01-B đến Lab 03

Tiệm hoa tươi **Shop-NDiep** xây dựng bằng **React + TypeScript + Vite** cho học phần *Công nghệ lập trình hiện đại*.

## Cấu trúc thư mục

```text
├── playground/
│   ├── es6.ts            # Lab 2: luyện 9 phần cú pháp ES6+
│   └── test-cart.ts      # Lab 2: chạy thử các hàm giỏ hàng và lọc hoa bằng Node.js
└── src/
    ├── components/
    │   ├── Banner.tsx        # Khối ưu đãi đầu trang
    │   ├── CategoryList.tsx  # Danh mục hoa đánh số
    │   ├── Header.tsx        # Thanh điều hướng, nút mở giỏ kèm số lượng
    │   ├── SearchBar.tsx     # Lab 3: ô tìm, chọn danh mục, sắp xếp (có kiểm soát)
    │   ├── CartPanel.tsx     # Lab 3: giỏ hàng tăng/giảm/xóa, tổng tiền
    │   ├── ProductCard.tsx   # Thẻ hoa: giá formatPrice, nhãn Hết hàng
    │   ├── ProductList.tsx   # Lưới hoa tự co giãn
    │   └── Footer.tsx        # Chân trang
    ├── data/
    │   └── products.ts       # Kiểu Product & 6 mẫu hoa (ảnh thật)
    ├── utils/
    │   ├── format.ts         # formatPrice
    │   ├── product.ts        # getCategories, filterProducts
    │   └── cart.ts           # 5 hàm giỏ hàng, luôn trả mảng mới
    ├── App.tsx               # Giữ state giỏ hàng & bộ lọc, khu sắp hết hàng (1-5 bó)
    ├── App.css
    └── main.tsx
```

## Khởi chạy dự án

```bash
npm install
npm run dev
node playground/es6.ts
node playground/test-cart.ts
```
