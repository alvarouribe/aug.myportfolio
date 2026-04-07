import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Alvaro Uribe – Contact',
};

export default function ContactPage() {
  return (
    <div className="pt-14 px-8 py-16 max-w-2xl mx-auto">
      <h1 className="text-lg font-medium tracking-wide mb-12">Contact</h1>
      <ContactForm />
    </div>
  );
}
