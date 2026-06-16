export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border bg-bg-secondary">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="font-heading text-xl font-bold">
            Nex<span className="text-accent">Vault</span>
          </span>
          <nav className="flex items-center gap-6 text-text-secondary">
            <a className="hover:text-text-primary" href="#markets">
              Markets
            </a>
            <a className="hover:text-text-primary" href="#trade">
              Trade
            </a>
            <button className="rounded-lg bg-accent px-4 py-2 font-medium text-bg">
              Sign in
            </button>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-heading text-5xl font-bold leading-tight">
          Trade crypto like a pro on{' '}
          <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
            NexVault
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
          Deep liquidity, real-time charts, and institutional-grade security.
          The foundation for a premium exchange experience.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <button className="rounded-lg bg-success px-6 py-3 font-semibold text-bg">
            Start trading
          </button>
          <button className="rounded-lg border border-border bg-card px-6 py-3 font-semibold">
            View markets
          </button>
        </div>
      </section>
    </main>
  );
}
