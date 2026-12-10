'use client'

import { usePathname } from 'next/navigation'

// Renders its children everywhere except on the listed paths. Lets a server
// component (like the footer) drop a block on pages that replace it.
export function HideOnPaths({
  paths,
  children,
}: {
  paths: string[]
  children: React.ReactNode
}) {
  const pathname = usePathname()
  return paths.includes(pathname) ? null : <>{children}</>
}
