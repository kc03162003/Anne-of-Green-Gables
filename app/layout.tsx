import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: '下午茶風波｜綠屋友誼調查局', description: '康軒國語六上第十一課閱讀理解學習遊戲。' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="zh-Hant"><body>{children}</body></html>; }
