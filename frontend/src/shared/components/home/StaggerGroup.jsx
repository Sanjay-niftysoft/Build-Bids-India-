import { useEffect, useRef, useState, createContext, useContext } from "react";

const StaggerContext = createContext(null);

/**
 * StaggerGroup — wrap a set of <Reveal index={i}> children with this.
 *
 * Instead of each child watching its own scroll position (which makes
 * same-height items in a row/grid all cross the viewport threshold at
 * nearly the same instant), the GROUP itself is watched once. As soon as
 * the group enters the viewport, every child reveals in sequence:
 * child 0 at `baseDelay`, child 1 at `baseDelay + step`, child 2 at
 * `baseDelay + step * 2`, and so on — giving the "scroll down, then
 * items appear one by one" effect.
 *
 * Usage:
 *   <StaggerGroup step={100} className="grid grid-cols-4 gap-6">
 *     {items.map((item, i) => (
 *       <Reveal key={item.id} index={i} direction="up">
 *         ...card...
 *       </Reveal>
 *     ))}
 *   </StaggerGroup>
 */
export function StaggerGroup({
  as: Tag = "div",
  className = "",
  style = {},
  step = 100,        // ms between each child's reveal
  baseDelay = 0,      // ms before the FIRST child starts
  threshold = 0.15,    // how much of the group must be visible to trigger
  children,
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={className} style={style}>
      <StaggerContext.Provider value={{ inView, step, baseDelay }}>
        {children}
      </StaggerContext.Provider>
    </Tag>
  );
}

/**
 * useStagger — read by Reveal when it receives an `index` prop.
 * Returns a safe fallback (always visible, zero delay) if called
 * outside a StaggerGroup, so Reveal never breaks if index is passed
 * by mistake without a wrapping group.
 */
export function useStagger(index = 0) {
  const ctx = useContext(StaggerContext);
  if (!ctx) return { inView: true, delay: 0 };
  return { inView: ctx.inView, delay: ctx.baseDelay + index * ctx.step };
}
