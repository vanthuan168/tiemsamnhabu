export const STORE_INFO = {
  name: 'Tiệm Sâm Nhà Bu',
  tagline: 'Chè Dưỡng Nhan & Nước Sâm Thảo Mộc Nấu Thủ Công Mỗi Ngày',
  zaloUrl: (import.meta.env.VITE_ZALO_URL as string) || 'https://zalo.me/0900000000',
  fanpageUrl: (import.meta.env.VITE_FANPAGE_URL as string) || 'https://facebook.com/tiemsamnhabu',
  phone: (import.meta.env.VITE_PHONE_NUMBER as string) || '0900 000 000',
  address: 'Đang cập nhật địa chỉ cửa hàng',
  openHours: '08:00 – 21:00 mỗi ngày',
  promotion: 'Mua 10 chai tặng 1 chai',
  shippingPolicy: [
    { range: 'Dưới 5km', fee: 'Freeship (0đ)', highlight: true },
    { range: 'Từ 5km – 15km', fee: '15.000đ', highlight: false },
    { range: 'Trên 15km', fee: '25.000đ', highlight: false },
  ],
};

export function buildZaloOrderLink(productName?: string): string {
  const base = STORE_INFO.zaloUrl;
  if (!productName) return base;
  // Zalo.me links open chat directly; users can also copy/paste the product name
  return base;
}
