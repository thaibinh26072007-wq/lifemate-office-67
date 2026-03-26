'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'Thiết Kế Web Hiện Đại',
      category: 'Thiết Kế',
      description: 'Một thiết kế web hiện đại tuyệt vời thể hiện các xu hướng thiết kế mới nhất.',
      tags: ['UI/UX', 'Web Design', 'Figma'],
      color: 'from-blue-500/20 to-blue-600/10',
    },
    {
      id: 2,
      title: 'Nền Tảng Thương Mại Điện Tử',
      category: 'Phát Triển',
      description: 'Nền tảng thương mại điện tử đầy đủ tính năng với tích hợp thanh toán an toàn.',
      tags: ['React', 'Node.js', 'Database'],
      color: 'from-green-500/20 to-green-600/10',
    },
    {
      id: 3,
      title: 'Giao Diện Ứng Dụng Di Động',
      category: 'Di Động',
      description: 'Giao diện ứng dụng di động đẹp với trải nghiệm người dùng trực quan.',
      tags: ['Mobile', 'iOS', 'Android'],
      color: 'from-purple-500/20 to-purple-600/10',
    },
    {
      id: 4,
      title: 'Nhận Dạng Thương Hiệu',
      category: 'Thương Hiệu',
      description: 'Hệ thống nhận dạng thương hiệu hoàn chỉnh bao gồm logo và hướng dẫn.',
      tags: ['Branding', 'Logo', 'Guidelines'],
      color: 'from-orange-500/20 to-orange-600/10',
    },
    {
      id: 5,
      title: 'Bảng Điều Khiển Phân Tích',
      category: 'Phát Triển',
      description: 'Bảng điều khiển phân tích thời gian thực với biểu đồ tương tác.',
      tags: ['Analytics', 'Charts', 'Real-time'],
      color: 'from-red-500/20 to-red-600/10',
    },
    {
      id: 6,
      title: 'Trang Đích SaaS',
      category: 'Thiết Kế',
      description: 'Trang đích chuyển đổi cao cho sản phẩm SaaS.',
      tags: ['Landing Page', 'SaaS', 'Conversion'],
      color: 'from-teal-500/20 to-teal-600/10',
    },
  ];

  return (
    <section id="portfolio" className="px-6 py-24 sm:py-32 lg:py-40 bg-secondary/20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            Công Việc Nổi Bật
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Khám phá một lựa chọn các dự án mới nhất của chúng tôi và xem những gì chúng tôi có thể tạo cho bạn.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border border-border/50 bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
                  <ArrowUpRight className="h-8 w-8 text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                    {project.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
