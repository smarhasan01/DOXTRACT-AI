import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-navy">Contact Us</h1>
        <p className="text-sm text-muted mt-1">Have questions about Doxtract AI? Send us a message.</p>
      </div>
      {submitted ? (
        <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm">
          Thank you for your message. Our team will review it shortly.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="card-hover bg-surface border border-line rounded-xl p-6 space-y-4"
        >
          <input type="text" required placeholder="Your Name" className="w-full px-3 py-2 border border-line rounded-lg text-sm" />
          <input type="email" required placeholder="Your Email" className="w-full px-3 py-2 border border-line rounded-lg text-sm" />
          <textarea required rows={4} placeholder="Message..." className="w-full px-3 py-2 border border-line rounded-lg text-sm" />
          <button type="submit" className="px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-medium">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
