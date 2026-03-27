'use client';
import ServicePage from '@/components/ServicePage';
import { services } from '@/lib/services';

export default function Page() {
  return <ServicePage data={services.implementation} />;
}
