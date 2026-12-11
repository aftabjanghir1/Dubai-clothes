'use client';
export default function LogoutButton() {
  return <button className="py-1.5 text-left text-beige/60 hover:text-bronze" onClick={async () => { await fetch('/api/admin/logout', { method: 'POST' }); location.href = '/admin/login'; }}>Sign out</button>;
}
