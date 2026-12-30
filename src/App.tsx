import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import Account from './Account'
import Profile from './Profile'
import GoalSuggestions from './GoalSuggestions'
import { useProfile, useWeek } from './firebase'
import Exercises from './Exercises'

const glass = 'rounded-[22px] border border-aqua/15 bg-surface/60 backdrop-blur-md'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-cyan px-6 text-sm font-extrabold text-night shadow-[0_0_25px_#3fc8f235] transition hover:bg-aqua hover:shadow-[0_0_34px_#3fc8f260]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-aqua/30 bg-night/35 px-6 text-sm font-bold text-ice transition hover:border-aqua/70 hover:bg-surface/80'
const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-12'

const paths = {
  wave: 'M2 12h4l3-6 4 12 3-6h6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 4v15m-5-5 5 5 5-5',
  walk: 'M14 5a2 2 0 1 0 0 .01M6 21l4-5 1-4m6 9-2-5-3-2 1-6m-7 5 3-4 4-1 3 4h4',
  moon: 'M20.9 13.35A8.95 8.95 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z',
  leaf: 'M20 4c-7 0-13 2-13 9a5 5 0 0 0 5 5c7 0 9-7 8-14ZM4 21l11-11',
  target: 'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 7-7m-3 0h3v3',
  check: 'm5 12 4 4L19 6',
  checkin: 'M8 4H6a2 2 0 0 0-2 2v14h16V6a2 2 0 0 0-2-2h-2m-8 0h8v4H8zm0 10 3 3 5-5',
  sun: 'M4 17h16M6 21h12M7 17a5 5 0 0 1 10 0M12 3v3M4 7l2 2m14-2-2 2',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
}

function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

function Brand({ href = '#top' }: { href?: string }) {
  return <a href={href} aria-label="Steady home" className="inline-flex min-h-11 items-center gap-2.5 text-[23px] font-extrabold tracking-[-.065em]">
    <span className="grid size-8 place-items-center rounded-[10px] border border-aqua/25 bg-cyan/10 text-aqua"><Icon name="wave" size={18} /></span>Steady<span aria-hidden="true" className="-ml-2 text-aqua">.</span>
  </a>
}

type Point = { x: number; y: number; z: number }
const stars = Array.from({ length: 158 }, (_, i) => {
  const random = (n: number) => { const v = Math.sin(n * 127.1 + 37.29) * 43758.5453; return v - Math.floor(v) }
  return [random(i * 4), random(i * 4 + 1), random(i * 4 + 2), random(i * 4 + 3)]
})

function Helix({ quiet = false }: { quiet?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const host = canvas.parentElement
    let width = 0, height = 0, dpr = 1, frame = 0, visible = true
    let mx = 0, my = 0, xShift = 0, yShift = 0
    const started = performance.now()
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width; height = rect.height
      dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = width * dpr; canvas.height = height * dpr
      if (motion.matches || quiet) draw(0)
    }
    const move = (e: PointerEvent) => {
      if (!host || e.pointerType === 'touch') return
      const r = host.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width - .5) * 26
      my = ((e.clientY - r.top) / r.height - .5) * 22
    }
    const reset = () => { mx = 0; my = 0 }
    function draw(seconds: number) {
      if (!ctx || !width || !height) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const scale = Math.min(height / 640, width / 540)
      xShift += (mx - xShift) * .055; yShift += (my - yShift) * .055
      const cx = width * (quiet ? .51 : .59) + xShift
      const cy = height * (quiet ? .52 : .48) + yShift
      const phase = .8 + seconds * Math.PI / 10
      const breath = .92 + .08 * Math.cos(seconds * Math.PI / 4)
      const span = 900

      const cloud = ctx.createRadialGradient(cx, cy, 15, cx, cy, width * .52)
      cloud.addColorStop(0, quiet ? '#008dca36' : '#008dca30')
      cloud.addColorStop(.52, '#006baa14')
      cloud.addColorStop(1, '#006baa00')
      ctx.fillStyle = cloud; ctx.fillRect(0, 0, width, height)

      function project(t: number, strand: number, offset = 0, depth = 1): Point {
        const angle = t * .0195 + phase + strand * Math.PI + (depth === 1 ? 0 : offset * .006)
        const radius = 113 * depth
        const across = Math.cos(angle) * radius
        const z = Math.sin(angle)
        const perspective = 1 + z * .105 * depth
        return {
          x: cx + scale * (t * .566 + across * .824 * perspective + offset),
          y: cy + scale * (-t * .824 + across * .566 * perspective + offset * .43),
          z,
        }
      }
      for (const offset of [-250, 245]) {
        ctx.save()
        ctx.filter = `blur(${(offset < 0 ? 13 : 9) * scale}px)`
        ctx.strokeStyle = offset < 0 ? '#15668955' : '#26b2d658'
        ctx.lineWidth = 15 * scale
        for (let strand = 0; strand < 2; strand += 1) {
          ctx.beginPath()
          for (let t = -span; t <= span; t += 7) {
            const p = project(t, strand, offset, .78)
            if (t === -span) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y)
          }
          ctx.stroke()
        }
        ctx.restore()
      }
      stars.forEach(([a, b, c, d], i) => {
        const x = a * width + Math.sin(seconds * .23 + i) * 4
        const y = b * height + Math.cos(seconds * .20 + i) * 5
        const alpha = (.12 + c * .58) * (.75 + .25 * Math.cos(seconds * .65 + i))
        ctx.fillStyle = `rgba(${c > .84 ? '214,246,255' : '91,200,237'},${alpha})`
        ctx.beginPath(); ctx.arc(x, y, (c > .96 ? 2.15 : .38 + d * 1.03) * Math.max(.68, scale), 0, Math.PI * 2); ctx.fill()
        if (c > .965) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, 11 * scale)
          g.addColorStop(0, '#76ddff65'); g.addColorStop(1, '#76ddff00')
          ctx.fillStyle = g; ctx.fillRect(x - 11 * scale, y - 11 * scale, 22 * scale, 22 * scale)
        }
      })
      if (quiet) { ctx.save(); ctx.filter = 'blur(8px)'; ctx.globalAlpha = .44 }
      else { ctx.save(); ctx.globalAlpha = breath }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'

      function tube(front: boolean) {
        if (!ctx) return
        for (let strand = 0; strand < 2; strand += 1) {
          const segments: Point[][] = []
          let segment: Point[] = []
          for (let t = -span; t <= span; t += 2) {
            const p = project(t, strand)
            if ((p.z >= 0) === front) segment.push(p)
            else if (segment.length) { segments.push(segment); segment = [] }
          }
          if (segment.length) segments.push(segment)
          for (const points of segments) {
            if (points.length < 2) continue
            const middle = points[Math.floor(points.length / 2)]
            const first = points[0], last = points[points.length - 1]
            const colors = ctx.createLinearGradient(first.x, first.y, last.x, last.y)
            colors.addColorStop(0, front ? '#14789f' : '#093951')
            colors.addColorStop(.37, front ? '#37d7fb' : '#1588ab')
            colors.addColorStop(.7, front ? '#189bc6' : '#0d627e')
            colors.addColorStop(1, front ? '#55cced' : '#0d526c')
            const line = (weight: number, paint: string | CanvasGradient, shift = 0, trim = 0) => {
              if (!ctx) return
              ctx.beginPath()
              for (let i = trim; i < points.length - trim; i++) {
                const p = points[i]
                const prev = points[Math.max(0, i - 1)], next = points[Math.min(points.length - 1, i + 1)]
                const dx = next.x - prev.x, dy = next.y - prev.y, length = Math.hypot(dx, dy) || 1
                const x = p.x + dy / length * shift * scale, y = p.y - dx / length * shift * scale
                if (i === trim) ctx.moveTo(x, y); else ctx.lineTo(x, y)
              }
              ctx.lineWidth = weight * scale; ctx.strokeStyle = paint; ctx.stroke()
            }
            const thickness = (front ? 23 : 18) + middle.z * 3
            line(thickness + 22, front ? '#18bafa12' : '#14a9e30a')
            line(thickness + 9, front ? '#1ad4ff29' : '#117b9830')
            line(thickness + 2, front ? '#438da9' : '#265a71')
            line(thickness, colors)
            line(thickness * .61, front ? '#06415b9c' : '#061f32ad', 1.4)
            line(thickness * .24, front ? '#63deff78' : '#5bcbec38', 4.9)
            line(2.7, front ? '#bdf4ffb5' : '#66c9e964', 7.1, 2)
            if (front) {
              line(1.15, '#c0f9ff96', -8.4, 9)
              for (let i = 3; i < points.length - 4; i += 2) {
                const p = points[i], seed = stars[(i * 3 + strand * 7) % stars.length]
                ctx.fillStyle = seed[2] > .5 ? '#c0f6ff85' : '#072b5a90'
                ctx.beginPath(); ctx.arc(p.x + (seed[0] - .5) * 15 * scale, p.y + (seed[1] - .5) * 16 * scale, (.3 + seed[3] * .95) * scale, 0, Math.PI * 2); ctx.fill()
              }
            }
          }
        }
      }
      tube(false)
      for (let t = -span; t <= span; t += 20) {
        const a = project(t, 0), b = project(t, 1)
        if (Math.hypot(a.x - b.x, a.y - b.y) < 10 * scale) continue
        const p = a.z < b.z ? a : b, q = a.z < b.z ? b : a
        const colors = ctx.createLinearGradient(p.x, p.y, q.x, q.y)
        colors.addColorStop(0, '#277a98'); colors.addColorStop(.25, '#1c6a85')
        colors.addColorStop(.58, '#3ebad6'); colors.addColorStop(.85, '#85e9fd'); colors.addColorStop(1, '#2e9fbe')
        for (const [weight, paint, dy] of [[13, '#31daff18', 0], [8, '#194b63', 0], [6, colors, 0], [1.6, '#c2f6ff91', -1.8]] as const) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y + dy * scale); ctx.lineTo(q.x, q.y + dy * scale)
          ctx.lineWidth = weight * scale; ctx.strokeStyle = paint; ctx.stroke()
        }
      }
      tube(true)
      ctx.restore()
    }
    const tick = (now: number) => {
      if (visible) draw((now - started) / 1000)
      frame = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      if (motion.matches || quiet) { mx = 0; my = 0; xShift = 0; yShift = 0; draw(0) }
      else frame = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    ro.observe(canvas); io.observe(canvas)
    host?.addEventListener('pointermove', move); host?.addEventListener('pointerleave', reset)
    motion.addEventListener('change', update)
    resize(); update()
    return () => {
      cancelAnimationFrame(frame); ro.disconnect(); io.disconnect()
      host?.removeEventListener('pointermove', move); host?.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', update)
    }
  }, [quiet])

  return <canvas ref={ref} aria-hidden="true" className={quiet ? 'pointer-events-none absolute inset-0 size-full' : 'pointer-events-none absolute bottom-0 right-0 h-[71%] w-full md:h-full md:w-[75%]'} />
}

