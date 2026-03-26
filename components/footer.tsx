'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Sản Phẩm',
      links: [
        { label: 'Tính Năng', href: '#' },
        { label: 'Giá', href: '#' },
        { label: 'Bảo Mật', href: '#' },
        { label: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Công Ty',
      links: [
        { label: 'Về Chúng Tôi', href: '#' },
        { label: 'Việc Làm', href: '#' },
        { label: 'Liên Hệ', href: '#' },
        { label: 'Đối Tác', href: '#' },
      ],
    },
    {
      title: 'Tài Nguyên',
      links: [
        { label: 'Tài Liệu', href: '#' },
        { label: 'Trung Tâm Trợ Giúp', href: '#' },
        { label: 'Cộng Đồng', href: '#' },
        { label: 'Trạng Thái', href: '#' },
      ],
    },
    {
      title: 'Pháp Lý',
      links: [
        { label: 'Riêng Tư', href: '#' },
        { label: 'Điều Khoản', href: '#' },
        { label: 'Chính Sách Cookie', href: '#' },
        { label: 'GDPR', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Mail, href: 'mailto:hello@lifemate.com', label: 'Email' },
  ];

  return (
    <footer className="border-t border-border bg-background">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:py-32">
        {/* Brand and Social */}
        <div className="grid gap-12 lg:gap-8 lg:grid-cols-5 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block text-2xl font-bold text-primary mb-6">
              LifeMate Office
            </Link>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Tạo hiện diện kỹ thuật số hoàn hảo của bạn với nền tảng danh mục đầu tư hiện đại của chúng tôi.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid gap-8 md:grid-cols-4">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold text-foreground mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} LifeMate Office. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Chính Sách Riêng Tư
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              Điều Khoản Dịch Vụ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
