export default function AdminHome() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-border bg-sidebar p-4">
        <div className="font-heading text-lg font-bold">
          Nex<span className="text-accent">Vault</span> Admin
        </div>
        <nav className="mt-6 flex flex-col gap-1 text-sm">
          {['Dashboard', 'Users', 'KYC', 'Markets', 'Transactions', 'Settings'].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="rounded-md px-3 py-2 text-text-primary/80 hover:bg-card hover:text-text-primary"
              >
                {item}
              </a>
            ),
          )}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-text-primary/60">
          NexVault administrative control panel.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Users', value: '—' },
            { label: 'Pending KYC', value: '—' },
            { label: '24h Volume', value: '—' },
            { label: 'Open Orders', value: '—' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="text-sm text-text-primary/60">{stat.label}</div>
              <div className="mt-2 text-2xl font-semibold">{stat.value}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
