'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard
    router.push('/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Redirecting to Dashboard...</h1>
        <p className="text-gray-500">If you are not redirected automatically, <a href="/dashboard" className="text-blue-600 hover:underline">click here</a>.</p>
      </div>
    </div>
  );
}
