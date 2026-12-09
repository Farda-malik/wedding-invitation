"use client";

import { useEffect, useRef } from "react";

/* lottie-web player.
   - `data` is the imported Lottie JSON (bundled, no network fetch).
   - Starts only when scrolled into view.
   - If the file has "intro" + "loop" markers, plays the intro once,
     then loops only the idle segment — so draw-in never repeats. */
export default function LottieArt({ data, className = "", style, speed = 1, active = true }) {
  const box = useRef(null);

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
        loop: !hasSegments,
        autoplay: false,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
      });
      anim.setSpeed(speed);

      const start = () => {
        if (!hasSegments) return anim.play();
        const { loop } = markers;
        anim.addEventListener("complete", () => {
          anim.loop = true;
          anim.playSegments([loop.tm, loop.tm + loop.dr], true);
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
  }, [data, speed, active]);

  return <div ref={box} className={className} style={style} aria-hidden="true" />;
}
