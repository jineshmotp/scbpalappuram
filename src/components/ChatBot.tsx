import { lazy, Suspense, useEffect, useState } from 'react'
import Icon from './Icon'
import { Ml } from './bits'

const ChatPanel = lazy(() => import('./ChatPanel'))

/** Floating help-desk launcher. The chat window itself loads only when first opened. */
export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [hint, setHint] = useState(false)

  // a one-time "Questions?" hint a few seconds after the first visit
  useEffect(() => {
    if (sessionStorage.getItem('srk-chat-hint')) return
    const t = window.setTimeout(() => {
      setHint(true)
      sessionStorage.setItem('srk-chat-hint', '1')
    }, 6000)
    const off = window.setTimeout(() => setHint(false), 14000)
    return () => {
      window.clearTimeout(t)
      window.clearTimeout(off)
    }
  }, [])

  const toggle = () => {
    setLoaded(true)
    setHint(false)
    setOpen((o) => !o)
  }

  return (
    <>
      {loaded && (
        <Suspense fallback={null}>
          <ChatPanel open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
      <div className={`chat-fab${open ? ' is-open' : ''}`}>
        {hint && !open && (
          <p className="chat-fab__hint" role="status">
            <Ml>സംശയങ്ങൾ ഉണ്ടോ?</Ml> Ask us here
          </p>
        )}
        <button
          type="button"
          className="chat-fab__btn"
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label={open ? 'Close help chat' : 'Open help chat'}
          onClick={toggle}
        >
          <Icon name={open ? 'close' : 'chat'} size={28} />
        </button>
      </div>
    </>
  )
}
