'use client';
import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="text-center py-12 text-sm tracking-wide text-gray-600">
        Thank you! I'll be in touch soon.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-lg">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-xs tracking-widest uppercase text-gray-500">Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your Name..."
          className="border-b border-gray-300 focus:border-[#1a1a1a] outline-none py-2 text-sm bg-transparent transition-colors placeholder:text-gray-300"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs tracking-widest uppercase text-gray-500">Email Address *</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="Your Email Address..."
          className="border-b border-gray-300 focus:border-[#1a1a1a] outline-none py-2 text-sm bg-transparent transition-colors placeholder:text-gray-300"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs tracking-widest uppercase text-gray-500">Message *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Your Message..."
          className="border-b border-gray-300 focus:border-[#1a1a1a] outline-none py-2 text-sm bg-transparent transition-colors resize-none placeholder:text-gray-300"
        />
      </div>
      {status === 'error' && (
        <p className="text-red-500 text-xs">Something went wrong. Please try again.</p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start text-xs tracking-widest uppercase border border-[#1a1a1a] px-6 py-2.5 hover:bg-[#1a1a1a] hover:text-white transition-colors disabled:opacity-40"
      >
        {status === 'sending' ? 'Sending...' : 'Submit'}
      </button>
    </form>
  );
}
