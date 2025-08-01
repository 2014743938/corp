// app/performance/page.tsx
import React from 'react';
import Hero from '../../components/hero'; // 确保 Hero 组件路径正确
import performance from '../../public/performance.png'; // 导入图片资源
import { Metadata } from 'next'; // 导入Metadata类型

export const metadata: Metadata = {
  title: 'performance',
}


export default function Performance() {
  return (
    // 直接使用 `/home.png` 作为图片路径，无需导入
    <Hero imgUrl={performance} altTxt="Performance" content="Performance ~~~" />
  );
}