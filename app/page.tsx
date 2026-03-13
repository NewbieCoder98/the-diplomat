"use client";

import { useState } from 'react';
import { Copy, Check, MessageSquare, FileText, Coffee, RefreshCcw } from 'lucide-react';

export default function Home() {
  const [text, setText] = useState('');
  const [translation, setTranslation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;

    setIsLoading(true);
    setError('');
    setTranslation('');

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Κάτι πήγε στραβά με τη μετάφραση.');
      }

      setTranslation(data.translation);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!translation) return;
    await navigator.clipboard.writeText(translation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Ο Διπλωμάτης 👔</h1>
          <p className="text-lg text-slate-600">
            Μεταμορφώστε πρόχειρα ή θυμωμένα μηνύματα σε επαγγελματικά εταιρικά email.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-6 sm:p-8 space-y-6">

            {/* Input Section */}
            <div className="space-y-3">
              <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                <MessageSquare className="w-4 h-4 text-blue-500" />
                <span>Το Πρόχειρο Μήνυμά σας</span>
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Γράψτε εδώ τι σκέφτεστε... (π.χ. 'Δεν αντέχω άλλο αυτή την κατάσταση...')"
                className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-slate-700 placeholder-slate-400"
              />
            </div>

            {/* Translate Button */}
            <button
              onClick={handleTranslate}
              disabled={isLoading || !text.trim()}
              className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <RefreshCcw className="w-5 h-5 animate-spin" />
                  <span>Γίνεται μετάφραση...</span>
                </>
              ) : (
                <span>Μετάφραση σε Εταιρικό</span>
              )}
            </button>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm">
                {error}
              </div>
            )}

            {/* Output Section */}
            {translation && (
              <div className="space-y-3 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                    <FileText className="w-4 h-4 text-emerald-500" />
                    <span>Επαγγελματικό Αποτέλεσμα</span>
                  </label>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center space-x-1 text-sm text-slate-500 hover:text-slate-700 transition-colors bg-slate-100 hover:bg-slate-200 py-1 px-3 rounded-lg"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Αντιγράφηκε!' : 'Αντιγραφή'}</span>
                  </button>
                </div>
                <div className="w-full p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-slate-800 whitespace-pre-wrap min-h-[10rem]">
                  {translation}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Monetization Button */}
        <div className="flex justify-center pt-4">
          <a
            href="https://www.buymeacoffee.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-amber-400 hover:bg-amber-500 text-amber-950 py-3 px-6 rounded-full font-bold transition-transform hover:scale-105 shadow-md"
          >
            <Coffee className="w-5 h-5" />
            <span>Σε έσωσα; Κέρασέ με έναν καφέ! ☕</span>
          </a>
        </div>

      </div>
    </main>
  );
}
