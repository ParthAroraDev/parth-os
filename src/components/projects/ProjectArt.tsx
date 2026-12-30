const art = {
  avani: (
    <>
      <circle cx="154" cy="58" r="27" stroke="#ffe2a8" />
      <path stroke="#ffe2a8" d="M154 19V9m38 49h10m-20-27 8-8m-7 62 8 8m-65-62-8-8" />
      <path fill="#12294a" d="M78 112a23 23 0 0 1-2-46 37 37 0 0 1 72 4 21 21 0 1 1 4 42Z" />
      <path d="m88 125-5 8m30-8-5 8m30-8-5 8" />
    </>
  ),
  snake: (
    <>
      <path d="M43 114h35V47h50v47h42V65" strokeWidth="15" strokeDasharray="1 16" />
      <circle cx="170" cy="57" r="10" fill="currentColor"/>
      <path stroke="#132542" d="M166 54h1m6 0h1"/>
      <circle cx="194" cy="29" r="5" fill="#ff9da6" stroke="#ff9da6" />
    </>
  ),
  pong: (
    <>
      <path d="M120 18v116" strokeDasharray="3 9" opacity=".4" />
      <path d="M40 35v41m160 0v41" strokeWidth="9" />
      <path d="m48 57 42-29 60 47" strokeDasharray="2 8" opacity=".55" />
      <circle cx="158" cy="81" r="7" fill="white" />
    </>
  ),
  recipescaler: (
    <>
      <path d="M60 70h120a60 56 0 0 1-120 0ZM91 126h58m-46-56L144 24q13-12 22 0t-5 20l-38 26M72 46h18M81 37v18M168 51h18" />
      <path d="M82 85q5 12 18 17" />
    </>
  ),
  swiggy: (
    <>
      <rect x="42" y="25" width="156" height="100" rx="10" />
      <path d="M42 49h156M56 37h1m9 0h1m9 0h1M59 75h122M59 95h30m-30 12h20m26-12h30m-30 12h20m26-12h30m-30 12h20"/>
    </>
  ),
};

export default function ProjectArt({ project }: { project: keyof typeof art }) {
  return (
    <div className="project-art" data-art={project} aria-hidden="true">
      <svg viewBox="0 0 240 150" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
        {art[project]}
      </svg>
    </div>
  );
}
