// apps/web/src/App.jsx — squelette minimal volontaire.
// Codex va l'étoffer au TP2 (Library + Editor + AssistantPanel) et au TP8 (Export modal).
// NE PAS écrire toute la logique ici à la main.

export default function App() {
  const apiBase = import.meta.env.VITE_API_BASE_URL;
  const demoMode = !apiBase;

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
          PitchLab · starter
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Bienvenue sur PitchLab
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Ce squelette est intentionnellement vide. Au TP2, Codex va construire la
          <strong> Library</strong>, l'<strong>Editor</strong> et le panneau <strong>Assistant IA</strong>.
        </p>
        <div className="rounded-lg border border-slate-200 bg-white p-4 text-left text-sm">
          <div className="font-bold text-slate-700 mb-1">État courant</div>
          <ul className="space-y-1 text-slate-600">
            <li>· API base URL : <code>{apiBase || '(non défini)'}</code></li>
            <li>· Mode : <strong>{demoMode ? 'démo (mock data)' : 'connecté API'}</strong></li>
          </ul>
        </div>
        <p className="text-xs text-slate-500">
          Sans <code>VITE_API_BASE_URL</code>, la UI fonctionne en mode démo (mock data en mémoire).
        </p>
      </div>
    </main>
  );
}
