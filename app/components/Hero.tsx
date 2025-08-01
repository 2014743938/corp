// app/components/Hero.tsx
import React from 'react';

// 定义 Hero 组件的 props 类型
interface HeroProps {
    title: string;
    description: string;
}

const Hero: React.FC<HeroProps> = ({ title, description }) => {
    return (
        <div className="hero-container">
            <h1 className="text-4xl font-bold mb-4">{title}</h1>
            <p className="text-lg mb-8">{description}</p>
            {/* 可以根据需要添加更多内容，比如按钮、图片等 */}
        </div>
    );
};

export default Hero;