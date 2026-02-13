import type { ReactNode } from 'react'

export default function Card({ children }: { children: ReactNode }) {
  return <div className="p-4 border rounded bg-white/60">{children}</div>
}
