import React from "react";

const VIDEO_ID = "EMEnE_6W-Bs";

const EMBED_SRC = [
  `https://www.youtube-nocookie.com/embed/${VIDEO_ID}`,
  "autoplay=1",
  "mute=1",
  "controls=0",
  "loop=1",
  `playlist=${VIDEO_ID}`,
  "modestbranding=1",
  "rel=0",
  "playsinline=1",
  "fs=0",
  "disablekb=1",
  "iv_load_policy=3",
  "cc_load_policy=0",
  "showinfo=0",
].join("&").replace("&", "?");

/**
 * Hero film. Phone and laptop keep the full 16:9 frame.
 * Desktop widens the same frame to the edges of the screen so the
 * side bars shrink; only a thin strip of the top and bottom is clipped.
 */
const HeroFullscreenVideo = () => {
  return (
    <section
      aria-label="Brit Fintech Awards film"
      className="relative mt-[95px] aspect-video w-full overflow-hidden bg-black [container-type:size] md:aspect-auto md:h-[calc(100dvh-var(--ri27-bar-h,0px)-95px)]"
    >
      <div className="absolute left-1/2 top-1/2 z-0 h-[min(100cqh,calc(100cqw*9/16))] w-[min(100cqw,calc(100cqh*16/9))] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-black min-[1800px]:h-[56.25cqw] min-[1800px]:w-full">
        <iframe
          className="pointer-events-none absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 border-0"
          src={EMBED_SRC}
          title="Brit Fintech Awards highlight"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
      </div>

      <div className="absolute inset-0 z-10 touch-none" aria-hidden="true" />
    </section>
  );
};

export default HeroFullscreenVideo;
