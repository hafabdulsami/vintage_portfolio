import { getExperience } from "../data/experience";

export function Experience({ language }) {
  const experience = getExperience(language);
  return (
    <section id="experience" className="scroll-mt-16 px-5 md:px-16 pt-14 pb-20 md:pt-24 md:pb-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-5">// {experience.label}</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight break-words mb-6">{experience.title}</h2>
          <p className="text-base md:text-xl text-neutral-300 leading-relaxed">{experience.intro}</p>
        </div>
        <ol className="border-t border-white/15">
          {experience.jobs.map((job, index) => (
            <li key={job.company} className="grid gap-5 md:gap-10 md:grid-cols-12 py-8 md:py-10 border-b border-white/15">
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-neutral-400 mb-3">0{index + 1} · {job.period}</p>
                <h3 className="text-xl md:text-2xl font-semibold leading-tight">{job.company}</h3>
                <p className="text-sm text-neutral-400 mt-2">{job.role}</p>
              </div>
              <div className="md:col-span-8">
                <p className="text-base md:text-lg leading-[1.7] text-neutral-200">{job.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map(tool => (
                    <span key={tool} className="rounded-full border border-white/15 px-3 py-1 text-xs font-mono text-neutral-300">{tool}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-14 mb-5 text-xs font-mono uppercase tracking-wider text-neutral-400">// {experience.extras}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <article className="border border-white/15 rounded-lg p-5 md:p-7">
            <h3 className="font-semibold text-lg mb-3">{experience.pos}</h3>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">{experience.posText}</p>
          </article>
          <article className="border border-white/15 rounded-lg p-5 md:p-7">
            <h3 className="font-semibold text-lg mb-3">{experience.ai}</h3>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">{experience.aiText}</p>
            <a className="inline-block mt-4 text-sm underline underline-offset-4 hover:text-neutral-300" href="https://github.com/tensorpass/aiconnect/pull/1148" target="_blank" rel="noreferrer">{experience.pr} ↗</a>
          </article>
        </div>
      </div>
    </section>
  );
}
