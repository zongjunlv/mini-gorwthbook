export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="mt-2 text-sm text-slate-600">
          Welcome to your Mini GrowthBook admin panel.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500">Feature Flags</h3>
          <p className="mt-3 text-3xl font-bold">0</p>
          <p className="mt-2 text-sm text-slate-600">
            Total flags configured in this project
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500">Experiments</h3>
          <p className="mt-3 text-3xl font-bold">0</p>
          <p className="mt-2 text-sm text-slate-600">
            Total A/B tests currently tracked
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500">Users</h3>
          <p className="mt-3 text-3xl font-bold">1</p>
          <p className="mt-2 text-sm text-slate-600">
            Current seeded users in the database
          </p>
        </div>
      </div>
    </div>
  );
}