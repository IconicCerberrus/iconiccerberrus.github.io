import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { doors } from "../content/site";
import type { initDoors } from "./doorScene";

export function Doors() {
  const grid = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof initDoors> | null>(null);
  const [ready, setReady] = useState(false);
  const busy = useRef(false);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    let disposed = false;
    const nodes = Array.from(grid.current!.querySelectorAll("canvas"));
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        import("./doorScene")
          .then(({ initDoors }) => {
            if (disposed) return;
            engine.current = initDoors(nodes);
            setReady(true);
            requestAnimationFrame(returnToDoor);
          })
          .catch(() => {
            /* The CSS doors remain interactive without WebGL. */
          });
      },
      { rootMargin: "500px" },
    );
    observer.observe(grid.current!);
    const returnToDoor = () => {
      let file = "";
      try {
        file = sessionStorage.getItem("lastDoor") || "";
        sessionStorage.removeItem("lastDoor");
      } catch {}
      const i = doors.findIndex((d) => d.file === file);
      if (i < 0 || reduced() || !engine.current) return;
      const link = nodes[i].closest("a")!;
      const rect = link.getBoundingClientRect();
      if (
        location.hash === "#doors" &&
        (rect.bottom > innerHeight || rect.top < 70)
      )
        link.scrollIntoView({ block: "center", behavior: "instant" });
      else if (rect.top > innerHeight || rect.bottom < 0) return;
      animateDoor(link, i, true);
    };
    const reset = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      busy.current = false;
      grid.current?.querySelectorAll(".entering").forEach((el) => {
        el.classList.remove("entering");
        el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      });
      returnToDoor();
    };
    window.addEventListener("pageshow", reset);
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("pageshow", reset);
      engine.current?.dispose();
    };
  }, []);
  function hover(i: number, active: boolean) {
    if (!busy.current && !reduced())
      engine.current?.move(i, active ? 0.205 : 0);
  }
  function enter(e: MouseEvent<HTMLAnchorElement>, i: number) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced() || !ready)
      return;
    e.preventDefault();
    if (busy.current) return;
    animateDoor(e.currentTarget, i, false);
  }
  function animateDoor(link: HTMLAnchorElement, i: number, reverse: boolean) {
    busy.current = true;
    const el = link.querySelector("canvas")!;
    const rect = el.getBoundingClientRect();
    const x = innerWidth / 2 - rect.left - rect.width / 2;
    const y = innerHeight / 2 - rect.top - rect.height / 2;
    const scale =
      Math.max(innerWidth / rect.width, innerHeight / rect.height) * 1.6;
    // Keep the zoom inside the viewport so it cannot expand the mobile layout.
    el.style.setProperty("--door-x", rect.left + "px");
    el.style.setProperty("--door-y", rect.top + "px");
    el.style.setProperty("--door-width", rect.width + "px");
    link.classList.add("entering");
    if (reverse) {
      link.classList.add("returning");
      engine.current?.jump(i, 1);
    }
    engine.current?.move(i, reverse ? 0 : 1, reverse ? 760 : 845);
    const animation = el.animate(
      [
        { transform: "none" },
        {
          transform: "translate(" + x + "px," + y + "px) scale(" + scale + ")",
        },
      ],
      {
        direction: reverse ? "reverse" : "normal",
        duration: reverse ? 760 : 880,
        delay: reverse ? 0 : 125,
        easing: "cubic-bezier(.68,0,.27,1)",
        fill: "forwards",
      },
    );
    animation.onfinish = () => {
      if (reverse) {
        animation.cancel();
        busy.current = false;
        link.classList.remove("entering", "returning");
      } else {
        try {
          sessionStorage.setItem("lastDoor", doors[i].file);
        } catch {}
        location.assign(link.href);
      }
    };
  }
  return (
    <section id="doors" className="door-section section">
      <div className="wrap">
        <div className="eyebrow">Explore the portfolio</div>
        <h2>
          Behind each <em>door.</em>
        </h2>
        <div ref={grid} className={"door-grid " + (ready ? "ready" : "")}>
          {doors.map(({ file, name, color, description }, i) => (
            <a
              key={file}
              href={file}
              style={{ "--tone": color } as React.CSSProperties}
              onMouseEnter={() => hover(i, true)}
              onMouseLeave={() => hover(i, false)}
              onFocus={() => hover(i, true)}
              onBlur={() => hover(i, false)}
              onClick={(e) => enter(e, i)}
            >
              <div className="portal">
                <div className="fallback" aria-hidden="true">
                  0{i + 1}
                </div>
                <div className="door-viewport">
                  <canvas aria-hidden="true" width="480" height="600" />
                </div>
              </div>
              <h3>
                {name}
                <ArrowUpRight size={19} />
              </h3>
              <p>{description}</p>
              <span className="door-status" role="status">
                Opening {name}…
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
