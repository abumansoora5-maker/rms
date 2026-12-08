'use client';
import { CheckCircle2 } from 'lucide-react';
export default function Toast({ message }: { message: string }) { return <div role="status" className="fixed bottom-24 right-6 z-50 flex items-center gap-gutter-sm rounded-lg bg-success px-gutter-md py-3 text-on-success shadow-lg"><CheckCircle2 className="h-5 w-5 shrink-0"/><span className="font-label text-label-lg">{message}</span></div>; }
