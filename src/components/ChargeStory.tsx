import { EV } from '../data/site'
import { gsap } from '../lib/gsap'
import { PhoneScene, StationScene } from './ChargeScene'
import ScrollStory, { type StoryBuild } from './ScrollStory'

/** The steps, from Zeon's charging sheet. `at` is where each begins on the scroll timeline (0 to 100). */
const STEPS = [
  { at: 0, title: 'Drive in', ml: 'വാഹനം നിർത്തൂ', body: 'Park in the bay beside the charger.' },
  { at: 14, title: 'Get the app ready', ml: 'ആപ്പ് തയ്യാറാക്കൂ', body: `First time only: download the ${EV.app} app, register, and add money to your account.` },
  { at: 34, title: 'Plug in', ml: 'കണക്ടർ ഘടിപ്പിക്കൂ', body: 'Plug the connector into your vehicle.' },
  { at: 50, title: 'Scan and start', ml: 'സ്കാൻ ചെയ്ത് തുടങ്ങൂ', body: 'Scan the QR code on the charger, then tap Start Charging.' },
  { at: 64, title: 'Charging', ml: 'ചാർജ് ആകുന്നു', body: 'You pay from the money in your Zeon account.' },
  { at: 84, title: 'Stop and go', ml: 'നിർത്തി യാത്ര തുടരാം', body: 'Stop charging in the app. Unplug, put the plug back on the charger, and drive on.' },
]

const CAR = { from: -420, parked: 690, gone: 1560, scale: 1.12 }
const REST = { x: 1006, y: 606 } // plug in its holder on the charger
const PORT = { x: CAR.parked + 226 * CAR.scale + 9, y: 690 - 52 * CAR.scale } // plug in the car
/** The camera's close-up: how near, and the point it closes in on. Wide screens stay clear of the words on the left. */
const CLOSE = { wide: { zoom: 1.22, at: '920 640' }, wideShort: { zoom: 1, at: '920 640' }, phone: { zoom: 1.32, at: '985 640' } }

