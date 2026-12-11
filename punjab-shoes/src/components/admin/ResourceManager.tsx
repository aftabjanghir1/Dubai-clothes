'use client';
import { useCallback, useEffect, useState } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import type { Field, Config } from './config';

type Row = Record<string, any>;
const get = (o: any, path: string) => path.split('.').reduce((a, k) => a?.[k], o);
const show = (v: any) => (Array.isArray(v) ? v.map((x) => (x && typeof x === 'object' ? `${x.size}:${x.stock}` : x)).join(', ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : v ?? '');

// Convert a stored document into editable form values, and back.
function toForm(fields: Field[], row: Row) {
  const f: Row = {};
  for (const x of fields) {
    const v = row[x.name];
    f[x.name] =
      x.type === 'sizes' ? (v || []).map((s: any) => `${s.size}:${s.stock}`).join(', ') :
      x.type === 'list' ? (v || []).join(', ') :
      x.type === 'specs' ? (v || []).map((s: any) => `${s.key}: ${s.value}`).join('\n') :
      x.type === 'category' ? v?._id || v || '' :
      x.type === 'date' ? (v ? String(v).slice(0, 10) : '') :
      x.type === 'checkbox' ? (v ?? (x.name === 'active')) : v ?? (x.type === 'images' ? [] : '');
  }
  return f;
}
function fromForm(fields: Field[], f: Row) {
  const out: Row = {};
  for (const x of fields) {
    const v = f[x.name];
    out[x.name] =
      x.type === 'sizes' ? String(v).split(',').map((s) => s.trim()).filter(Boolean).map((s) => { const [size, stock] = s.split(':'); return { size: size.trim(), stock: Number(stock) || 0 }; }) :
      x.type === 'list' ? String(v).split(',').map((s) => s.trim()).filter(Boolean) :
      x.type === 'specs' ? String(v).split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf(':'); return i < 0 ? { key: l, value: '' } : { key: l.slice(0, i).trim(), value: l.slice(i + 1).trim() }; }) :
      x.type === 'number' ? Number(v) :
      x.type === 'date' ? (v || null) : v;
  }
  return out;
}

