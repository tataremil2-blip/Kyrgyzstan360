// On iPhone the on-screen keyboard can shrink the visual viewport without
// changing 100dvh. Limit adjustments to the focused form, never pinch zoom.
export function watchKeyboardViewport(root: HTMLElement, selector: string, prefix: "km" | "mini") {
  const viewport = window.visualViewport;
  if (!viewport) return;
  const clear = () => {
    root.removeAttribute(`data-${prefix}-keyboard`);
    root.style.removeProperty(`--${prefix}-visible-height`);
    root.style.removeProperty(`--${prefix}-visible-top`);
  };
  const resize = () => {
    const active = document.activeElement;
    if (!active?.matches(selector) || !root.contains(active) ||
        Math.abs(viewport.scale - 1) > 0.01 || window.innerHeight - viewport.height < 90) {
      clear();
      return;
    }
    root.setAttribute(`data-${prefix}-keyboard`, "");
    root.style.setProperty(`--${prefix}-visible-height`, viewport.height + "px");
    root.style.setProperty(`--${prefix}-visible-top`, viewport.offsetTop + "px");
  };
  viewport.addEventListener("resize", resize);
  viewport.addEventListener("scroll", resize);
  document.addEventListener("focusin", resize);
  document.addEventListener("focusout", clear);
  resize();
  return () => {
    viewport.removeEventListener("resize", resize);
    viewport.removeEventListener("scroll", resize);
    document.removeEventListener("focusin", resize);
    document.removeEventListener("focusout", clear);
    clear();
  };
}
