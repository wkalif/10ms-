import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, PartyPopper, Check } from 'lucide-react';
import { COURSES } from '@/data';

interface Props {
  courseId: number | null;
  onClose: () => void;
}

export default function EnrollModal({ courseId, onClose }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const course = COURSES.find((c) => c.id === courseId) ?? null;
  const open = courseId !== null;

  useEffect(() => {
    if (!open) return;
    setDone(false);
    setErrors({});
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || !course) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) errs.phone = 'Enter a valid 11-digit BD number (01XXXXXXXXX).';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/60 p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enroll-title"
        className="card-flat w-full max-w-md p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="enroll-title" className="font-display text-2xl">{done ? 'You\u2019re in!' : 'Enroll in this course'}</h2>
            {!done && <p className="mt-1 text-sm font-bold text-muted-foreground">{course.title} · ৳{course.price.toLocaleString()}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-primary/10 hover:text-primary">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
              {done && <Check className="h-8 w-8" aria-hidden="true" />}
            </span>
            <p className="mt-4 font-semibold text-foreground/90">
              Thanks, <strong>{name.trim()}</strong>! We&rsquo;ve reserved your seat in <strong>{course.title}</strong>.
              A confirmation SMS is on its way to {phone.trim()}.
            </p>
            <button type="button" onClick={onClose} className="btn-primary mt-6">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="enroll-name" className="mb-1.5 block text-sm font-extrabold">Full name</label>
              <input
                id="enroll-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rafi Ahmed"
                aria-invalid={!!errors.name}
                className="h-12 w-full rounded-2xl border border-input bg-white px-4 font-semibold text-foreground placeholder:font-semibold placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-sm font-bold text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="enroll-phone" className="mb-1.5 block text-sm font-extrabold">Mobile number</label>
              <input
                id="enroll-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="01XXXXXXXXX"
                inputMode="numeric"
                maxLength={11}
                aria-invalid={!!errors.phone}
                className="h-12 w-full rounded-2xl border border-input bg-white px-4 font-semibold text-foreground placeholder:font-semibold placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-sm font-bold text-destructive">{errors.phone}</p>}
            </div>
            <button type="submit" className="btn-primary w-full">
              <PartyPopper className="h-5 w-5" aria-hidden="true" /> Reserve my seat
            </button>
            <p className="text-center text-xs font-bold text-muted-foreground">Free cancellation within 7 days · No questions asked</p>
          </form>
        )}
      </div>
    </div>
  );
}
