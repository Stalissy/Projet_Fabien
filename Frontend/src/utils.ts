// src/utils.ts
export const splitValeurs = (v: string) =>
  String(v)
    .split(";")
    .map((m) => m.trim())
    .filter(Boolean);
