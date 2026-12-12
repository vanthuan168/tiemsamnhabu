import { Clock, Facebook, Gift, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { STORE_INFO } from '@/lib/constants';

export function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-2xl space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-herbal-600">
          Kết nối với Nhà Bu
        </span>
        <h1
          className="text-3xl font-bold text-earth-800 sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Liên hệ &amp; Đặt hàng
        </h1>
        <p className="text-sm text-herbal-900/75 sm:text-base">
          Đặt hàng nhanh chóng qua Zalo hoặc Fanpage. {STORE_INFO.name} luôn sẵn sàng phục vụ
          những chai chè dưỡng nhan và nước sâm mát lành mỗi ngày.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact Channels */}
        <div className="space-y-4 rounded-3xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8">
          <h2
            className="text-xl font-bold text-earth-800"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Thông tin cửa hàng
          </h2>

          <div className="space-y-4 pt-2">
            <a
              href={STORE_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-50 p-4 transition-colors hover:border-herbal-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0068FF] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-earth-800">Đặt hàng qua Zalo</p>
                <p className="text-xs text-herbal-900/65">Nhấn để nhắn tin trực tiếp với chủ tiệm</p>
              </div>
            </a>

            <a
              href={STORE_INFO.fanpageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-50 p-4 transition-colors hover:border-herbal-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-herbal-600 text-white">
                <Facebook className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-earth-800">Fanpage {STORE_INFO.name}</p>
                <p className="text-xs text-herbal-900/65">Theo dõi ưu đãi và hình ảnh mỗi ngày</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-earth-800">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-earth-800">Số điện thoại</p>
                <p className="text-xs text-herbal-900/75">{STORE_INFO.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-earth-800">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-earth-800">Giờ phục vụ</p>
                <p className="text-xs text-herbal-900/75">{STORE_INFO.openHours}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-cream-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-earth-800">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-earth-800">Địa chỉ</p>
                <p className="text-xs text-herbal-900/75">{STORE_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery & Promo Info */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8">
            <h2
              className="flex items-center gap-2 text-xl font-bold text-earth-800"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Truck className="h-5 w-5 text-herbal-600" />
              Hướng dẫn giao hàng
            </h2>
            <div className="mt-4 space-y-3">
              {STORE_INFO.shippingPolicy.map((item) => (
                <div
                  key={item.range}
                  className="flex items-center justify-between rounded-2xl bg-cream-100/70 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-herbal-900/80">{item.range}</span>
                  <span className="font-bold text-earth-800">{item.fee}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-herbal-700 to-earth-700 p-6 text-white shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-cream-300">
              <Gift className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Chương trình ưu đãi
              </span>
            </div>
            <h3
              className="mt-2 text-2xl font-bold text-cream-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {STORE_INFO.promotion}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream-100/85">
              Chỉ cần nhắn tên sản phẩm, số lượng và địa chỉ qua Zalo — Nhà Bu sẽ xác nhận đơn
              và giao lạnh đến tận tay bạn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
