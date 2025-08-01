// app/page.tsx
import Header from "../components/header"; // 假设引入了Hero组件

export default function heroPage() {
    return (
        <main className="min-h-screen">
            <Header

            />
            <div className="container mx-auto py-10">
                <h2 className="text-2xl font-bold mb-6">Hero内容区域</h2>
                <p>这里是Hero页面的具体内容...</p>
            </div>
        </main>
        // <main className="min-h-screen">
        //     {/* 页面内容示例 */}
        //     <Header
        //         title="欢迎来到首页"
        //         description="这是一个Next.js应用的首页"
        //     />

        //     <div className="container mx-auto py-10">
        //         <h2 className="text-2xl font-bold mb-6">主要内容区域</h2>
        //         <p>这里是首页的具体内容...</p>
        //     </div>
        // </main>
    );
} 
