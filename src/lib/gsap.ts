import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }

// Dev only: lets the preview/screenshot tooling fast-forward animations.
if (import.meta.env.DEV) (window as unknown as { gsap: typeof gsap }).gsap = gsap
