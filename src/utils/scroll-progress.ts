export function getSectionScrollPercent(
  scrollY: number,
  clientHeight: number,
  offsetTop: number,
): number {
  const screenH = window.innerHeight;
  const halfH = screenH / 2;
  return (
    Math.min(
      clientHeight + halfH,
      Math.max(-screenH, scrollY - offsetTop) + halfH,
    ) / clientHeight
  );
}
