// app/performance/page.tsx
import React from 'react';
import Hero from '../../components/hero'; // 确保 Hero 组件路径正确
import reliability from '../../public/reliability.png'; // 导入图片资源
import { Metadata } from 'next'; // 导入Metadata类型

export const metadata: Metadata = {
  title: 'reliability',
}


export default function Page() {
  return (
    // 直接使用 `/home.png` 作为图片路径，无需导入
    <Hero imgUrl={reliability} altTxt="Reliability" content="Reliability ~~~" />
  );
}