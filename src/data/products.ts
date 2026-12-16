export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  categoryId?: number;
  stock: number;
  description?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Bó hoa hồng tươi sắc thắm",
    price: 450000,
    image: "/images/hoa-hong-do.jpg",
    category: "Hoa bó",
    stock: 10,
    description:
      "Bó hoa hồng nhung đỏ rực phối cành hồng vàng tươi tắn, thích hợp trao tặng dịp sinh nhật, kỷ niệm và chúc mừng.",
  },
  {
    id: 2,
    name: "Hoa hướng dương nắng sớm",
    price: 320000,
    image: "/images/hoa-huong-duong.jpg",
    category: "Hoa bó",
    stock: 14,
    description:
      "Đóa hướng dương cánh vàng rực rỡ mang thông điệp lạc quan, vươn lên và thành công trong học tập, công việc.",
  },
  {
    id: 3,
    name: "Hoa tulip hồng Hà Lan",
    price: 520000,
    image: "/images/hoa-tulip-hong.jpg",
    category: "Hoa nhập khẩu",
    stock: 0,
    description:
      "Những búp tulip hồng phấn nhập khẩu từ Hà Lan với dáng cánh thanh lịch, biểu trưng cho sự dịu dàng và trân quý.",
  },
  {
    id: 4,
    name: "Giỏ hoa cẩm tú cầu xanh",
    price: 480000,
    image: "/images/hoa-cam-tu-cau.jpg",
    category: "Giỏ hoa",
    stock: 5,
    description:
      "Cẩm tú cầu xanh lam nở tròn đầy đặn kết từ hàng trăm cánh hoa nhỏ tinh tế, giữ tươi lâu trong không gian mát.",
  },
  {
    id: 5,
    name: "Chậu lan hồ điệp trắng",
    price: 890000,
    image: "/images/lan-ho-diep.jpg",
    category: "Hoa chậu",
    stock: 4,
    description:
      "Chậu lan hồ điệp trắng nhụy vàng sang trọng, cành khỏe bền hoa từ 3–5 tuần, rất hợp trưng bày hoặc mừng khai trương.",
  },
  {
    id: 6,
    name: "Giỏ hoa cúc trắng tinh khôi",
    price: 290000,
    image: "/images/cuc-hoa-mi.jpg",
    category: "Giỏ hoa",
    stock: 18,
    description:
      "Sắc cúc trắng muốt giản dị, trong trẻo mang lại cảm giác bình yên, nhẹ nhàng cho bàn làm việc và góc phòng.",
  },
];
