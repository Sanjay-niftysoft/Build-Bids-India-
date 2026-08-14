// // Reveal.jsx
// import { useEffect, useRef, useState } from "react";

// export default function Reveal({
//   as: Tag = "div",
//   direction = "up",   // "up" | "down" | "left" | "right" | "zoom" | "none"
//   delay = 0,           // ms
//   duration = 700,       // ms
//   distance = 28,        // px offset for slide directions
//   threshold = 0.12,     // how much of the element must be visible to trigger
//   once = true,          // reveal once, or toggle every time it enters/leaves
//   className = "",
//   style = {},
//   children,
//   ...rest
// }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const node = ref.current;
//     if (!node) return;

//     // Don't animate for users who've asked for reduced motion.
//     if (
//       typeof window !== "undefined" &&
//       window.matchMedia &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     ) {
//       setVisible(true);
//       return;
//     }

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisible(true);
//             if (once) observer.unobserve(node);
//           } else if (!once) {
//             setVisible(false);
//           }
//         });
//       },
//       {
//         threshold,
//         // Trigger a little before the element is fully in view, and don't
//         // require it to clear the very bottom of the viewport first —
//         // this is the #1 reason "below the fold" sections never fire.
//         rootMargin: "0px 0px -10% 0px",
//       }
//     );

//     observer.observe(node);
//     return () => observer.disconnect();
//   }, [once, threshold]);

//   const hiddenTransforms = {
//     up: `translateY(${distance}px)`,
//     down: `translateY(-${distance}px)`,
//     left: `translateX(${distance}px)`,
//     right: `translateX(-${distance}px)`,
//     zoom: "scale(0.94)",
//     none: "none",
//   };

//   return (
//     <Tag
//       ref={ref}
//       className={className}
//       style={{
//         ...style,
//         opacity: visible ? 1 : 0,
//         transform: visible ? "none" : (hiddenTransforms[direction] ?? hiddenTransforms.up),
//         transition: `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
//         willChange: "opacity, transform",
//       }}
//       {...rest}
//     >
//       {children}
//     </Tag>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { useStagger } from "./StaggerGroup";

/**
 * Reveal — fades/slides a single element in when it enters the viewport.
 *
 * Two modes:
 *  1. Standalone: just wrap anything in <Reveal>...</Reveal>. It watches
 *     itself with an IntersectionObserver and animates in on first view.
 *  2. Staggered: pass `index` while inside a <StaggerGroup>. The group
 *     watches ONE shared trigger point (itself) and each child Reveal
 *     just waits `index * step` ms after the group enters view. This is
 *     what gives the "one by one" cascade instead of everything in a
 *     section firing at once.
 */
export default function Reveal({
  as: Tag = "div",
  direction = "up",   // "up" | "down" | "left" | "right" | "zoom" | "none"
  delay = 0,           // ms — ignored when `index` + StaggerGroup are used
  duration = 700,        // ms
  distance = 28,          // px offset for slide directions
  threshold = 0.12,        // how much of the element must show to trigger (standalone mode)
  once = true,               // reveal once, or toggle every time it enters/leaves (standalone mode)
  index,                       // presence of this prop = "I'm inside a StaggerGroup"
  className = "",
  style = {},
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [selfVisible, setSelfVisible] = useState(false);

  // Only subscribes to a real value when an `index` prop is passed AND
  // there's an ancestor StaggerGroup providing context. Otherwise it's a
  // harmless no-op fallback (see useStagger's default return).
  const stagger = index !== undefined ? useStagger(index) : null;

  useEffect(() => {
    // Group mode: the StaggerGroup drives visibility/timing, not us.
    if (stagger) return;

    const node = ref.current;
    if (!node) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSelfVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSelfVisible(true);
            if (once) observer.unobserve(node);
          } else if (!once) {
            setSelfVisible(false);
          }
        });
      },
      {
        threshold,
        // Trigger a little before the element is fully in view, and don't
        // require it to clear the very bottom of the viewport first.
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, threshold, stagger]);

  const visible = stagger ? stagger.inView : selfVisible;
  const effectiveDelay = stagger ? stagger.delay : delay;

  const hiddenTransforms = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
    zoom: "scale(0.94)",
    none: "none",
  };

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : (hiddenTransforms[direction] ?? hiddenTransforms.up),
        transition: `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${effectiveDelay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${effectiveDelay}ms`,
        willChange: "opacity, transform",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
