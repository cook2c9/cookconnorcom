import styled from 'styled-components';
import Section from './Section.jsx';
import { about, skills } from '../data/content.js';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 40px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Prose = styled.div`
  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 1.05rem;
    line-height: 1.75;
  }
  p + p { margin-top: 1em; }
`;

const Card = styled.aside`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: linear-gradient(180deg, ${({ theme }) => theme.colors.surface}, ${({ theme }) =>
    theme.colors.bgElevated});
  padding: 24px;
`;

const Heading = styled.h3`
  font-size: 0.85rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textSubtle};
  margin-bottom: 14px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  &:first-of-type { border-top: 0; }
`;

const RowLabel = styled.span`
  color: ${({ theme }) => theme.colors.textSubtle};
  font-size: 0.85rem;
`;

const RowValue = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const SkillList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 24px 0 0;
`;

const Skill = styled.li`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.78rem;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textMuted};
  background: rgba(255, 255, 255, 0.02);
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="01 / About"
      title="A bit about me"
    >
      <Grid>
        <Prose>
          {about.blurb.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <SkillList aria-label="Skills">
            {skills.map((s) => (
              <Skill key={s}>{s}</Skill>
            ))}
          </SkillList>
        </Prose>
        <Card>
          <Heading>At a glance</Heading>
          {about.highlights.map((h) => (
            <Row key={h.label}>
              <RowLabel>{h.label}</RowLabel>
              <RowValue>{h.value}</RowValue>
            </Row>
          ))}
        </Card>
      </Grid>
    </Section>
  );
}
