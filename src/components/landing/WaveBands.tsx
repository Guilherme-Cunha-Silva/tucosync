/** Faixas de cor desfocadas, inspiradas nas trilhas de vídeo e áudio do aplicativo. */
export function WaveBands() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="band absolute top-[12%] -left-[10%] h-24 w-[65%] rounded-full bg-track-video/25 blur-3xl" />
      <div className="band absolute top-[30%] right-[-15%] h-28 w-[70%] rounded-full bg-primary/30 blur-3xl [animation-delay:-6s]" />
      <div className="band absolute top-[52%] -left-[20%] h-24 w-[60%] rounded-full bg-track-audio/15 blur-3xl [animation-delay:-11s]" />
      <div className="band absolute top-[70%] right-[-5%] h-28 w-[55%] rounded-full bg-track-video/20 blur-3xl [animation-delay:-3s]" />
    </div>
  );
}
