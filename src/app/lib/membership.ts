/** 3387502217176809 → 338-750-22171768-09 (usual BiH account grouping) */
export const formatAccount = (a: string) =>
  a.length === 16 ? `${a.slice(0, 3)}-${a.slice(3, 6)}-${a.slice(6, 14)}-${a.slice(14)}` : a;
