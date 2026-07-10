import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error('Subscription failed');
      
      setStatus('success');
      setEmail('');
      
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="py-20 theme-bg-secondary border-t border-b theme-border relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4 theme-text">STAY UPDATED</h2>
          <p className="theme-text-muted mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest updates, digital growth tips, and special offers directly to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              disabled={status === 'loading' || status === 'success'}
              className="flex-1 px-6 py-4 rounded-lg bg-black/20 border theme-border theme-text focus:outline-none focus:border-brand transition-colors disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className="px-8 py-4 rounded-lg theme-bg-brand text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center min-w-[140px]"
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : status === 'success' ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <>
                  Subscribe <Send className="ml-2 w-4 h-4" />
                </>
              )}
            </button>
          </form>
          {status === 'error' && (
            <p className="text-red-400 text-sm mt-4">Something went wrong. Please try again later.</p>
          )}
          {status === 'success' && (
            <p className="theme-text-brand text-sm mt-4">Successfully subscribed!</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
