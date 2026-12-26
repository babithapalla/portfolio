import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle2, FolderKanban, GraduationCap, Medal, Star } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { HandUnderline } from './SketchDecorations';
import { MiniGrowthBars, RadialGauge, SpotlightCard } from './MotionGraphics';

export function ProjectsEducationSection() {
  return (
    <>
      {/* PROJECTS & INTERNSHIPS */}
      <section id="projects" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">
            Projects &amp; Internships
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            Research and{' '}
            <span className="relative inline-block italic text-[var(--accent-rose)]">
              field foundations
              <HandUnderline className="mt-0.5" />
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {RESUME_DATA.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <SpotlightCard
                className="sketch-card sketch-card-hover h-full rounded-[1.75rem] p-6 sm:p-7"
                innerClassName="flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-rose-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-rose)]">
                      <FolderKanban className="h-3.5 w-3.5" />
                      {project.tag}
                    </span>
                    <span className="font-hand text-2xl font-bold text-[var(--ink-muted)]">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                    {project.organization}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-rose)]">{project.title}</p>

                  <ul className="mt-4 space-y-2.5 border-t border-dashed border-[var(--paper-border)] pt-4">
                    {project.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
                  <span>{project.badge}</span>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EDUCATION & ACHIEVEMENTS SPREAD */}
      <section id="education" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">
              Education
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Academic <span className="italic text-[var(--accent-rose)]">roots</span>
            </h2>

            <div className="mt-6 space-y-4">
              {RESUME_DATA.education.map((edu) => (
                <SpotlightCard key={edu.degree} className="sketch-card sketch-card-hover rounded-2xl p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--paper-border)] bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                      {edu.type === 'degree' ? (
                        <GraduationCap className="h-5 w-5" />
                      ) : (
                        <Star className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-[var(--paper-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-rose)]">
                        {edu.period}
                      </span>
                      <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--ink-muted)]">{edu.institution}</p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>

          {/* Achievements & Recognition Column with Live Animated Visual Gauges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">
              Achievements &amp; Interests
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Awards and{' '}
              <span className="relative inline-block italic text-[var(--accent-rose)]">
                standout milestones
                <HandUnderline className="mt-0.5" />
              </span>
            </h2>

            {/* Visual Highlight Graphics for 92% AED Share & +20% Category Growth */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sketch-card rounded-2xl p-4 text-[var(--ink-primary)]">
                <RadialGauge
                  percent={92}
                  displayValue="92%"
                  label="Predator Energy AED market share — regional leader"
                  colorClass="text-[var(--accent-rose)]"
                />
              </div>

              <div className="sketch-card rounded-2xl p-4 text-[var(--accent-rose)]">
                <MiniGrowthBars
                  bars={[35, 48, 60, 78, 96]}
                  highlightValue="+20% Growth"
                  label="Achieved despite a declining energy drink market"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {RESUME_DATA.achievements.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  className={idx === RESUME_DATA.achievements.length - 1 ? 'sm:col-span-2' : ''}
                >
                  <SpotlightCard className="sketch-card sketch-card-hover h-full rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                        {idx < 2 ? (
                          <Award className="h-[18px] w-[18px]" />
                        ) : (
                          <Medal className="h-[18px] w-[18px]" />
                        )}
                      </div>
                      <span className="rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-bg)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-rose)]">
                        {item.year ? `${item.year} · ${item.highlight}` : item.highlight}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
