'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/30 px-6 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-8">
            <div className="space-y-6">
              <div className="inline-block">
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                Chào mừng bạn
              </span>
              </div>
              <h1 className="text-5xl font-bold leading-tight text-balance tracking-tight sm:text-6xl lg:text-7xl">
                Tạo Danh Tính Kỹ Thuật Số Hoàn Hảo
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Giới thiệu công việc của bạn, chia sẻ câu chuyện và kết nối với khán giả. Nền tảng của chúng tôi giúp bạn xây dựng một hiện diện kỹ thuật số ấn tượng.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                Bắt Đầu Ngay <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-secondary"
              >
                Tìm Hiểu Thêm
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Người Dùng Hài Lòng</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Dự Án Tạo</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">99%</p>
                <p className="text-sm text-muted-foreground">Tỷ Lệ Hài Lòng</p>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-primary/10 to-secondary/20 rounded-2xl p-12 border border-border/50">
                <div className="aspect-square bg-gradient-to-br from-primary/30 to-primary/5 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
