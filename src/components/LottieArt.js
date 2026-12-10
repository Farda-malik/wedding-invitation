"use client";

import { useEffect, useRef } from "react";

/* lottie-web player.
   - `data` is the imported Lottie JSON (bundled, no network fetch).
   - Starts only when scrolled into view (and when `active` is true).
   - If the file has "intro" + "loop" markers, plays the intro once,
     then loops only the idle segment — so draw-in never repeats.
   - `loop={false}` plays once and holds the last frame; `onComplete` fires at the end. */
export default function LottieArt({ data, className = "", style, speed = 1, active = true, loop = true, onComplete }) {
  const box = useRef(null);
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    let anim;
    let io;
    let cancelled = false;
    if (!active) return;

    (async () => {
      const lottie = (await import("lottie-web")).default;
      if (cancelled || !box.current) return;

      const markers = Object.fromEntries((data.markers || []).map((m) => [m.cm, m]));
      const hasSegments = markers.intro && markers.loop;

      anim = lottie.loadAnimation({
        container: box.current,
        renderer: "svg",
        loop: hasSegments ? false : loop,
        autoplay: false,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
      });
      anim.setSpeed(speed);

      const start = () => {
        if (!hasSegments) {
          if (!loop) anim.addEventListener("complete", () => done.current?.());
          return anim.play();
        }
        const { loop: seg } = markers;
        anim.addEventListener("complete", () => {
          anim.loop = true;
          anim.playSegments([seg.tm, seg.tm + seg.dr], true);
        });
        anim.playSegments([0, markers.intro.dr], true);
      };

      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            start();
            io.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      io.observe(box.current);
    })();

    return () => {
      cancelled = true;
      io?.disconnect();
      anim?.destroy();
    };
  }, [data, speed, active, loop]);

  return <div ref={box} className={className} style={style} aria-hidden="true" />;
}
