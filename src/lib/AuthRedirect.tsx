'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUserInfo, isLoggedIn } from '@/utils/auth.service';
import { userRole } from '@/types/userRole'

export default function AuthRedirect({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const user = getUserInfo()
  const role = (user as { role?: userRole })?.role?.toLowerCase() ?? ''
  useEffect(() => {
    if (isLoggedIn()) {
      router.replace(`/dashboard/${role}`); // redirect if logged in
    }
  }, [ router, role]);

  return <>{children}</>;
}
