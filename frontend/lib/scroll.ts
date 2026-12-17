export function safeScrollIntoView(
  element: Element | null,
  options?: boolean | ScrollIntoViewOptions,
): void {
  if (!element || typeof element.scrollIntoView !== "function") {
    return;
  }
  try {
    if (options === undefined) {
      element.scrollIntoView();
    } else {
      element.scrollIntoView(options);
    }
  } catch {
    try {
      element.scrollIntoView();
    } catch {
      // Older WebViews can omit scroll APIs entirely; scrolling is non-critical.
    }
  }
}
