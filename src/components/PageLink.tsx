import type { ComponentProps } from 'react'
import { Link as RouterLink, NavLink as RouterNavLink, useLocation, useResolvedPath, type LinkProps } from 'react-router'

/** True when the link leads to another page (links within the same page just scroll, without the transition). */
function useLeaves(to: LinkProps['to']) {
  const here = useLocation().pathname.replace(/\/$/, '')
  return useResolvedPath(to).pathname.replace(/\/$/, '') !== here
}

/** Site links: moving to another page plays the page transition ("PAGE TRANSITION" in global.css). */
export function Link(props: ComponentProps<typeof RouterLink>) {
  return <RouterLink viewTransition={useLeaves(props.to)} {...props} />
}

export function NavLink(props: ComponentProps<typeof RouterNavLink>) {
  return <RouterNavLink viewTransition={useLeaves(props.to)} {...props} />
}