function Eyebrow({ children, number }: { children: ReactNode; number?: string }) {
  return <div className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[.2em] text-aqua">
    {number ? <><span>{number}</span><span className="h-px w-5 bg-aqua/45" /></> : <span className="size-1.5 rounded-full bg-aqua shadow-[0_0_10px_#7fe3ff]" />}{children}
  </div>
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-[clamp(3.1rem,6vw,6rem)] leading-[.9] tracking-[-.035em]">{children}</h2>
}

function Reveal({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (node.getBoundingClientRect().top < innerHeight) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 720, easing: 'cubic-bezier(.2,.7,.2,1)' })
        observer.disconnect()
      }
    }, { threshold: .08 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <section id={id} ref={ref} className={`scroll-mt-28 ${className}`}>{children}</section>
}

const steps = [
  { icon: 'target', title: 'Choose a goal you can keep', text: 'Pick one realistic target for the week. Small enough to fit the life you already have.' },
  { icon: 'checkin', title: 'Check in, lightly', text: 'Log movement, sleep and small habits in seconds. Then get back to your day.' },
  { icon: 'sun', title: 'Reflect on Sunday', text: 'A gentle look back at the week you had. No red marks, just a little perspective.' },
] as const
const features = [
  { icon: 'walk', title: 'Movement', text: 'A walk around the block counts just as much as a run on the calendar.' },
  { icon: 'moon', title: 'Sleep', text: 'Notice how you rest across the week, not how you did on any one night.' },
  { icon: 'leaf', title: 'Small habits', text: 'Make a little room for the things that help you feel more like yourself.' },
] as const
const homeUrl = import.meta.env.BASE_URL
const exerciseUrl = `${homeUrl}exercises`
const nav = [['How it works', '#how-it-works'], ['Features', '#features'], ['Philosophy', '#philosophy'], ['Exercises', exerciseUrl]]
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const sleep = [410, 445, 385, 460, 425, 435, 450]
const avgSleep = Math.round(sleep.reduce((total, value) => total + value, 0) / sleep.length)
const sleepLabel = `${Math.floor(avgSleep / 60)}h ${avgSleep % 60}m`

