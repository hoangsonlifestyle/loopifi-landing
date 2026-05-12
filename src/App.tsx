import {
  ArrowRight,
  BarChart3,
  ChartNoAxesCombined,
  CircleDollarSign,
  DatabaseZap,
  MapPinned,
  ReceiptText,
  Repeat2,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'

const navItems = ['About us', 'Platform', 'Solution', 'Resources', 'Price list']

const easeOut = [0.16, 1, 0.3, 1] as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easeOut },
  },
}

const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
}

const wordMotion: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: easeOut },
  },
}

type WordToken = {
  text: string
  accent?: boolean
  muted?: boolean
}

function AnimatedWords({
  words,
  className = '',
}: {
  words: WordToken[]
  className?: string
}) {
  return (
    <motion.span
      className={`inline-flex flex-wrap justify-center gap-x-3 gap-y-1 overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={staggerParent}
    >
      {words.map((word, index) => (
        <motion.span
          className={[
            'inline-block',
            word.accent ? 'font-serif italic text-loopifi-cream' : '',
            word.muted ? 'text-loopifi-muted/60' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          variants={wordMotion}
          key={`${word.text}-${index}`}
        >
          {word.text}
        </motion.span>
      ))}
    </motion.span>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-loopifi-muted shadow-[0_0_42px_rgba(140,82,255,0.18)] backdrop-blur-xl"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.65, ease: easeOut }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-loopifi-violet shadow-[0_0_18px_rgba(168,85,247,0.95)]" />
      {children}
    </motion.div>
  )
}

function PremiumButton({
  children,
  subtle = false,
}: {
  children: React.ReactNode
  subtle?: boolean
}) {
  return (
    <motion.a
      className={[
        'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300',
        subtle
          ? 'border border-white/12 bg-white/[0.04] text-loopifi-cream hover:border-loopifi-violet/45 hover:bg-white/[0.08]'
          : 'border border-loopifi-violet/60 bg-loopifi-cream text-black shadow-[0_0_34px_rgba(168,85,247,0.34)] hover:bg-white hover:shadow-[0_0_54px_rgba(168,85,247,0.5)]',
      ].join(' ')}
      href="#pilot"
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2 }}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </motion.a>
  )
}

function Header() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-black/45 backdrop-blur-2xl"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOut }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a className="flex min-w-fit items-center gap-2 text-sm font-semibold text-loopifi-cream" href="#">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-loopifi-violet/50 bg-loopifi-violet/12 shadow-[0_0_28px_rgba(168,85,247,0.34)]">
            <Sparkles className="h-4 w-4 text-loopifi-violet" />
          </span>
          Loopifi.ai
        </a>

        <nav className="mx-auto flex max-w-full flex-1 items-center justify-start gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.035] p-1 text-sm text-loopifi-muted sm:flex-none sm:justify-center">
          {navItems.map((item) => (
            <a
              className="min-w-fit rounded-full px-3 py-2 transition hover:bg-white/[0.07] hover:text-loopifi-cream sm:px-4"
              href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
              key={item}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          className="hidden min-w-fit rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-loopifi-cream transition hover:border-loopifi-violet/50 hover:bg-white/[0.08] sm:inline-flex"
          href="#pilot"
        >
          Pilot now
        </a>
      </div>
    </motion.header>
  )
}

function HeroVisual() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 90])

  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-[-5.5rem] mx-auto hidden max-w-6xl px-6 opacity-70 lg:block"
      style={{ y }}
      aria-hidden="true"
    >
      <div className="relative mx-auto grid h-56 max-w-5xl grid-cols-[0.9fr_1.2fr_0.9fr] items-end gap-5">
        <motion.div
          className="glow-panel h-40 p-5"
          initial={{ opacity: 0, y: 54, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 1, delay: 0.55, ease: easeOut }}
        >
          <div className="mb-5 flex items-center justify-between text-xs text-loopifi-muted">
            <span>Campaign lift</span>
            <TrendingUp className="h-4 w-4 text-loopifi-cyan" />
          </div>
          <div className="flex h-20 items-end gap-2">
            {[44, 58, 36, 72, 88, 64, 96].map((height, index) => (
              <span
                className="w-full rounded-t bg-gradient-to-t from-loopifi-violet/45 to-loopifi-cyan/80"
                style={{ height: `${height}%` }}
                key={index}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="glow-panel relative h-56 overflow-hidden p-5 shadow-[0_30px_100px_rgba(140,82,255,0.24)]"
          initial={{ opacity: 0, y: 72, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.42, ease: easeOut }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-loopifi-violet to-transparent" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-loopifi-muted">Receipt intelligence</p>
              <p className="mt-1 text-xl font-semibold text-loopifi-cream">14,892 scans</p>
            </div>
            <ScanLine className="h-8 w-8 text-loopifi-violet" />
          </div>
          <div className="mt-7 grid grid-cols-3 gap-3">
            {[
              ['SKU', '+28%'],
              ['Stores', '426'],
              ['ROI', '3.7x'],
            ].map(([label, value]) => (
              <div className="rounded-lg border border-white/[0.08] bg-black/30 p-3" key={label}>
                <p className="text-[11px] uppercase text-loopifi-muted">{label}</p>
                <p className="mt-2 text-lg font-semibold text-loopifi-cream">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 h-10 rounded-lg border border-loopifi-violet/20 bg-gradient-to-r from-loopifi-violet/20 via-loopifi-pink/10 to-loopifi-cyan/20" />
        </motion.div>

        <motion.div
          className="glow-panel h-44 p-5"
          initial={{ opacity: 0, y: 54, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 1, delay: 0.62, ease: easeOut }}
        >
          <div className="mb-4 flex items-center justify-between text-xs text-loopifi-muted">
            <span>Buyer loop</span>
            <Repeat2 className="h-4 w-4 text-loopifi-pink" />
          </div>
          <div className="space-y-3">
            {['Scan receipt', 'Segment buyer', 'Return offer'].map((item, index) => (
              <div className="flex items-center gap-3" key={item}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06] text-xs text-loopifi-cream">
                  {index + 1}
                </span>
                <span className="text-sm text-loopifi-muted">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function HeroSection() {
  return (
    <section className="hero-atmosphere relative flex min-h-screen items-center overflow-hidden px-4 pt-28 sm:px-6 lg:px-8">
      <Header />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),#000_88%)]" />
      <div className="noise-layer" />
      <HeroVisual />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center pb-36 text-center lg:pb-48">
        <motion.p
          className="mb-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-loopifi-muted backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: easeOut }}
        >
          AI-powered receipt marketing for FMCG and retail brands
        </motion.p>

        <motion.h1
          className="max-w-6xl text-7xl font-semibold leading-none text-loopifi-cream sm:text-8xl md:text-9xl lg:text-[12rem]"
          initial={{ opacity: 0, y: 90, filter: 'blur(18px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.15, delay: 0.22, ease: easeOut }}
        >
          Loopifi
        </motion.h1>

        <motion.p
          className="mt-7 max-w-2xl text-lg leading-8 text-loopifi-muted sm:text-xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: easeOut }}
        >
          Transforming invoices into loyal customers: a great solution for retail marketers
          and brands in Vietnam
        </motion.p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.78, ease: easeOut }}
        >
          <PremiumButton>Pilot now</PremiumButton>
        </motion.div>
      </div>
    </section>
  )
}

function AboutSection() {
  const before = 'An AI-powered platform for'.split(' ').map((text) => ({ text }))
  const accent = 'optimal customer interaction for FMCG brands'
    .split(' ')
    .map((text) => ({ text, accent: true }))
  const after =
    'Transforming every purchase into an opportunity for user nurturing and sustainable growth'
      .split(' ')
      .map((text) => ({ text }))

  return (
    <section id="about-us" className="relative overflow-hidden border-y border-white/[0.06] px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
      <div className="section-glow top-0" />
      <div className="relative mx-auto max-w-6xl text-center">
        <Label>About us</Label>
        <h2 className="mx-auto max-w-5xl text-4xl font-semibold leading-tight text-loopifi-cream sm:text-5xl md:text-6xl lg:text-7xl">
          <AnimatedWords words={[...before, ...accent, ...after]} />
        </h2>
      </div>
    </section>
  )
}

const features = [
  {
    title: 'Boost sales',
    description:
      'Connect campaigns to real purchases & link every receipt to specific campaigns, channels, and locations',
    icon: TrendingUp,
  },
  {
    title: 'Optimize campaigns',
    description:
      'Real-time sales attribution & track performance instantly at SKU, store, and area level',
    icon: Target,
  },
  {
    title: 'Retention and remarketing',
    description:
      'Turn buyers into trackable users & Incentivize receipt scanning to capture user data & behavior',
    icon: UsersRound,
  },
]

function FeatureCard({
  title,
  description,
  icon: Icon,
  index,
}: {
  title: string
  description: string
  icon: React.ElementType
  index: number
}) {
  return (
    <motion.article
      className="feature-card relative min-h-[320px] overflow-hidden rounded-lg p-8"
      initial={{ opacity: 0, y: 54, scale: 0.965 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, delay: index * 0.14, ease: easeOut }}
    >
      <div className="feature-card-blur" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-16 grid h-14 w-14 place-items-center rounded-lg border border-white/10 bg-white/[0.05] shadow-[0_0_32px_rgba(168,85,247,0.2)]">
          <Icon className="h-6 w-6 text-loopifi-violet" />
        </div>
        <div className="mt-auto">
          <h3 className="text-2xl font-semibold text-loopifi-cream">{title}</h3>
          <p className="mt-5 max-w-sm text-base leading-7 text-loopifi-muted">{description}</p>
        </div>
      </div>
    </motion.article>
  )
}

function FeatureCardsSection() {
  return (
    <section id="platform" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-14 max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={fadeUp}
        >
          <p className="text-sm font-semibold uppercase text-loopifi-violet">Platform</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-loopifi-cream sm:text-5xl md:text-6xl">
            Receipt-level growth intelligence, wrapped in campaign-ready workflows.
          </h2>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard {...feature} index={index} key={feature.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductMockup() {
  return (
    <motion.div
      className="relative mx-auto mt-16 max-w-6xl"
      initial={{ opacity: 0, y: 64, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.95, delay: 0.16, ease: easeOut }}
    >
      <div className="absolute -inset-x-4 top-12 h-40 rounded-[50%] bg-loopifi-violet/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#070708] p-3 shadow-[0_40px_140px_rgba(0,0,0,0.7)]">
        <div className="rounded-lg border border-white/[0.07] bg-black">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-loopifi-pink/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-loopifi-violet/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-loopifi-cyan/80" />
            </div>
            <div className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-loopifi-muted">
              Loopifi Command
            </div>
          </div>

          <div className="grid gap-4 p-4 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-4">
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-loopifi-muted">Live attribution</p>
                  <BarChart3 className="h-5 w-5 text-loopifi-violet" />
                </div>
                <p className="text-4xl font-semibold text-loopifi-cream">3.7x</p>
                <p className="mt-2 text-sm text-loopifi-muted">campaign ROI</p>
                <div className="mt-6 h-2 rounded-full bg-white/[0.06]">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-loopifi-violet via-loopifi-pink to-loopifi-cyan" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  [Store, 'Stores', '426'],
                  [ReceiptText, 'Receipts', '14.9k'],
                  [MapPinned, 'Areas', '18'],
                  [DatabaseZap, 'Segments', '72'],
                ].map(([Icon, label, value]) => {
                  const TileIcon = Icon as React.ElementType
                  return (
                    <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-4" key={label as string}>
                      <TileIcon className="mb-4 h-5 w-5 text-loopifi-cyan" />
                      <p className="text-xs text-loopifi-muted">{label as string}</p>
                      <p className="mt-1 text-xl font-semibold text-loopifi-cream">{value as string}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-lg border border-white/[0.08] bg-[#0a0a0c] p-5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-loopifi-muted">Receipt journey</p>
                  <p className="mt-1 text-xl font-semibold text-loopifi-cream">Buyer nurturing flow</p>
                </div>
                <ShieldCheck className="h-6 w-6 text-loopifi-violet" />
              </div>
              <div className="space-y-3">
                {[
                  ['Receipt scanned', 'User, SKU, store, area captured', '94%'],
                  ['Offer matched', 'Personalized incentive delivered', '78%'],
                  ['Repeat purchase', 'Remarketing loop activated', '42%'],
                ].map(([title, detail, progress]) => (
                  <div className="rounded-lg border border-white/[0.07] bg-black/35 p-4" key={title}>
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-loopifi-cream">{title}</p>
                        <p className="mt-1 text-sm text-loopifi-muted">{detail}</p>
                      </div>
                      <span className="text-sm font-semibold text-loopifi-cream">{progress}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-loopifi-violet to-loopifi-cyan"
                        style={{ width: progress }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ProductHeroSection() {
  return (
    <section id="solution" className="relative overflow-hidden border-y border-white/[0.06] px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
      <div className="section-glow bottom-0" />
      <div className="relative mx-auto max-w-7xl text-center">
        <motion.div
          className="inline-flex items-center gap-2 rounded-full border border-loopifi-violet/35 bg-loopifi-violet/10 px-4 py-2 text-sm font-medium text-loopifi-cream shadow-[0_0_42px_rgba(168,85,247,0.2)]"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <Sparkles className="h-4 w-4 text-loopifi-violet" />
          New — Say Hello to Loopifi.ai v2.0
        </motion.div>

        <motion.h2
          className="mx-auto mt-8 max-w-5xl text-5xl font-semibold leading-tight text-loopifi-cream sm:text-6xl md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 42, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.1, ease: easeOut }}
        >
          Turn receipts into returning{' '}
          <span className="font-serif italic text-loopifi-cream">customers</span>
        </motion.h2>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, delay: 0.24, ease: easeOut }}
        >
          <PremiumButton>Get Started for Free</PremiumButton>
        </motion.div>

        <ProductMockup />
      </div>
    </section>
  )
}

function TestimonialSection() {
  return (
    <section id="resources" className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-6xl text-center">
        <motion.blockquote
          className="text-4xl font-semibold leading-tight text-loopifi-cream sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: easeOut }}
        >
          “We solve the challenges faced by retail brands at the start of a marketing
          campaign.{' '}
          <span className="text-loopifi-muted/45">
            We deliver real, fast data and a superior customer experience.
          </span>
          ”
        </motion.blockquote>

        <motion.div
          className="mt-12 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
        >
          <div className="grid h-12 w-12 place-items-center rounded-full border border-loopifi-violet/40 bg-loopifi-violet/10 text-sm font-semibold text-loopifi-cream shadow-[0_0_30px_rgba(168,85,247,0.22)]">
            SN
          </div>
          <div className="text-left">
            <p className="font-semibold text-loopifi-cream">Son Nguyen (Luis)</p>
            <p className="text-sm text-loopifi-muted">Co-Founder & Head of Marketing</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

type Benefit =
  | {
      title: string
      icon: LucideIcon
      bullets: string[]
      body?: never
    }
  | {
      title: string
      icon: LucideIcon
      body: string
      bullets?: never
    }

const benefits: Benefit[] = [
  {
    title: 'See exactly what drives real sales',
    icon: ChartNoAxesCombined,
    bullets: [
      'Identify top-performing campaigns, stores, and areas',
      'Capture first-party purchase data from real buyers',
      'Track sales performance in real time',
    ],
  },
  {
    title: 'Make faster, data-driven decisions',
    icon: DatabaseZap,
    body: 'Reallocate budget to what actually works — while campaigns are still running',
  },
  {
    title: 'Turn marketing spend into measurable ROI',
    icon: CircleDollarSign,
    body: 'Connect each receipt scan to repeat purchase signals and keep the ROI loop visible.',
  },
]

function BenefitsSection() {
  return (
    <section id="price-list" className="relative overflow-hidden border-y border-white/[0.06] px-4 py-28 sm:px-6 lg:px-8 lg:py-36">
      <div className="section-glow top-10" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto mb-16 max-w-5xl text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: easeOut }}
        >
          <h2 className="text-4xl font-semibold leading-tight text-loopifi-cream sm:text-5xl md:text-6xl">
            The benefits for brands
            <span className="block text-loopifi-muted/45">when partnering with Loopifi</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.article
                className="benefit-card min-h-[360px] rounded-lg p-7"
                initial={{ opacity: 0, y: 46, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.32 }}
                transition={{ duration: 0.8, delay: index * 0.12, ease: easeOut }}
                key={benefit.title}
              >
                <div className="grid h-12 w-12 place-items-center rounded-lg border border-white/10 bg-white/[0.05]">
                  <Icon className="h-5 w-5 text-loopifi-violet" />
                </div>
                <h3 className="mt-10 text-2xl font-semibold leading-snug text-loopifi-cream">
                  {benefit.title}
                </h3>
                {Array.isArray(benefit.bullets) ? (
                  <ul className="mt-8 space-y-4 text-base leading-7 text-loopifi-muted">
                    {benefit.bullets.map((item) => (
                      <li className="flex gap-3" key={item}>
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-loopifi-violet shadow-[0_0_16px_rgba(168,85,247,0.9)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-8 text-lg leading-8 text-loopifi-muted">{benefit.body}</p>
                )}
                <div className="mt-10 h-px bg-gradient-to-r from-loopifi-violet/70 via-loopifi-pink/35 to-transparent" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FooterCta() {
  return (
    <footer id="pilot" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="footer-radiance" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: easeOut }}
        >
          <p className="text-sm font-semibold uppercase text-loopifi-violet">Loopifi.ai</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-loopifi-cream sm:text-5xl md:text-7xl">
            Ready to turn receipts into returning customers?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-loopifi-muted">
            Launch a focused pilot for FMCG and retail campaigns, then measure what moves
            real purchase behavior.
          </p>
          <div className="mt-10">
            <PremiumButton>Pilot now</PremiumButton>
          </div>
        </motion.div>

        <div className="mt-24 flex flex-col gap-8 border-t border-white/[0.08] pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-loopifi-cream">Loopifi.ai</p>
            <p className="mt-2 text-sm text-loopifi-muted">Invoices into measurable growth.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-loopifi-muted">
            {navItems.map((item) => (
              <a className="transition hover:text-loopifi-cream" href={`#${item.toLowerCase().replaceAll(' ', '-')}`} key={item}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-black font-sans text-loopifi-cream">
      <HeroSection />
      <AboutSection />
      <FeatureCardsSection />
      <ProductHeroSection />
      <TestimonialSection />
      <BenefitsSection />
      <FooterCta />
    </main>
  )
}

export default App
