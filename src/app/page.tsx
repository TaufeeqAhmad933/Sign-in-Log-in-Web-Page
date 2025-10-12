'use client';

import { supabase } from '@/lib/supabaseClient';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    async function testSupabase() {
      const { data, error } = await supabase.from('profiles').select('*');
      console.log('data:', data, 'error:', error);
    }
    testSupabase();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <h1 className="text-4xl font-bold text-blue-700">
        Supabase Connection Test 💙
      </h1>
    </div>
  );
}