const build: StoryBuild = (q, { wide, tall }, root) => {
  const { zoom, at } = wide ? (tall ? CLOSE.wide : CLOSE.wideShort) : CLOSE.phone
  // on a phone the picture slides left a little to leave room for the drawn phone
  const aside = wide ? 0 : -100
  const plug = { ...REST }
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
  gsap.set(q('.cs-click'), { x: PORT.x - 8, y: PORT.y })
  gsap.set(q('.cs-tap'), { x: 130, y: 318 })
  gsap.set(q('.cs-rest'), { autoAlpha: 0 })

  // all through: the sun crosses the sky
  tl.fromTo(q('.cs-sun'), { x: 640, y: 210 }, { x: 1250, y: 150, duration: 100 }, 0)
  // 1 drive in
  tl.fromTo(q('.cs-car'), { x: CAR.from, y: 690, scale: CAR.scale }, { x: CAR.parked, duration: 13, ease: 'power2.out' }, 0)
    .fromTo(q('.cs-wheel'), { rotation: 0 }, { rotation: 1900, transformOrigin: '50% 50%', duration: 13, ease: 'power2.out' }, 0)
  // 2 the app
  tl.fromTo(q('.cs-phone'), { yPercent: 190, rotation: 10 }, { yPercent: 0, rotation: 0, duration: 4, ease: 'power3.out' }, 14)
    .fromTo(q('.cs-scan, .cs-prog'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.1 }, 0)
    .fromTo(q('.cs-tick'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 1.6, stagger: 3.2, ease: 'back.out(2.5)' }, 19)
    .fromTo(q('.cs-coin'), { y: -130, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.8, stagger: 1.2, ease: 'bounce.out' }, 26)
    .to(q('.cs-phone'), { yPercent: 190, rotation: -6, duration: 3, ease: 'power2.in' }, 32)
  // 3 plug in, closer
  tl.fromTo(q('.cs-world'), { scale: 1, svgOrigin: at }, { scale: zoom, svgOrigin: at, duration: 5, ease: 'power1.inOut' }, 33)
    .to(q('.cs-world'), { x: aside, duration: 3, ease: 'power1.inOut' }, 49.5)
    .to(plug, { x: (REST.x + PORT.x) / 2 + 8, y: 582, duration: 4, ease: 'power1.out' }, 38)
    .to(plug, { x: PORT.x, y: PORT.y, duration: 4, ease: 'power2.in' }, 42)
    .fromTo(q('.cs-click'), { scale: 0.3, autoAlpha: 1 }, { scale: 2.4, autoAlpha: 0, duration: 3, ease: 'power2.out', immediateRender: false }, 46)
    .fromTo(q('.cs-click'), { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.1 }, 0)
  // 4 scan and start
  tl.set(q('.cs-app'), { autoAlpha: 0 }, 49)
    .set(q('.cs-scan'), { autoAlpha: 1 }, 49)
    .to(q('.cs-phone'), { yPercent: 0, rotation: 0, duration: 3, ease: 'power3.out' }, 50)
    .fromTo(q('.cs-qr-halo'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, 51)
    .fromTo(q('.cs-scanline'), { y: 0 }, { y: 112, duration: 2.6, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 53)
    .to(q('.cs-qr-halo'), { autoAlpha: 0, duration: 1 }, 58.5)
    .fromTo(q('.cs-tap'), { autoAlpha: 0, scale: 1.6, transformOrigin: '50% 50%' }, { autoAlpha: 0.6, scale: 1, duration: 1.4 }, 59.5)
    .to(q('.cs-btn--start'), { scale: 0.94, transformOrigin: '50% 50%', duration: 0.7, repeat: 1, yoyo: true }, 60.9)
    .to(q('.cs-tap'), { autoAlpha: 0, scale: 1.8, duration: 1 }, 62)
  // 5 charging
  tl.to(q('.cs-world'), { scale: 1, svgOrigin: at, duration: 6, ease: 'power1.inOut' }, 62)
    .to(q('.cs-scan'), { autoAlpha: 0, duration: 1 }, 63)
    .to(q('.cs-prog'), { autoAlpha: 1, duration: 1 }, 63.6)
    .fromTo(q('.cs-shine'), { opacity: 0 }, { opacity: 0.5, duration: 4 }, 64)
    .fromTo(q('.cs-ring'), { drawSVG: '0% 15%' }, { drawSVG: '0% 90%', duration: 19 }, 65)
    .fromTo(q('.cs-cell'), { scaleX: 0.15, transformOrigin: '0% 50%' }, { scaleX: 0.9, duration: 19 }, 65)
  // 6 stop, plug back, drive on
  tl.to(q('.cs-tap'), { autoAlpha: 0.6, scale: 1, duration: 1.2 }, 84.3)
    .to(q('.cs-btn--stop'), { scale: 0.94, transformOrigin: '50% 50%', duration: 0.6, repeat: 1, yoyo: true }, 85.5)
    .to(q('.cs-tap'), { autoAlpha: 0, scale: 1.8, duration: 0.8 }, 86.4)
    .to(q('.cs-shine'), { opacity: 0, duration: 2 }, 86)
    .to(q('.cs-phone'), { yPercent: 190, rotation: 8, duration: 3, ease: 'power2.in' }, 87.5)
    .to(plug, { x: (REST.x + PORT.x) / 2 + 8, y: 582, duration: 2, ease: 'power1.out' }, 87.5)
    .to(plug, { x: REST.x, y: REST.y, duration: 2, ease: 'power1.in' }, 89.5)
    .to(q('.cs-world'), { x: 0, duration: 3, ease: 'power1.inOut' }, 88)
    .set(q('.cs-rest'), { autoAlpha: 1 }, 91.7)
    .set(q('.cs-lead'), { autoAlpha: 0 }, 91.7)
    .to(q('.cs-car'), { x: CAR.gone, duration: 7.5, ease: 'power2.in' }, 92)
    .to(q('.cs-wheel'), { rotation: 3400, duration: 7.5, ease: 'power2.in' }, 92)
    .to({}, { duration: 0.5 }, 99.5)

  const draw = (t: number) => {
    const { x, y } = plug
    const d = `M1024 652C1000 ${700 - (1006 - x) * 0.2} ${x + 46} ${y + 70} ${x + 18} ${y}`
    q('.cs-cable').forEach((c) => c.setAttribute('d', d))
    gsap.set(q('.cs-plug'), { x, y })
    root.classList.toggle('is-charging', t > 64 && t < 86)
  }
  return { tl, draw }
}

/** How to charge: one car drives in, is plugged in, charges and leaves. */
export default function ChargeStory() {
  return (
    <ScrollStory
      id="charge-h"
      title="How to charge"
      ml="എങ്ങനെ ചാർജ് ചെയ്യാം"
      steps={STEPS}
      scene={
        <>
          <StationScene />
          <PhoneScene />
        </>
      }
      build={build}
      screens={6.4}
      still={76}
      skip={{ to: '#more-charging', label: 'Skip to RFID key, help and app links' }}
    />
  )
}
