// Giống luật bên server (src/utils/delivery.js): client chặn sớm cho dễ dùng, server vẫn kiểm tra lại.
// shortcut: khung giờ chép tay ở cả hai nơi, đổi giờ thì sửa cả hai; khi tiệm cần đổi khung thường xuyên thì cho server trả danh sách khung qua API.
export const DELIVERY_SLOTS = [
  { value: "sang", label: "Sáng 8h–12h", start: 8 },
  { value: "chieu", label: "Chiều 13h–17h", start: 13 },
  { value: "toi", label: "Tối 18h–21h", start: 18 },
];
export const MAX_DAYS_AHEAD = 30;
export const CARD_MAX = 200;

const VN_OFFSET = 7 * 60 * 60 * 1000; // tiệm ở Việt Nam (UTC+7), máy khách đặt múi giờ nào cũng tính theo giờ tiệm

export function shopClock(now = new Date()) {
  const iso = new Date(now.getTime() + VN_OFFSET).toISOString();
  return { today: iso.slice(0, 10), hour: Number(iso.slice(11, 13)) };
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(day) + n * 86_400_000).toISOString().slice(0, 10);
}

export function slotLabel(slot: string): string {
  return DELIVERY_SLOTS.find((s) => s.value === slot)?.label ?? slot;
}
