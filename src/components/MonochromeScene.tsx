type MonochromeSceneProps = {
  title: string;
  subtitle: string;
};

export default function MonochromeScene({
  title,
  subtitle,
}: MonochromeSceneProps) {
  return (
    <div className="relative isolate mx-auto w-full max-w-[30rem] perspective-[1400px]">
      <div className="float-3d relative aspect-[4/5] rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_36%),linear-gradient(160deg,_rgba(255,255,255,0.12),_rgba(0,0,0,0.95)_55%)] p-5 shadow-[0_30px_120px_rgba(0,0,0,0.7)] [transform-style:preserve-3d]">
        <div className="absolute inset-4 rounded-[1.5rem] border border-white/10 bg-black/45 [transform:translateZ(42px)]" />
        <div className="absolute left-6 top-6 right-6 h-1 rounded-full bg-white/75 [transform:translateZ(120px)]" />
        <div className="absolute bottom-8 left-8 h-24 w-24 rounded-full border border-white/35 bg-white/10 blur-[1px] [transform:translateZ(150px)]" />
        <div className="absolute right-8 top-1/3 h-32 w-32 rounded-full border border-white/20 bg-white/5 blur-[1px] [transform:translateZ(180px)]" />
        <div className="absolute inset-x-8 bottom-8 rounded-[1.25rem] border border-white/10 bg-black/60 px-5 py-4 [transform:translateZ(110px)]">
          <div className="text-[0.68rem] uppercase tracking-[0.4em] text-slate-300">
            3D frame
          </div>
          <div className="mt-2 text-2xl font-semibold text-white">{title}</div>
          <p className="mt-2 max-w-sm text-sm text-slate-400">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}