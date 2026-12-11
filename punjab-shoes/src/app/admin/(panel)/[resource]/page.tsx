import { notFound } from 'next/navigation';
import ResourceManager from '@/components/admin/ResourceManager';
import { configs } from '@/components/admin/config';

export default function ResourcePage({ params }: { params: { resource: string } }) {
  const c = configs[params.resource];
  if (!c) notFound();
  return <ResourceManager resource={params.resource} {...c} />;
}
