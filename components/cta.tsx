'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32 lg:py-40 bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Sẵn Sàng Bắt Đầu?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Tham gia hàng trăm người sáng tạo đã chuyển đổi hiện diện trực tuyến của họ. Bắt đầu xây dựng danh mục đầu tư đẹp của bạn hôm nay.
          </p>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl bg-card border border-border/50 p-8 md:p-12 max-w-2xl mx-auto">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-3">
                Địa Chỉ Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="pl-12 h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-3">
                Kể cho chúng tôi về dự án của bạn
              </label>
              <textarea
                id="message"
                placeholder="Mô tả những gì bạn muốn tạo..."
                rows={4}
                className="w-full rounded-lg bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              ></textarea>
            </div>

            <Button
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              Gửi Tin Nhắn <ArrowRight className="h-5 w-5" />
            </Button>

            <p className="text-sm text-muted-foreground">
              Chúng tôi sẽ phản hồi bạn trong vòng 24 giờ.
            </p>
          </form>
        </div>

        {/* Additional CTA */}
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Xem Giá
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-secondary"
          >
            Lên Lịch Minh Họa
          </Button>
        </div>
      </div>
    </section>
  );
}
