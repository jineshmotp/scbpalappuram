import type { ReactNode } from 'react'

/** Malayalam text: sets lang="ml" so the Malayalam font and line-height apply and screen readers switch language. */
export function Ml({ children, as: Tag = 'span', className }: { children: ReactNode; as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'strong'; className?: string }) {
  return (
    <Tag lang="ml" className={className}>
      {children}
    </Tag>
  )
}

/** Clearly marked spot where the bank's real content is still needed. */
export function Placeholder({ children, inline }: { children: ReactNode; inline?: boolean }) {
  // Notes for the bank show only in local development; visitors to the live site never see them.
  if (import.meta.env.PROD) return null
  const Tag = inline ? 'span' : 'div'
  return (
    <Tag className={inline ? 'ph ph--inline' : 'ph'} data-placeholder="true">
      <span className="ph__tag">Placeholder</span> {children}
    </Tag>
  )
}

/**
 * Bank logo. INTERIM: cropped from the user's sample UI (matches the logo on the bank's brochure).
 * Replace public/images/logo-interim.png with the bank's original logo file when it arrives.
 */
export function Seal({ size = 56 }: { size?: number }) {
  return <img src={`${import.meta.env.BASE_URL}images/logo-interim.png`} width={size} height={size} alt="SRKSCB logo" className="seal" decoding="async" />
}
