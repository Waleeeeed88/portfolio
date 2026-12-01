import {AppShell} from '@astryxdesign/core/AppShell';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {useClipboard} from '@astryxdesign/core/hooks';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Link} from '@astryxdesign/core/Link';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {useToast} from '@astryxdesign/core/Toast';
import {Token} from '@astryxdesign/core/Token';
import {TopNav} from '@astryxdesign/core/TopNav';
import {ArrowUp, Briefcase, ChevronDown, Copy, FileText, GraduationCap, Hammer, Handshake, Layers, Mail} from 'lucide-react';
import {Fragment, useState} from 'react';
import {
  siAngular,
  siDocker,
  siDotnet,
  siFlask,
  siGithubactions,
  siGnubash,
  siGoogle,
  siJavascript,
  siJenkins,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siLinux,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import {BRIDGE, DATA_WORK, EDUCATION, EMAIL, EXPERIENCE, LINKS, PROJECTS, RECEIPTS, RESUME, SKILLS} from './content';

const asset = (path: string) => import.meta.env.BASE_URL + path;

const SUGGESTIONS = [
  {label: 'What are you building now?', href: '#experience', icon: Briefcase},
  {label: 'Business or tech?', href: '#bridge', icon: Handshake},
  {label: 'Show me projects', href: '#projects', icon: Hammer},
  {label: 'What can you do?', href: '#skills', icon: Layers},
  {label: 'Where do you study?', href: '#education', icon: GraduationCap},
];

// "**30%**" in content strings → <strong>30%</strong>
function Rich({text}: {text: string}) {
  return (
    <>
      {text.split('**').map((part, k) => (k % 2 ? <strong key={k}>{part}</strong> : <Fragment key={k}>{part}</Fragment>))}
    </>
  );
}

function SectionHead({title, children}: {title: string; children?: React.ReactNode}) {
  return (
    <header className="sec-head">
      <Heading level={2} type="display-3">
        {title}
      </Heading>
      {children}
    </header>
  );
}

// Material 3 "expressive" style shapes: a circle with n soft lobes. amp 0 = circle.
function Shape({lobes, amp, color, className}: {lobes: number; amp: number; color: string; className: string}) {
  const d =
    Array.from({length: 180}, (_, k) => {
      const t = (k / 180) * Math.PI * 2;
      const r = 50 - amp + amp * Math.cos(lobes * t);
      return `${k ? 'L' : 'M'}${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`;
    }).join('') + 'Z';
  return (
    <svg className={`shape ${className}`} viewBox="0 0 100 100" aria-hidden>
      <path d={d} fill={color} />
    </svg>
  );
}

// Every role visible as a row; open as many as you like. An open role's header sticks while you scroll it.
function Experience() {
  return (
    <section id="experience" className="block side-r">
      <SectionHead title="Experience">
        <span className="scribble">tap a role to open it ↓</span>
      </SectionHead>

      <VStack gap={2} className="roles">
        {EXPERIENCE.map((role, k) => (
          <details key={role.company} className="role" open={k === 0}>
            <summary>
              <img className="logo logo-lg" src={asset(role.logo)} alt={role.logoAlt} />
              <span className="role-head">
                <span className="role-title">{role.title}</span>
                <span className="role-org">{role.org}</span>
              </span>
              <span className="scribble role-note" aria-hidden>
                {role.note}
              </span>
              <span className="mono dim role-when">
                {role.range}
              </span>
              <ChevronDown className="role-chev" size={20} aria-hidden />
            </summary>

            <article className="run">
              <VStack gap={4} className="run-main">
                <Text as="p" display="block" color="secondary" className="measure">
                  {role.summary}
                </Text>
                <ul className="run-lines">
                  {role.highlights.map(h => (
                    <li key={h}>
                      <Rich text={h} />
                    </li>
                  ))}
                </ul>
              </VStack>

              <aside className="run-side">
                <dl className="impact">
                  {role.impact.map(m => (
                    <div key={m.label}>
                      <dt>{m.value}</dt>
                      <dd>{m.label}</dd>
                    </div>
                  ))}
                </dl>
                <HStack gap={1} wrap="wrap">
                  {role.tags.map(t => (
                    <Token key={t} label={t} size="sm" />
                  ))}
                </HStack>
              </aside>
            </article>
          </details>
        ))}
      </VStack>
    </section>
  );
}

// Business need on the left, what got built on the right.
function Bridge() {
  return (
    <section id="bridge" className="block">
      <SectionHead title="Between the business and the build" />
      <Text as="p" display="block" color="secondary" className="measure bridge-lede">
        Most places I've worked, the hard part wasn't the code. It was sitting with analysts, PMs and risk teams,
        working out what they actually needed, writing that down as requirements, then building it. I'm just as
        comfortable on the data side.
      </Text>
      <span className="scribble bridge-note" aria-hidden>
        the part nobody puts in a job title
      </span>
      <ul className="bridge">
        {BRIDGE.map(b => (
          <li key={b.built}>
            <span className="bridge-need">
              <strong>{b.who}</strong> {b.need}
            </span>
            <span className="bridge-arrow" aria-hidden />
            <span className="bridge-built">
              {b.built}
              <span className="mono dim bridge-where">{b.where}</span>
            </span>
          </li>
        ))}
      </ul>
      <HStack gap={2} wrap="wrap" vAlign="center" className="data-row">
        <span className="mono dim">data, too:</span>
        {DATA_WORK.map(d => (
          <span key={d} className="data-chip">
            {d}
          </span>
        ))}
      </HStack>
    </section>
  );
}

// Brand marks from simple-icons; anything it doesn't carry (Microsoft, OpenAI, AWS, concepts) goes without.
const LOGOS: Record<string, SimpleIcon> = {
  Python: siPython,
  Java: siOpenjdk,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  SQL: siPostgresql,
  Bash: siGnubash,
  'Google ADK': siGoogle,
  LangGraph: siLanggraph,
  MCP: siModelcontextprotocol,
  RAG: siLangchain,
  Kubernetes: siKubernetes,
  Docker: siDocker,
  Linux: siLinux,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  'GitHub Actions': siGithubactions,
  Jenkins: siJenkins,
  'Spring Boot': siSpringboot,
  'Node.js': siNodedotjs,
  Flask: siFlask,
  'ASP.NET Core': siDotnet,
  'C#': siDotnet,
  React: siReact,
  'Next.js': siNextdotjs,
  Angular: siAngular,
};

function Logo({name}: {name: string}) {
  const icon = LOGOS[name];
  if (!icon) return null;
  return (
    <svg className="inline-logo" viewBox="0 0 24 24" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

// One line per job the tools do; logos sit inside the sentence. Words with receipts are pressable.
function Skills() {
  const [pick, setPick] = useState('Python');
  const receipts = RECEIPTS[pick] ?? [];

  return (
    <section id="skills" className="block side-r">
      <Shape lobes={4} amp={9} color="#F2B8B5" className="s-skills" />
      <SectionHead title="Skills" />
      <VStack gap={2} className="skills">
        <VStack gap={4} className="skills-prose">
          {SKILLS.map(group => (
            <p key={group.lead} className="skill-line">
              <span className="skills-lead">{group.lead} </span>
              {group.items.map((item, k) => {
                const last = k === group.items.length - 1;
                const word = (
                  <>
                    <Logo name={item} />
                    {item}
                  </>
                );
                return (
                  <Fragment key={item}>
                    {last && k > 0 && 'and '}
                    <span className="nowrap">
                      {RECEIPTS[item] ? (
                        <button className="skill" aria-pressed={pick === item} onClick={() => setPick(item)}>
                          {word}
                        </button>
                      ) : (
                        <span className="skill-plain">{word}</span>
                      )}
                      {last ? '.' : k < group.items.length - 2 ? ',' : ''}
                    </span>{' '}
                  </Fragment>
                );
              })}
            </p>
          ))}
        </VStack>
        <span className="scribble skills-hint">psst, the blue ones are clickable</span>

        <aside className="receipt" aria-live="polite">
          <span className="mono dim">where I used {pick}</span>
          <ul key={pick}>
            {receipts.map(([where, what], k) => (
              <li key={where + what} style={{'--k': k} as React.CSSProperties}>
                <span className="receipt-where">{where}</span>
                <span className="receipt-what">{what}</span>
              </li>
            ))}
          </ul>
        </aside>
      </VStack>
    </section>
  );
}

export function App() {
  const toast = useToast();
  const {copy} = useClipboard();

  const copyEmail = async () => {
    await copy(EMAIL);
    toast({body: 'Email copied', uniqueID: 'copy-email'});
  };

  return (
    <AppShell
      height="auto"
      variant="surface"
      contentPadding={6}
      topNav={
        <TopNav
          label="Main navigation"
          heading={
            <a href="#intro" aria-label="Back to top">
              <img src={asset('mw-logo.png')} alt="" className="nav-logo" />
            </a>
          }
          endContent={
            <Button
              variant="secondary"
              label="Resume"
              icon={<Icon icon={FileText} />}
              href={asset(RESUME)}
              target="_blank"
              className="pill"
            />
          }
        />
      }>
      <VStack className="page">
        <section id="intro" className="hero block">
          <Shape lobes={9} amp={4} color="#A8C7FA" className="s-hero" />
          <Shape lobes={0} amp={0} color="#FDD663" className="s-dot" />
          <VStack gap={6}>
            <Heading level={1} type="display-1" className="hero-title">
              Hi, I am Walid.
              <br />I love designing and building products.
            </Heading>

            <a className="prompt" href={`mailto:${EMAIL}`}>
              <span className="prompt-text">Say hi <span className="dim">{EMAIL}</span></span>
              <span className="prompt-run mono" aria-hidden>
                Run <ArrowUp size={16} />
              </span>
            </a>

            <HStack gap={2} wrap="wrap">
              {SUGGESTIONS.map(s => (
                <a key={s.href} href={s.href} className="chip">
                  <s.icon size={16} />
                  {s.label}
                </a>
              ))}
            </HStack>
          </VStack>
        </section>

        <Experience />

        <Bridge />

        <section id="projects" className="block">
          <Shape lobes={6} amp={6} color="#6DD58C" className="s-projects" />
          <SectionHead title="Projects" />
          <ol className="works">
            {PROJECTS.map(p => (
              <li key={p.title} className="work">
                <img src={asset(p.image)} alt={p.imageAlt} className="work-img" />
                <VStack gap={2}>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Heading level={3}>{p.title}</Heading>
                    {p.isLive && <span className="live mono">live</span>}
                    {p.note && (
                      <span className="scribble" aria-hidden>
                        {p.note}
                      </span>
                    )}
                  </HStack>
                  <Text as="p" display="block" color="secondary" className="measure">
                    {p.summary}
                  </Text>
                  <HStack gap={3} wrap="wrap">
                    {p.tags.map(t => (
                      <span key={t} className="mono dim">
                        {t}
                      </span>
                    ))}
                  </HStack>
                </VStack>
                <VStack gap={1} className="work-links">
                  {p.links.map(link => (
                    <Link key={link.href} href={link.href} isExternalLink isStandalone>
                      {link.label}
                    </Link>
                  ))}
                </VStack>
              </li>
            ))}
          </ol>
        </section>

        <Skills />

        <section id="education" className="block">
          <SectionHead title="Education">
            <span className="scribble">class of '28</span>
          </SectionHead>
          <dl className="rows">
            <div className="row">
              <dt className="mono dim">{EDUCATION.range}</dt>
              <dd>
                <VStack gap={3}>
                  <HStack gap={3} vAlign="center">
                    <img className="logo" src={asset(EDUCATION.logo)} alt={EDUCATION.logoAlt} />
                    <VStack gap={0.5}>
                      <Text weight="semibold">{EDUCATION.title}</Text>
                      <Text type="supporting">{EDUCATION.org}</Text>
                    </VStack>
                  </HStack>
                  <HStack gap={3} wrap="wrap">
                    {EDUCATION.tags.map(t => (
                      <span key={t} className="mono dim">
                        {t}
                      </span>
                    ))}
                  </HStack>
                </VStack>
              </dd>
            </div>
          </dl>
        </section>

        <section id="contact" className="block contact side-r">
          <Shape lobes={4} amp={14} color="#A8C7FA" className="s-contact" />
          <Heading level={2} type="display-2">
            Got something hard to ship?
          </Heading>
          <Text as="p" display="block" color="secondary">
            Open to new grad roles and interesting problems.
          </Text>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Button
              variant="primary"
              size="lg"
              label={EMAIL}
              icon={<Icon icon={Mail} />}
              href={`mailto:${EMAIL}`}
              className="pill"
            />
            <IconButton
              variant="ghost"
              label="Copy email address"
              tooltip="Copy"
              icon={<Icon icon={Copy} />}
              clickAction={copyEmail}
            />
          </HStack>
          <span className="scribble">go on, say hi ↑</span>
          <HStack gap={5} wrap="wrap">
            {LINKS.map(link => (
              <Link key={link.href} href={link.href} isExternalLink isStandalone>
                {link.label}
              </Link>
            ))}
            <Link href={asset(RESUME)} isExternalLink isStandalone>
              Resume
            </Link>
          </HStack>
        </section>

      </VStack>
    </AppShell>
  );
}
