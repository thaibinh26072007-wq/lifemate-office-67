'use client';

import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Portfolio from '@/components/portfolio';
import CTA from '@/components/cta';
import Footer from '@/components/footer';
import ChatbotWidget from '@/components/chatbot-widget';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Portfolio />
      <CTA />
      <Footer />
      <ChatbotWidget />
    </main>
  );
}
