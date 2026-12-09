import Link from 'next/link';

const steps = [
  ['Application', 'The bank opens a facility request.'],
  ['Consent', 'The SME reviews and approves data access.'],
  ['Financial data', 'Mock AA supplies synthetic records.'],
  ['Assessment', 'The bank reviews a deterministic result.'],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#edf2f7] text-[#17283d]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3158d5]">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17283d] text-sm font-bold tracking-tight text-white">CF</span>
          <span className="text-lg font-semibold tracking-tight">CredFlow</span>
        </Link>
        <span className="rounded-full border border-[#c9d5e2] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#53677e]">
          Portfolio demo · synthetic data
        </span>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-8 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-24 lg:pt-14">
        <section className="max-w-2xl">
          <p className="mb-5 flex items-center gap-2 text-sm font-medium text-[#2c776a]">
            <span className="h-px w-8 bg-[#2c776a]" />
            Consent-led SME underwriting
          </p>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Better credit starts with permission.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#53677e] sm:text-lg sm:leading-8">
            Follow a loan request from the bank desk to SME consent, then see how synthetic financial records become an explainable assessment.
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <Link
              href="/bank"
              className="group flex min-h-16 items-center justify-between rounded-xl bg-[#17283d] px-5 py-4 text-white transition-colors hover:bg-[#223b59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3158d5]"
            >
              <span>
                <span className="block text-sm font-semibold">Open bank workspace</span>
                <span className="mt-1 block text-xs text-[#c4d1df]">Create and review applications</span>
              </span>
              <span aria-hidden="true" className="text-xl text-[#8bd0bd] transition-transform group-hover:translate-x-1">↗</span>
            </Link>
            <Link
              href="/sme/dashboard"
              className="flex min-h-16 items-center justify-between rounded-xl border border-[#c9d5e2] bg-white px-5 py-4 text-[#17283d] transition-colors hover:border-[#8ea2b8] hover:bg-[#f9fbfd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3158d5]"
            >
              <span>
                <span className="block text-sm font-semibold">Open SME portal</span>
                <span className="mt-1 block text-xs text-[#65788d]">Review a consent request</span>
              </span>
              <span aria-hidden="true" className="text-xl text-[#2c776a]">↗</span>
            </Link>
          </div>
          <p className="mt-4 text-xs leading-5 text-[#65788d]">
            Demo only. The profiles and financial records are fictional; results are not lending decisions.
          </p>
        </section>

        <aside aria-label="How the demo works" className="relative rounded-[1.75rem] bg-[#17283d] p-6 text-white shadow-[0_24px_70px_rgba(23,40,61,0.18)] sm:p-9">
          <div aria-hidden="true" className="absolute right-0 top-0 h-48 w-48 rounded-bl-full bg-[#24425f] opacity-70" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
              <div>
                <p className="text-xs font-medium text-[#8bd0bd]">ONE SHARED WORKFLOW</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">From request to review</h2>
              </div>
              <span className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-[#d5e0eb]">Mock AA</span>
            </div>

            <ol className="mt-6 space-y-5">
              {steps.map(([title, detail], index) => (
                <li key={title} className="flex gap-4">
                  <span className="relative flex w-8 shrink-0 justify-center">
                    {index < steps.length - 1 && <span aria-hidden="true" className="absolute top-8 h-8 w-px bg-white/20" />}
                    <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${index === 1 ? 'bg-[#8bd0bd] text-[#17283d]' : 'border border-white/20 bg-[#20364e] text-[#d5e0eb]'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-5 text-[#b9c8d8]">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-5">
              <div className="pr-3">
                <p className="text-xl font-semibold">3</p>
                <p className="mt-1 text-[11px] leading-4 text-[#b9c8d8]">synthetic profiles</p>
              </div>
              <div className="px-3">
                <p className="text-xl font-semibold">12 mo</p>
                <p className="mt-1 text-[11px] leading-4 text-[#b9c8d8]">sample history</p>
              </div>
              <div className="pl-3">
                <p className="text-xl font-semibold">0–100</p>
                <p className="mt-1 text-[11px] leading-4 text-[#b9c8d8]">rule-based score</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <footer className="border-t border-[#d7e0e9]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-[#65788d] sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <span>CredFlow · SME trade finance prototype</span>
          <span>Consent state is shared through the demo backend.</span>
        </div>
      </footer>
    </main>
  );
}
