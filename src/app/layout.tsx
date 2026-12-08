import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
export const metadata: Metadata = { title: 'Roast & Crumb — Café & Kitchen', description: 'Browse the Roast & Crumb menu and place your order.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className="flex min-h-screen flex-col"><CartProvider>{children}</CartProvider></body></html>; }
