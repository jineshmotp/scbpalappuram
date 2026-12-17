import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import Icon from './Icon'
import { Ml } from './bits'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { answer, QUICK, welcome, type Reply } from '../lib/chatbot'

type Msg = { id: number; from: 'bot' | 'me'; text?: string; reply?: Reply }

let nextId = 1

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ id: nextId++, from: 'bot', reply: welcome() }])
  const [typing, setTyping] = useState(false)
  const [text, setText] = useState('')

  // open / close: grows out of the button corner
  useGSAP(
    () => {
      const el = panel.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        if (open) gsap.fromTo(el, { autoAlpha: 0, scale: 0.6, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' })
        else gsap.to(el, { autoAlpha: 0, scale: 0.7, y: 20, duration: 0.25, ease: 'power2.in' })
      })
      mm.add('(prefers-reduced-motion: reduce)', () => gsap.set(el, { autoAlpha: open ? 1 : 0, scale: 1, y: 0 }))
      return () => mm.revert()
    },
    { dependencies: [open] },
  )

  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => input.current?.focus(), 250)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', esc)
    }
  }, [open, onClose])

  // new message: scroll down and slide it in
  useEffect(() => {
    const box = log.current
    if (!box) return
    box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' })
    const last = box.querySelector('.chat-msg:last-of-type')
    if (last && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      gsap.fromTo(last, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', overwrite: true })
    }
  }, [msgs.length, typing])

  const ask = (q: string) => {
    const question = q.trim()
    if (!question || typing) return
    setMsgs((m) => [...m, { id: nextId++, from: 'me', text: question }])
    setText('')
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, { id: nextId++, from: 'bot', reply: answer(question) }])
    }, 550)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    ask(text)
  }

  return (
    <div
      ref={panel}
      id="chat-panel"
      className="chat"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      inert={!open}
    >
      <div className="chat__head">
        <img src={`${import.meta.env.BASE_URL}favicon-logo.png`} alt="" width={40} height={40} />
        <div>
          <p className="chat__title" id="chat-title">
            Help desk <Ml>സഹായം</Ml>
          </p>
          <p className="chat__sub">Answers from the bank’s published details</p>
        </div>
        <button type="button" className="chat__close" onClick={onClose} aria-label="Close help chat">
          <Icon name="close" size={22} />
        </button>
      </div>

      <div className="chat__log" ref={log} role="log" aria-live="polite">
        {msgs.map((m) =>
          m.from === 'me' ? (
            <div key={m.id} className="chat-msg chat-msg--me">
              <p>{m.text}</p>
            </div>
          ) : (
            <div key={m.id} className="chat-msg chat-msg--bot">
              {m.reply?.ml && <Ml className="chat-msg__ml">{m.reply.ml}</Ml>}
              {m.reply && m.reply.lines.length > 2 ? (
                <ul>
                  {m.reply.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              ) : (
                m.reply?.lines.map((l) => <p key={l}>{l}</p>)
              )}
              {m.reply?.note && <p className="chat-msg__note">{m.reply.note}</p>}
              {m.reply?.links && (
                <div className="chat-msg__links">
                  {m.reply.links.map((l) =>
                    l.to ? (
                      <Link key={l.label} to={l.to} onClick={() => window.innerWidth < 640 && onClose()}>
                        {l.label}
                      </Link>
                    ) : (
                      <a key={l.label} href={l.href} {...(l.href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {l.label}
                      </a>
                    ),
                  )}
                </div>
              )}
            </div>
          ),
        )}
        {typing && (
          <div className="chat-msg chat-msg--bot chat-msg--typing" aria-label="Typing">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="chat__chips" aria-label="Common questions">
        {QUICK.map((c) => (
          <button key={c.ask} type="button" onClick={() => ask(c.ask)}>
            {c.label}
          </button>
        ))}
      </div>

      <form className="chat__form" onSubmit={submit}>
        <label className="sr-only" htmlFor="chat-input">
          Type your question
        </label>
        <input
          ref={input}
          id="chat-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your question… / ചോദിക്കൂ"
          autoComplete="off"
          maxLength={200}
        />
        <button type="submit" aria-label="Send" disabled={!text.trim()}>
          <Icon name="send" size={20} />
        </button>
      </form>
      <p className="chat__safe">Never share your PIN, password or OTP here.</p>
    </div>
  )
}
