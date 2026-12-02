import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, DoorOpen, Handshake, Lightbulb, Sprout, Target, Telescope, Users } from "lucide-react";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description: "Every opportunity begins with an open door. Learn about OpenDoor's story, mission, and vision.",
};

const PILLARS = [
  { icon: Users, title: "Peer mentorship", body: "Learn from students who have already walked the path you're on." },
  { icon: Handshake, title: "Meaningful connections", body: "Meet people you might never have crossed paths with in class." },
  { icon: Sprout, title: "Personal growth", body: "Build the skills, confidence, and direction to reach your goals." },
];

const BTN =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy";

const FOCUS = [
  { icon: Target, label: "Academic success" },
  { icon: Compass, label: "Career interests" },
  { icon: Telescope, label: "Leadership skills" },
  { icon: Lightbulb, label: "Starting your own projects" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky blur-3xl" />
        <Container className="relative py-20 text-center sm:py-28">
          <p className="animate-fade-up text-sm font-medium text-teal-600">About Us</p>
          <h1 className="mx-auto mt-4 max-w-3xl animate-fade-up text-4xl font-semibold leading-[1.1] tracking-tight text-navy [animation-delay:80ms] sm:text-6xl">
            Every Opportunity Begins With an <span className="text-teal">Open Door.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-ink-muted [animation-delay:160ms]">
            At OpenDoor, we believe that success should not depend on who you already know, but on who you have the opportunity to
            connect with.
          </p>
        </Container>
      </section>

      {/* ── Our Story ────────────────────────────────────────────────────── */}
      <section className="py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-medium text-teal-600">Our Story</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">Founded on a simple observation.</h2>
            <div className="mt-8 hidden h-40 w-40 items-center justify-center rounded-3xl bg-navy text-teal shadow-lift lg:flex">
              <DoorOpen className="h-16 w-16" strokeWidth={1.4} aria-hidden />
            </div>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted">
            <p>
              OpenDoor was founded on a simple observation: schools are filled with talented students, yet many struggle to find the
              right guidance, connections, and opportunities to achieve their goals.
            </p>
            <blockquote className="border-l-4 border-teal py-1 pl-6 text-xl font-medium leading-relaxed text-navy sm:text-2xl">
              We realized that some of the most valuable resources are already around us — our peers.
            </blockquote>
            <p>
              Students who have overcome challenges, achieved their goals, and gained meaningful experiences have knowledge worth
              sharing.
            </p>
            <p className="font-medium text-navy">OpenDoor was created to make that knowledge more accessible.</p>
          </div>
        </Container>
      </section>

      {/* ── Mission & Vision ─────────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-3xl border border-line bg-paper p-8 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-white">
              <Target className="h-6 w-6" aria-hidden />
            </span>
            <p className="mt-6 text-sm font-medium text-teal-600">Our Mission</p>
            <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-navy sm:text-3xl">
              Our mission is to empower students by making peer mentorship, meaningful connections, and personal growth accessible
              to everyone.
            </h2>
            <p className="mt-5 leading-relaxed text-ink-muted">
              Whether students are pursuing academic success, exploring career interests, developing leadership skills, or starting
              their own projects, OpenDoor helps them connect with peers who can guide, inspire, and support them.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {FOCUS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm text-navy">
                  <Icon className="h-4 w-4 shrink-0 text-teal" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-teal">
              <Telescope className="h-6 w-6" aria-hidden />
            </span>
            <p className="relative mt-6 text-sm font-medium text-teal">Our Vision</p>
            <h2 className="relative mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              Starting at The Village School in Houston, our vision is to build a connected student community that extends beyond
              individual classrooms and eventually beyond school boundaries.
            </h2>
            <p className="relative mt-5 leading-relaxed text-white/70">
              We envision a future where every student has the opportunity to learn from others, share their experiences, and
              unlock their full potential.
            </p>
            <ol className="relative mt-auto flex flex-wrap items-center gap-2 pt-8 text-xs text-white/70" aria-label="Where we're headed">
              {["The Village School", "More schools", "Universities & beyond"].map((step, i, arr) => (
                <li key={step} className="flex items-center gap-2">
                  <span className={i === 0 ? "rounded-full bg-teal px-3 py-1 font-medium text-white" : "rounded-full border border-white/20 px-3 py-1"}>
                    {step}
                  </span>
                  {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-white/40" aria-hidden />}
                </li>
              ))}
            </ol>
          </article>
        </Container>
      </section>

      {/* ── What we make accessible ──────────────────────────────────────── */}
      <section className="py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky text-navy">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Closing tagline ──────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-navy-600 to-teal px-6 py-16 text-center text-white sm:px-12">
          <p className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Open a door. Make a connection. Create an opportunity.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/mentors" className={`${BTN} bg-white text-navy hover:bg-sky`}>
              Find a Mentor <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/become-a-mentor" className={`${BTN} border border-white/30 text-white hover:bg-white/10`}>
              Become a Mentor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
