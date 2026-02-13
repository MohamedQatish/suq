export function formatWhatsappNumber(number: string) {
  // minimal example: strip non-digits
  return number.replace(/[^0-9+]/g, '')
}

export async function readJson<T>(filePath: string): Promise<T | null> {
  try {
    const mod = await import(filePath)
    return (mod as any).default ?? mod
  } catch (e) {
    return null
  }
}
