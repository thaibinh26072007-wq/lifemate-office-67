'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const features = [
    {
      title: 'Thiết Kế Chuyên Nghiệp',
      description: 'Các mẫu đẹp, hiện đại được thiết kế để ấn tượng với khán giả của bạn.',
    },
    {
      title: 'Tùy Chỉnh Dễ Dàng',
      description: 'Tùy chỉnh mọi chi tiết để phù hợp với thương hiệu cá nhân của bạn.',
    },
    {
      title: 'Bố Cục Responsive',
      description: 'Trông tuyệt vời trên tất cả các thiết bị - máy tính, máy tính bảng và di động.',
    },
    {
      title: 'Tối Ưu Hóa SEO',
      description: 'Các thực hành SEO tốt nhất tích hợp để giúp bạn xếp hạng cao hơn.',
    },
    {
      title: 'Hiệu Suất Nhanh',
      description: 'Tốc độ tải nhanh như chớp cho trải nghiệm người dùng tốt nhất.',
    },
    {
      title: 'Hỗ Trợ 24/7',
      description: 'Đội ngũ chuyên dụng của chúng tôi ở đây để giúp bạn thành công.',
    },
  ];

  if (!isClient) {
    return (
      <section id="about" className="px-6 py-24 sm:py-32 lg:py-40 bg-background">
        <div className="mx-auto max-w-7xl" />
      </section>
    );
  }

  return (
    <section id="about" className="px-6 py-24 sm:py-32 lg:py-40 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Tại Sao Chọn Chúng Tôi
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Tất cả những gì bạn cần để tạo ra một hiện diện trực tuyến tuyệt vời chuyển đổi khách truy cập thành khách hàng hoặc người theo dõi.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 border border-border/50 bg-card hover:border-primary/30 transition-colors duration-300"
            >
              <div className="flex gap-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid gap-8 rounded-2xl bg-gradient-to-r from-primary/5 to-primary/10 p-12 md:grid-cols-3 border border-border/50">
          <div className="text-center">
            <p className="text-4xl font-bold text-primary mb-2">500+</p>
            <p className="text-muted-foreground">Người Dùng Hoạt Động Trên Toàn Thế Giới</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary mb-2">10K+</p>
            <p className="text-muted-foreground">Danh Mục Đã Tạo</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-primary mb-2">99%</p>
            <p className="text-muted-foreground">Sự Hài Lòng Của Khách Hàng</p>
          </div>
        </div>
      </div>
    </section>
  );
}
