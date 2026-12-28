import { COMPANY } from '@/lib/data';

// The request form has no file upload. This tells an oven customer how to get
// a data plate photo to TCS without holding up the request itself.
export default function OvenPhotoNote({ className = '' }: { className?: string }) {
  const href = `mailto:${COMPANY.email}?subject=${encodeURIComponent('Oven data plate photo')}`;
  return (
    <div className={`rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300 leading-relaxed ${className}`}>
      <p className="font-semibold text-white">Have a photo of the data plate? <span className="font-normal text-slate-400">Optional</span></p>
      <p className="mt-1">Email it to <a href={href} className="text-amber-400 underline underline-offset-4 hover:text-amber-300">{COMPANY.email}</a> with your business name and ZIP code so we can match it to your request. You can send the request now and the photo later.</p>
    </div>
  );
}
