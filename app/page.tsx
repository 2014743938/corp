// app/page.tsx
import Header from './components/header';
import Hero from './components/Hero';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero
        title="欢迎来到首页"
        description="这是一个 Next.js 应用的首页"
      />
      <div className="container mx-auto py-10">
        <h2 className="text-2xl font-bold mb-6">主要内容区域</h2>
        <p>这里是首页的具体内容...</p>
      </div>
    </main>
  );
}