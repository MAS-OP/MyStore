"use client";

import { createClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

// إعداد الاتصال بقاعدة البيانات
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Home() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlans() {
      const { data, error } = await supabase
        .from('plans')
        .select('*')
        .eq('is_active', true)
        .order('price', { ascending: true });
      
      if (!error && data) setPlans(data);
      setLoading(false);
    }
    fetchPlans();
  }, []);

  const handleAction = (planName: string, price: string) => {
    const phone = "9665XXXXXXXX"; // رقم التواصل الخاص بك
    const message = `مرحباً، أود الحصول على تفاصيل: ${planName}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="animate-pulse text-gray-500 font-medium">Loading Experience...</div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      {/* Hero Section - تصميم عصري ومباشر */}
      <section className="py-24 px-6 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
          حلول تقنية متكاملة لبناء المتاجر
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          نمنحك الأدوات اللازمة للنمو في العالم الرقمي، من خلال بنية تحتية فائقة السرعة وواجهات استخدام صُممت بعناية.
        </p>
      </section>

      {/* Plans Grid - هندسة مرنة */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className="group relative p-1 rounded-3xl bg-gradient-to-b from-gray-800 to-transparent hover:from-blue-500 transition-all duration-500"
            >
              <div className="bg-[#111] p-8 rounded-[calc(1.5rem-1px)] h-full flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-gray-200">{plan.name}</h3>
                <div className="text-4xl font-bold mb-8">{plan.price}</div>
                
                <ul className="space-y-4 mb-12 flex-grow">
                  {plan.features?.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start text-gray-400 group-hover:text-gray-300 transition-colors">
                      <svg className="w-5 h-5 text-blue-500 mt-1 ml-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-md leading-tight text-right w-full">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handleAction(plan.name, plan.price)}
                  className="w-full py-4 px-6 bg-white text-black font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95 text-lg"
                >
                  ابدأ الآن
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}