export default function ResourceManager({ resource, title, fields, columns, canCreate, canDelete }: Config & { resource: string }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [cats, setCats] = useState<Row[]>([]);
  const [edit, setEdit] = useState<{ id?: string; row?: Row; form: Row } | null>(null);
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch(`/api/admin/${resource}`);
    if (r.ok) setRows(await r.json());
    if (fields.some((f) => f.type === 'category')) { const c = await fetch('/api/admin/categories'); if (c.ok) setCats(await c.json()); }
  }, [resource, fields]);
  useEffect(() => { load(); }, [load]);

  async function save() {
    if (!edit) return;
    setBusy(true); setErr('');
    const r = await fetch(`/api/admin/${resource}${edit.id ? `/${edit.id}` : ''}`, { method: edit.id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fromForm(fields, edit.form)) });
    setBusy(false);
    if (!r.ok) return setErr((await r.json()).error || 'Could not save.');
    setEdit(null); load();
  }
  async function del(id: string) {
    if (!confirm('Delete this item? This cannot be undone.')) return;
    await fetch(`/api/admin/${resource}/${id}`, { method: 'DELETE' }); load();
  }
  async function upload(name: string, files: FileList | null, multiple: boolean) {
    if (!files || !edit) return;
    setErr('');
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData(); fd.append('file', file);
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const d = await r.json();
      if (!r.ok) return setErr(d.error);
      urls.push(d.url);
    }
    setEdit((e) => e && { ...e, form: { ...e.form, [name]: multiple ? [...e.form[name], ...urls] : urls[0] } });
  }
  const setF = (name: string, v: any) => setEdit((e) => e && { ...e, form: { ...e.form, [name]: v } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between"><h1 className="text-4xl">{title}</h1>
        {canCreate && <button className="btn-dark" onClick={() => setEdit({ form: toForm(fields, {}) })}><Plus size={16} /> Add new</button>}</div>
      <div className="overflow-x-auto border border-charcoal/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-beige/60"><tr>{columns.map((c) => <th key={c.key} className="p-3 font-medium">{c.label}</th>)}<th className="p-3" /></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={columns.length + 1} className="p-6 text-charcoal/60">Nothing here yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r._id} className="border-t border-charcoal/10">
                {columns.map((c) => <td key={c.key} className="max-w-xs truncate p-3">{show(get(r, c.key))}</td>)}
                <td className="whitespace-nowrap p-3 text-right">
                  <button className="mr-3 underline underline-offset-4" onClick={() => setEdit({ id: r._id, row: r, form: toForm(fields, r) })}>{resource === 'orders' ? 'View / update' : 'Edit'}</button>
                  {canDelete && <button aria-label="Delete" onClick={() => del(r._id)} className="align-middle text-red-700"><Trash2 size={15} /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/60 p-4" role="dialog" aria-modal="true">
          <div className="max-h-[92vh] w-full max-w-2xl space-y-4 overflow-y-auto bg-ivory p-6">
            <div className="flex items-center justify-between"><h2 className="text-3xl">{edit.id ? 'Edit' : 'Add'} {title.toLowerCase()}</h2><button aria-label="Close" onClick={() => setEdit(null)}><X /></button></div>
            {resource === 'orders' && edit.row && (
              <div className="space-y-1 bg-beige/50 p-4 text-sm">
                <p><strong>{edit.row.customer.name}</strong> · {edit.row.customer.phone}</p><p>{edit.row.customer.address}, {edit.row.customer.city}</p>
                {edit.row.items.map((i: any, n: number) => <p key={n}>{i.name} · size {i.size}{i.color ? ` · ${i.color}` : ''} × {i.qty} · Rs. {i.price * i.qty}</p>)}
                <p>Subtotal {edit.row.subtotal} · Discount {edit.row.discount} · Delivery {edit.row.shipping} · <strong>Total Rs. {edit.row.total}</strong> (COD)</p>
                {edit.row.customer.phone && <a className="underline" target="_blank" rel="noopener" href={`https://wa.me/${edit.row.customer.phone.replace(/\D/g, '').replace(/^0/, '92')}`}>Message customer on WhatsApp</a>}
              </div>
            )}
            {resource === 'inquiries' && edit.row && <p className="bg-beige/50 p-4 text-sm">{edit.row.name} · {edit.row.phone} · {edit.row.businessName} · {edit.row.city}<br />{edit.row.message}</p>}
            {fields.map((f) => (
              <label key={f.name} className="block text-sm">
                {f.type !== 'checkbox' && <span className="mb-1 block font-medium">{f.label}</span>}
                {f.type === 'textarea' && <textarea rows={4} className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)} />}
                {['text', 'number', 'date'].includes(f.type) && <input type={f.type} step="any" className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)} />}
                {(f.type === 'sizes' || f.type === 'list') && <input className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)} />}
                {f.type === 'specs' && <textarea rows={4} className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)} />}
                {f.type === 'select' && <select className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>}
                {f.type === 'category' && <select className="input" value={edit.form[f.name]} onChange={(e) => setF(f.name, e.target.value)}><option value="">Select category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>}
                {f.type === 'checkbox' && <span className="flex items-center gap-2"><input type="checkbox" checked={!!edit.form[f.name]} onChange={(e) => setF(f.name, e.target.checked)} /> {f.label}</span>}
                {(f.type === 'images' || f.type === 'image') && (
                  <div>
                    <div className="mb-2 flex flex-wrap gap-2">
                      {(f.type === 'images' ? edit.form[f.name] : edit.form[f.name] ? [edit.form[f.name]] : []).map((u: string) => (
                        <span key={u} className="relative"><img src={u} alt="" className="h-20 w-20 object-cover" />
                          <button type="button" aria-label="Remove photo" className="absolute -right-1 -top-1 bg-charcoal p-0.5 text-ivory" onClick={() => setF(f.name, f.type === 'images' ? edit.form[f.name].filter((x: string) => x !== u) : '')}><X size={12} /></button></span>
                      ))}
                    </div>
                    <span className="btn-line cursor-pointer !py-2"><Upload size={14} /> Upload {f.type === 'images' ? 'photos' : 'image'}
                      <input type="file" accept="image/*" multiple={f.type === 'images'} className="sr-only" onChange={(e) => upload(f.name, e.target.files, f.type === 'images')} /></span>
                  </div>
                )}
                {f.help && <span className="mt-1 block text-charcoal/60">{f.help}</span>}
              </label>
            ))}
            {err && <p role="alert" className="text-sm text-red-700">{err}</p>}
            <div className="flex gap-3"><button className="btn-dark" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save changes'}</button><button className="btn-line" onClick={() => setEdit(null)}>Cancel</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
