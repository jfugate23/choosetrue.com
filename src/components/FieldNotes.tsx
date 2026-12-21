import Image from 'next/image';
import { FIELD_NOTES } from '@/lib/field-notes';

// Plain job notes for an inner page. Renders nothing when the page has none.
export default function FieldNotes({ page }: { page?: string }) {
  const notes = page ? FIELD_NOTES[page] : undefined;
  if (!notes || notes.length === 0) return null;

  return (
    <section id="field-notes" className="border-t border-white/5 py-14 lg:py-20 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <h2 className="text-3xl lg:text-4xl font-bold leading-tight">From the field.</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {notes.map((note) => (
            <article key={note.title + (note.place || '')} className="py-8 grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-12">
              <div>
                <h3 className="text-xl font-semibold text-white">{note.title}</h3>
                {note.place && <p className="mt-1 text-sm text-slate-400">{note.place}</p>}
                <p className="mt-3 text-slate-300 leading-relaxed">{note.text}</p>
              </div>
              {note.photos.length > 0 && (
                <div className={`grid gap-3 ${note.photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1 max-w-md'} ${note.photos.length > 2 ? 'sm:grid-cols-3' : ''}`}>
                  {note.photos.map((photo) => (
                    <figure key={photo.src}>
                      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-navy-50">
                        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
                      </div>
                      <figcaption className="mt-2 text-sm text-slate-400 leading-snug">{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
