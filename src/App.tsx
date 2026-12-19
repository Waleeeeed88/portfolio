import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChevronDown} from 'lucide-react';
import {Fragment} from 'react';
import {BIO, EDUCATION, EMAIL, EXPERIENCE, INTERESTS, LINKS, NAME, PROJECTS, RESUME, SKILLS} from './content';

const asset = (path: string) => import.meta.env.BASE_URL + path;

const NAV = [
  {label: 'Experience', href: '#experience'},
  {label: 'Projects', href: '#projects'},
  {label: 'Skills', href: '#skills'},
  {label: 'Education', href: '#education'},
  {label: 'Interests', href: '#interests'},
];

function Rich({text}: {text: string}) {
  return (
    <>
      {text.split('**').map((part, idx) => (idx % 2 ? <strong key={idx}>{part}</strong> : <Fragment key={idx}>{part}</Fragment>))}
    </>
  );
}

export function App() {
  return (
    <VStack as="main" className="page-wrap" gap={8}>
      <VStack as="header" gap={4}>
        <HStack as="nav" aria-label="Sections" gap={4} wrap="wrap">
          {NAV.map(item => (
            <Link key={item.href} href={item.href} color="secondary" isStandalone>
              {item.label}
            </Link>
          ))}
        </HStack>

        <VStack gap={2}>
          <Heading level={1} className="hero-name">
            {NAME}
          </Heading>
          <Text as="p" display="block" color="secondary">
            {BIO}
          </Text>
        </VStack>

        <HStack as="nav" aria-label="Links" gap={4} wrap="wrap">
          <Link href={`mailto:${EMAIL}`} hasUnderline isStandalone>
            {EMAIL}
          </Link>
          {LINKS.map(link => (
            <Link key={link.href} href={link.href} hasUnderline isExternalLink isStandalone>
              {link.label}
            </Link>
          ))}
          <Link href={asset(RESUME)} hasUnderline isExternalLink isStandalone>
            Resume
          </Link>
        </HStack>
      </VStack>

      <VStack as="section" id="experience" aria-labelledby="experience-heading" gap={3} className="portfolio-section">
        <Heading id="experience-heading" level={2} className="section-heading">
          Experience
        </Heading>
        <VStack gap={2}>
          {EXPERIENCE.map(role => (
            <details key={role.company} className="role-details">
              <summary className="role-summary">
                <span className="role-summary-top">
                  <span className="role-summary-left">
                    <img
                      src={asset(role.logo)}
                      alt={role.logoAlt}
                      className={role.logoShape === 'square' ? 'org-logo org-logo-square' : 'org-logo'}
                    />
                    <span className="role-title">{role.title}</span>
                  </span>
                  <span className="role-summary-right">
                    <span className="date-text">{role.range}</span>
                    <span className="role-chevron" aria-hidden>
                      <ChevronDown size={18} strokeWidth={1.75} />
                    </span>
                  </span>
                </span>
                <span className="role-meta">
                  {role.org}, {role.where}
                </span>
              </summary>

              <div className="role-body">
                <Text as="p" display="block">
                  {role.summary}
                </Text>
                <List listStyle="disc" density="compact" edge="flush">
                  {role.highlights.map(item => (
                    <ListItem
                      key={item}
                      label={
                        <Text display="block" color="secondary">
                          <Rich text={item} />
                        </Text>
                      }
                    />
                  ))}
                </List>
              </div>
            </details>
          ))}
        </VStack>
      </VStack>

      <VStack as="section" id="projects" aria-labelledby="projects-heading" gap={5} className="portfolio-section">
        <Heading id="projects-heading" level={2} className="section-heading">
          Projects
        </Heading>
        {PROJECTS.map(project => (
          <VStack key={project.title} as="article" gap={1}>
            <HStack justify="between" align="center" gap={3} wrap="wrap">
              <HStack align="center" gap={2} wrap="wrap">
                <Heading level={3} className="role-title">
                  {project.title}
                </Heading>
                {project.isLive && <span className="live-tag">(live)</span>}
              </HStack>
              <HStack gap={3} wrap="wrap">
                {project.links.map(link => (
                  <Link key={link.href} href={link.href} hasUnderline isExternalLink isStandalone>
                    {link.label}
                  </Link>
                ))}
              </HStack>
            </HStack>
            <Text as="p" display="block" color="secondary">
              <Rich text={project.summary} />
            </Text>
            <Text type="supporting" display="block">
              {project.stack}
            </Text>
          </VStack>
        ))}
      </VStack>

      <VStack as="section" id="skills" aria-labelledby="skills-heading" gap={3} className="portfolio-section">
        <Heading id="skills-heading" level={2} className="section-heading">
          Skills
        </Heading>
        <div className="skills-list">
          {SKILLS.map(group => (
            <p key={group.category} className="skills-row">
              <strong>{group.category}:</strong> {group.items}
            </p>
          ))}
        </div>
      </VStack>

      <VStack as="section" id="education" aria-labelledby="education-heading" gap={2} className="portfolio-section">
        <Heading id="education-heading" level={2} className="section-heading">
          Education
        </Heading>
        <HStack justify="between" align="center" gap={3} wrap="wrap">
          <HStack align="center" gap={3}>
            <img src={asset(EDUCATION.logo)} alt={EDUCATION.logoAlt} className="org-logo org-logo-square" />
            <Heading level={3} className="role-title">
              {EDUCATION.degree}
            </Heading>
          </HStack>
          <span className="date-text">{EDUCATION.range}</span>
        </HStack>
        <Text display="block" color="secondary">
          {EDUCATION.school}
        </Text>
        <Text type="supporting" display="block">
          Coursework: {EDUCATION.coursework}
        </Text>
      </VStack>

      <VStack as="section" id="interests" aria-labelledby="interests-heading" gap={2} className="portfolio-section">
        <Heading id="interests-heading" level={2} className="section-heading">
          Interests
        </Heading>
        <Text as="p" display="block" color="secondary">
          {INTERESTS.join(', ')}
        </Text>
      </VStack>

      <HStack as="footer" justify="between" align="center" gap={3} wrap="wrap" paddingBlockStart={3}>
        <Text type="supporting">{NAME}</Text>
        <HStack gap={4} wrap="wrap">
          <Link href={`mailto:${EMAIL}`} hasUnderline isStandalone>
            Email
          </Link>
          {LINKS.map(link => (
            <Link key={link.href} href={link.href} hasUnderline isExternalLink isStandalone>
              {link.label}
            </Link>
          ))}
          <Link href={asset(RESUME)} hasUnderline isExternalLink isStandalone>
            Resume
          </Link>
        </HStack>
      </HStack>
    </VStack>
  );
}