function weekLabel() {
  const start = new Date()
  start.setDate(start.getDate() - (start.getDay() + 6) % 7)
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const format = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' })
  return `${format.format(start)} – ${format.format(end)}`
}

function Dashboard({ target, walks, habits, toggle }: { target: number; walks: number; habits: boolean[]; toggle: (index: number) => void }) {
  return <div className="rounded-[19px] border border-aqua/20 bg-[#0a1528] p-4 shadow-[0_24px_90px_#0008,0_0_65px_#31b2ff19] sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-aqua/10 pb-3 text-sm"><span className="inline-flex items-center gap-2 font-extrabold"><Icon name="wave" size={17} /> Steady</span><span className="text-mist">{weekLabel()}</span></div>
    <div className="my-5"><p className="font-mono text-xs uppercase tracking-[.16em] text-aqua">Your weekly rhythm</p><p className="mt-1 font-display text-4xl">A week in motion.</p></div>
    <div className="grid gap-2.5 sm:grid-cols-2">
      <div className="min-w-0 rounded-xl border border-aqua/10 bg-surface p-4">
        <p className="text-sm font-bold">Weekly goal</p>
        <div className="relative mx-auto my-3 grid size-[88px] place-items-center">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r="43" fill="none" stroke="#233e59" strokeWidth="5" /><circle cx="50" cy="50" r="43" pathLength="100" fill="none" stroke="#3fc8f2" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${Math.min(100, walks / target * 100)} 100`} className="drop-shadow-[0_0_6px_#3fc8f2]" /></svg>
          <span className="font-display text-3xl">{walks}/{target}</span>
        </div>
        <p className="text-center text-sm text-mist">Walks this week</p>
      </div>
      <div className="min-w-0 rounded-xl border border-aqua/10 bg-surface p-4">
        <p className="text-sm font-bold">Sleep</p><p className="mt-2 font-display text-3xl">{sleepLabel} <span className="font-sans text-sm text-mist">avg</span></p>
        <div role="img" aria-label={`Sample hours of sleep by day: ${sleep.map((n) => `${Math.floor(n / 60)} hours ${n % 60} minutes`).join(', ')}`} className="mt-3 grid h-[76px] grid-cols-7 items-end gap-1.5">
          {sleep.map((value, i) => <div key={i} className="flex h-full min-w-0 flex-col justify-end gap-1 text-center text-xs text-mist"><span style={{ height: `${(value - 300) / 2.8}px` }} className="block rounded-t-[3px] bg-gradient-to-t from-[#226587] to-cyan" />{days[i]}</div>)}
        </div>
      </div>
      <div className="rounded-xl border border-aqua/10 bg-surface px-4 pt-3 sm:col-span-2">
        <p className="text-sm font-bold">Small habits</p>
        <div className="grid sm:grid-cols-2">
          {['Step outside', 'A glass of water'].map((item, i) => <label key={item} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-mist"><input type="checkbox" className="size-4 accent-cyan" checked={habits[i]} onChange={() => toggle(i)} />{item}</label>)}
        </div>
      </div>
    </div>
  </div>
}

export default function App() {
  const isExercisePage = location.pathname.replace(/\/$/, '') === exerciseUrl
  const homeLink = isExercisePage ? homeUrl : ''
  const navigation = nav.map(([label, href]) => ({
    label,
    href: href.startsWith('#') ? homeLink + href : href,
    current: isExercisePage && href === exerciseUrl,
  }))
  const {email, uid, authReady, target, walks, habits, started, update, ready, status} = useWeek()
  const {profile, loading: profileLoading, error: profileError, save: saveProfile, retry: retryProfile} = useProfile(uid)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isScrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [requestedMode, setMode] = useState<'tracker' | 'goal' | 'week' | 'profile' | 'login' | 'privacy' | 'contact'>('tracker')
  const trackerRequested = requestedMode === 'tracker' || requestedMode === 'goal' || requestedMode === 'week'
  let mode: typeof requestedMode | 'profileStatus' | 'weekStatus' = requestedMode
  if (trackerRequested || requestedMode === 'profile') {
    if (!authReady || profileLoading || profileError) mode = 'profileStatus'
    else if (!uid) mode = 'login'
    else if (!profile || requestedMode === 'profile') mode = 'profile'
    else if (!ready) mode = 'weekStatus'
    else if (requestedMode === 'tracker') mode = started ? 'week' : 'goal'
  }
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (isExercisePage) document.title = 'Exercises — Steady'
  }, [isExercisePage])
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 12)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  function open(next: typeof requestedMode) {
    setMenu(false)
    setDialogOpen(true)
    setMode(next)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  function start() { open('tracker') }
  function saveGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || !uid || !profile) return
    const goal = Number(new FormData(event.currentTarget).get('goal'))
    update({target:goal, started:true, ...(!started && {walks:0, habits:[false,false]})})
    setMode('week')
  }
  function toggle(index: number) {
    if (!uid || !profile || !ready) {
      start()
      return
    }
    update({habits: habits.map((value, i) => i === index ? !value : value)})
  }

  return <div id="top" className="min-h-screen">
    <header className={`sticky top-0 z-30 border-b transition-colors ${isScrolled || menu ? 'border-aqua/10 bg-night/85 backdrop-blur-xl' : 'border-transparent'}`}>
      <div className={`${wrap} grid h-[75px] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]`}>
        <Brand href={isExercisePage ? homeUrl : undefined} />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 md:flex lg:gap-9">{navigation.map(({ label, href, current }) => <a key={href} href={href} aria-current={current ? 'page' : undefined} className="inline-flex min-h-11 items-center text-sm font-semibold text-mist transition hover:text-aqua aria-[current=page]:text-aqua">{label}</a>)}</nav>
        <div className="flex items-center justify-end gap-2 sm:gap-4">
          <button onClick={() => open('login')} className="hidden min-h-11 px-2 text-sm font-bold text-mist hover:text-aqua md:block">{email ? 'Account' : 'Log in'}</button>
          <button onClick={start} className={`${primary} !min-h-11 !px-4 sm:!px-5`}>Get started</button>
          <button aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-full border border-aqua/20 text-aqua md:hidden"><Icon name={menu ? 'close' : 'menu'} size={20} /></button>
        </div>
      </div>
      {menu && <nav id="mobile-nav" aria-label="Mobile navigation" className={`${wrap} flex flex-col pb-4 md:hidden`}>{navigation.map(({ label, href, current }) => <a className="flex min-h-11 items-center text-sm text-mist aria-[current=page]:text-aqua" key={href} href={href} aria-current={current ? 'page' : undefined} onClick={() => setMenu(false)}>{label}</a>)}<button className="min-h-11 text-left text-sm text-mist" onClick={() => open('login')}>{email ? 'Account' : 'Log in'}</button></nav>}
    </header>

    {isExercisePage ? <Exercises /> : <main>
      <div className={`${wrap} pt-2 sm:pt-4`}>
        <section aria-labelledby="hero-title" className="relative isolate flex min-h-[690px] flex-col overflow-hidden rounded-[26px] border border-aqua/20 bg-[radial-gradient(ellipse_at_74%_66%,#103656_0%,#08182d_36%,#050d1c_67%,#060d19_100%)] md:min-h-[610px] lg:min-h-[650px]">
          <Helix />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#060d19_4%,#060d19e8_29%,transparent_73%)] md:bg-[linear-gradient(90deg,#060d19_2%,#060d19f8_24%,#060d19bc_42%,#060d1926_63%,transparent_83%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050b17b5,transparent_24%)]" />
          <div className="relative z-10 px-6 pt-11 sm:px-10 md:my-auto md:py-17 lg:px-[5.2%] lg:pb-24">
            <div className="inline-flex min-h-8 items-center gap-2.5 rounded-full border border-aqua/20 bg-surface/70 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[.11em] text-aqua backdrop-blur-md"><span className="size-1.5 rounded-full bg-aqua shadow-[0_0_9px_#7fe3ff]" />A weekly rhythm, not a streak</div>
            <h1 id="hero-title" className="mt-6 max-w-[690px] font-display text-[clamp(3.55rem,7.8vw,7.6rem)] leading-[.83] tracking-[-.038em] sm:mt-8">Small habits,<br />written into <em className="pr-2 text-aqua">you.</em></h1>
            <p className="mt-6 max-w-[363px] text-[15px] leading-[1.75] text-mist sm:mt-7 sm:text-base">Set one realistic goal. Steady quietly keeps track of movement, sleep and the small habits in between.</p>
            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <button onClick={start} className={`${primary} !px-4 sm:!px-6`}>Start your week <Icon name="arrow" size={17} /></button>
              <a href="#how-it-works" className={`${secondary} !px-4 sm:!px-6`}>See how it works</a>
            </div>
          </div>
          <div className="absolute right-4 bottom-7 z-10 flex flex-wrap justify-end gap-2 sm:right-8 sm:bottom-8 lg:right-10 lg:bottom-10">
            <div className="flex items-center gap-2 rounded-full border border-aqua/25 bg-[#081b30]/85 px-3 py-2.5 text-xs font-semibold text-ice backdrop-blur-md sm:px-4"><Icon name="walk" size={16} /><span>Walks <span className="text-aqua">·</span> {walks} of {target}</span></div>
            <div className="flex items-center gap-2 rounded-full border border-aqua/25 bg-[#081b30]/85 px-3 py-2.5 text-xs font-semibold text-ice backdrop-blur-md sm:px-4"><Icon name="moon" size={15} /><span>Sleep <span className="text-aqua">·</span> {sleepLabel} avg</span></div>
          </div>
          <span className="absolute bottom-11 left-[5.2%] hidden items-center gap-3 font-mono text-xs tracking-[.16em] text-mist lg:flex"><span className="h-px w-7 bg-aqua/40" /> A KINDER WEEKLY RHYTHM</span>
        </section>
      </div>

      <Reveal id="how-it-works" className={`${wrap} pt-20 pb-20 sm:pt-26 lg:pt-28`}>
        <div className="mb-9 flex flex-col gap-4"><Eyebrow number="01">How it works</Eyebrow><Heading>A week, <em className="text-aqua">at your pace.</em></Heading></div>
        <div className="grid gap-3.5 md:grid-cols-3">
          {steps.map(({ title, text, icon }, i) => <article key={title} className={`${glass} p-6 lg:p-7`}><div className="mb-7 flex items-center justify-between"><IconTile icon={icon} /><span className="font-mono text-xs tracking-widest text-aqua">0{i + 1}</span></div><h3 className="font-display text-[32px] leading-none">{title}</h3><p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-mist">{text}</p></article>)}
        </div>
      </Reveal>

      <Reveal id="features" className={`${wrap} pb-22 lg:pb-28`}>
        <div className="border-t border-aqua/15 pt-16 sm:pt-20">
          <div className="mb-9 flex flex-col gap-4"><Eyebrow number="02">What Steady tracks</Eyebrow><Heading>Little things <em className="text-aqua">add up.</em></Heading></div>
          <div className="grid gap-3.5 md:grid-cols-3">{features.map(({ title, text, icon }) => <article key={title} className={`${glass} p-6 lg:p-7`}><IconTile icon={icon} /><h3 className="mt-6 font-display text-[32px] leading-none">{title}</h3><p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-mist">{text}</p></article>)}</div>
        </div>
      </Reveal>

      <Reveal id="philosophy" className={`${wrap} pb-22 lg:pb-28`}>
        <div className="relative isolate grid justify-items-center overflow-hidden rounded-[26px] border border-aqua/15 bg-[radial-gradient(ellipse_at_50%_90%,#123952,#0a1a30_45%,#071221_83%)] px-5 py-17 text-center sm:py-24">
          <Eyebrow number="03">The kinder part</Eyebrow>
          <div className="mt-6"><Heading>Missed a day?<br />The week <em className="text-aqua">isn’t over.</em></Heading></div>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-mist">A daily streak only tells you whether you missed a day. A weekly rhythm leaves room for late nights, slow mornings, and starting again.</p>
          <div aria-label="Five of seven days checked in" role="img" className="mt-9 flex items-center gap-3 sm:gap-4">{days.map((day, i) => <div key={i} className="grid justify-items-center gap-2.5 text-xs text-mist"><span className={`size-3 rounded-full border border-aqua/70 ${i === 2 || i === 5 ? 'bg-transparent' : 'bg-cyan shadow-[0_0_13px_#3fc8f28c]'}`} />{day}</div>)}</div>
          <p className="mt-5 text-sm font-semibold text-aqua">Still a good week.</p>
        </div>
      </Reveal>

      <Reveal id="preview" className={`${wrap} pb-22 lg:pb-28`}>
        <div className="grid items-center gap-10 border-t border-aqua/15 pt-16 sm:pt-20 md:grid-cols-[.8fr_1.2fr] lg:gap-18">
          <div className="flex flex-col items-start gap-5"><Eyebrow number="04">Inside Steady</Eyebrow><Heading>Your week,<br /><em className="text-aqua">in view.</em></Heading><p className="max-w-[32ch] text-[15px] leading-relaxed text-mist">One place for your goal, your rest, and the little things you did along the way.</p><button onClick={start} className={secondary}>Open tracker <Icon name="arrow" size={17} /></button></div>
          <div className="mx-auto w-full max-w-[620px] rounded-[25px] border border-aqua/20 bg-[#13263b] p-2 shadow-[0_28px_55px_#0007] md:rotate-[-2deg]"><Dashboard target={target} walks={walks} habits={habits} toggle={toggle} /></div>
        </div>
      </Reveal>

      <Reveal className={`${wrap} pb-22 lg:pb-28`}>
        <div className="mb-8 border-t border-aqua/15 pt-16 sm:pt-20"><Eyebrow number="05">Testimonials</Eyebrow><div className="mt-4"><Heading>A few <em className="text-aqua">quiet words.</em></Heading></div></div>
        <div className="grid gap-3.5 md:grid-cols-2">
          {[
            "I missed my Wednesday walk and still had time to get outside twice before Sunday. A weekly goal feels like something I can actually keep.",
            "Some weeks, stepping outside for five minutes is what I can manage. I like having a place to count that, too.",
          ].map((quote) => (
            <figure key={quote} className={`${glass} p-6 lg:p-7`}>
              <span aria-hidden="true" className="block h-10 font-display text-6xl leading-none text-aqua">“</span>
              <blockquote className="font-display text-3xl">{quote}</blockquote>
              <figcaption className="mt-4 text-sm text-mist">Sample testimonial</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>

      <Reveal className={wrap}>
        <div className="relative isolate grid justify-items-center overflow-hidden rounded-[26px] border border-aqua/20 bg-[radial-gradient(ellipse_at_50%_120%,#175480,#0a1a30_58%,#071221)] px-5 py-17 text-center sm:py-24">
          <Helix quiet />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#071221e8,transparent_84%)]" />
          <div className="relative grid justify-items-center"><Eyebrow>One small start</Eyebrow><div className="my-6"><Heading>Begin this week. <em className="text-aqua">Gently.</em></Heading></div><button onClick={start} className={primary}>Start your week <Icon name="arrow" size={17} /></button></div>
        </div>
      </Reveal>
    </main>}

    <footer className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-8 sm:py-10`}>
      <Brand href={isExercisePage ? homeUrl : undefined} /><span className="order-last w-full text-sm text-mist sm:order-none sm:w-auto">A kinder weekly rhythm.</span>
      <nav aria-label="Footer navigation" className="flex gap-3 sm:gap-5"><a href={`${homeLink}#philosophy`} className="inline-flex min-h-11 items-center text-sm text-mist hover:text-aqua">About</a><button onClick={() => open('privacy')} className="min-h-11 text-sm text-mist hover:text-aqua">Privacy</button><button onClick={() => open('contact')} className="min-h-11 text-sm text-mist hover:text-aqua">Contact</button></nav>
    </footer>

    <dialog onClose={() => setDialogOpen(false)} ref={dialog} aria-labelledby="dialog-title" onClick={(event) => { if (event.currentTarget === event.target) event.currentTarget.close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-[24px] border border-aqua/25 bg-[#0b182c] p-0 text-ice shadow-[0_0_80px_#1b8eb345] backdrop:bg-night/85 backdrop:backdrop-blur-sm">
      <div className="relative p-5 sm:p-8">
        <form method="dialog" className="absolute top-3 right-3"><button aria-label="Close dialog" className="grid size-11 place-items-center rounded-full border border-aqua/20 text-aqua hover:bg-surface"><Icon name="close" size={18} /></button></form>
        <Eyebrow>Steady</Eyebrow>
        {dialogOpen && (mode === 'goal' || mode === 'week') && status && <p role="status" className="mt-2 text-sm text-aqua">{status}</p>}
        {dialogOpen && mode === 'login' && <Account email={email} primary={primary} hasProfile={!!profile} onEditProfile={() => open('profile')} />}
        {dialogOpen && mode === 'profile' && <Profile key={uid} initial={profile} primary={primary} onSave={async (changes) => {
          await saveProfile(changes)
          if (requestedMode === 'profile') setMode('login')
        }} />}
        {dialogOpen && mode === 'profileStatus' && <div className="mt-4">
          <h2 id="dialog-title" className="font-display text-4xl">Your profile</h2>
          <p className="mt-3 text-sm text-mist" role="status">{profileError ? 'Couldn’t load your profile.' : 'Loading your profile…'}</p>
          {profileError && <button className={secondary + ' mt-4'} onClick={retryProfile}>Try again</button>}
        </div>}
        {dialogOpen && mode === 'weekStatus' && <div className="mt-4">
          <h2 id="dialog-title" className="font-display text-4xl">Your week</h2>
          <p className="mt-3 text-sm text-mist" role="status">{status || 'Loading your week…'}</p>
        </div>}
        {(mode === 'goal' || mode === 'week' || mode === 'privacy' || mode === 'contact') && <h2 id="dialog-title" className="mt-4 pr-8 font-display text-5xl leading-[.95]">{({ goal: 'One realistic goal.', week: 'Your week.', privacy: 'Privacy', contact: 'Contact' })[mode]}</h2>}
        {dialogOpen && mode === 'goal' && <form onSubmit={saveGoal} className="mt-5 grid justify-items-start gap-4"><p className="text-sm leading-relaxed text-mist">Start with a walking goal that fits this week. Your week starts on Monday.</p><label htmlFor="walk-goal" className="text-sm font-bold">Walks this week</label><input id="walk-goal" name="goal" type="number" min="1" max="30" required defaultValue={target} className="min-h-12 w-28 rounded-xl border border-aqua/30 bg-night px-4 text-ice" /><button disabled={!ready} className={primary}>Set weekly goal <Icon name="arrow" size={17} /></button></form>}
        {mode === 'week' && <div className="mt-5"><p className="mb-4 text-sm text-mist">Your week starts on Monday. Sleep is sample data.</p><Dashboard target={target} walks={walks} habits={habits} toggle={toggle} /><div className="mt-4 flex flex-wrap gap-3"><button onClick={() => update({walks: walks + 1})} className={primary}>Log a walk</button><button onClick={() => open('goal')} className={secondary}>Edit goal</button>{walks > 0 && <button onClick={() => update({walks: Math.max(0, walks - 1)})} className="min-h-12 px-2 text-sm font-bold text-mist hover:text-aqua">Undo a walk</button>}</div></div>}
        {dialogOpen && profile && (mode === 'goal' || mode === 'week') && <GoalSuggestions profile={profile} exerciseUrl={exerciseUrl} />}
        {mode === 'privacy' && <p className="mt-5 text-sm leading-relaxed text-mist">Firebase Authentication manages your sign-in. Your profile, weekly goals, walks and habit check-ins are saved privately to your account in Cloud Firestore.</p>}
        {mode === 'contact' && <p className="mt-5 text-sm leading-relaxed text-mist">Steady is a prototype. A contact channel isn’t available yet.</p>}
      </div>
    </dialog>
  </div>
}

function IconTile({ icon }: { icon: keyof typeof paths }) {
  return <span className="grid size-12 place-items-center rounded-[13px] border border-aqua/20 bg-[radial-gradient(circle_at_center,#14455e,#0a2339)] text-aqua shadow-[0_0_24px_#3fc8f217]"><Icon name={icon} /></span>
}
