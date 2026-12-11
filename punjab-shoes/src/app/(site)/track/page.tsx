import type { Metadata } from 'next';
import TrackForm from './TrackForm';
export const metadata: Metadata = { title: 'Track your order', robots: { index: false } };
export default function Track() {
  return <div className="container-x max-w-xl py-12"><h1 className="mb-8 text-5xl">Track your order</h1><TrackForm /></div>;
}
