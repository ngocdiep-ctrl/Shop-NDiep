export function formatPrice(value: number): string {
  return value.toLocaleString("vi-VN") + " đ";
}

// "2027-01-05" -> "05/01/2027", đọc thẳng chuỗi ngày nên không bị lệch múi giờ
export function formatDay(day: string): string {
  const [y, m, d] = day.split("-");
  return `${d}/${m}/${y}`;
}
