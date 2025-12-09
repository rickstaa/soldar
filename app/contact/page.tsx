"use client";

import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#05070f] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-5 py-16 sm:px-8 lg:px-10">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">Contact</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">Talk to our team</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Tell us a bit about your use case and we&apos;ll follow up with next steps. Prefer email?
            Reach us at <a className="text-sky-300 underline decoration-sky-500/60" href="mailto:hello@soldar.io">hello@soldar.io</a>.
          </p>
        </header>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_60px_-48px_rgba(0,0,0,0.8)] sm:p-8">
          <form className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Name</label>
              <input
                type="text"
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                placeholder="Your name"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Work Email</label>
              <input
                type="email"
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                placeholder="you@company.com"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Use case</label>
              <textarea
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
                rows={4}
                placeholder="Share what you want to build with real-time media."
              />
            </div>
            <div className="sm:col-span-2 flex items-center justify-between">
              <p className="text-xs text-slate-400">
                We&apos;ll get back within 1 business day. View our{" "}
                <Link href="/privacy" className="text-sky-300 underline decoration-sky-500/60">
                  privacy policy
                </Link>
                .
              </p>
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
