type Find = (selector: string) => Element[]

/** Moves of the gold coin (StoryArt's Coin) on a story timeline. x and y are its centre; on the road y is 660. */
export function coinMoves(tl: gsap.core.Timeline, q: Find) {
  const coin = q('.st-coin')
  const face = q('.st-coin__face')
  return {
    roll(at: number, duration: number, x: number, turns = 2, ease = 'power1.inOut') {
      tl.to(coin, { x, duration, ease }, at).to(face, { rotation: `+=${turns * 360}`, duration, ease }, at)
    },
    /** An arc through the air, `peak` being its highest y. */
    hop(at: number, duration: number, x: number, y: number, peak: number) {
      tl.to(coin, { x, duration, ease: 'none' }, at)
        .to(coin, { y: peak, duration: duration * 0.45, ease: 'power2.out' }, at)
        .to(coin, { y, duration: duration * 0.55, ease: 'power2.in' }, at + duration * 0.45)
        .to(face, { rotation: '+=360', duration, ease: 'none' }, at)
    },
  }
}
