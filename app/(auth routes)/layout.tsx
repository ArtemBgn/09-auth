'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type PublicLayoutProps = {
  children: React.ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    router.refresh();
    const setFalse = () => setLoading(false);
    setFalse();
  }, [router]);

  return <>{loading ? <div>Loading...</div> : children}</>;
}
