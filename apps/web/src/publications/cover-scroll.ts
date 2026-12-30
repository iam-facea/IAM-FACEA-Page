export function coverOffset(headerBottom: number, top: number, height: number, reduced: boolean): number {
  return reduced ? 0 : Math.min(height, Math.max(0, headerBottom - top))
}
