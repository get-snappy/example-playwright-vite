import { useState } from 'react';

type Tab = 'overview' | 'settings';

const METRICS = [
  { label: 'Active Builds', value: '128', delta: '+14.2%', tone: 'emerald' },
  { label: 'Snapshots Captured', value: '4,892', delta: '+8.7%', tone: 'indigo' },
  { label: 'Visual Diffs Resolved', value: '99.4%', delta: '+0.6%', tone: 'sky' },
] as const;

const RECENT_BUILDS = [
  { id: 'build-482', branch: 'feat/checkout-redesign', snapshots: 24, status: 'Approved' },
  { id: 'build-481', branch: 'fix/mobile-nav-wrap', snapshots: 18, status: 'Changes Requested' },
  { id: 'build-480', branch: 'main', snapshots: 42, status: 'Baseline' },
] as const;

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [projectName, setProjectName] = useState('Acme Web');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [channel, setChannel] = useState('github-pr');
  const [autoApproveMain, setAutoApproveMain] = useState(true);
  const [saved, setSaved] = useState(false);

  // Deliberately dynamic timestamp to demonstrate Playwright `mask` option.
  const renderedAt = new Date().toISOString();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-sm">
              GS
            </span>
            <div>
              <h1 className="text-base font-semibold tracking-tight">Get Snappy Console</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Playwright + Vite + Tailwind example
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-2" aria-label="Primary">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                activeTab === 'overview'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                activeTab === 'settings'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Settings
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {activeTab === 'overview' ? 'Visual Regression Overview' : 'Project Settings'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {activeTab === 'overview'
                ? 'Deterministic dashboard layout with responsive grid and masked live timestamp.'
                : 'Interactive form whose live values are preserved by @get-snappy/dom-serialize.'}
            </p>
          </div>
          <span
            data-testid="live-clock"
            className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            Synced {renderedAt}
          </span>
        </div>

        {activeTab === 'overview' ? (
          <div className="space-y-8">
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {metric.label}
                  </p>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-3xl font-bold">{metric.value}</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {metric.delta}
                    </span>
                  </div>
                </div>
              ))}
            </section>

            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                <h3 className="text-sm font-semibold">Recent Builds</h3>
              </div>
              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {RECENT_BUILDS.map((build) => (
                  <li
                    key={build.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 text-sm"
                  >
                    <div>
                      <p className="font-medium">{build.branch}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {build.id} · {build.snapshots} snapshots
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        build.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : build.status === 'Baseline'
                            ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {build.status}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
            }}
            className="max-w-xl space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <label htmlFor="project-name" className="block text-sm font-medium">
                Project Name
              </label>
              <input
                id="project-name"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label htmlFor="webhook-url" className="block text-sm font-medium">
                Notification Webhook
              </label>
              <input
                id="webhook-url"
                type="url"
                placeholder="https://hooks.example.com/snappy"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div>
              <label htmlFor="channel" className="block text-sm font-medium">
                Review Channel
              </label>
              <select
                id="channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="github-pr">GitHub Pull Requests</option>
                <option value="slack">Slack #visual-qa</option>
                <option value="email">Daily Digest Email</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={autoApproveMain}
                onChange={(e) => setAutoApproveMain(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <span>Auto-approve baseline snapshots on main</span>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500"
              >
                Save Settings
              </button>
              {saved && (
                <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  Settings saved
                </span>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
