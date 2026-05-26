import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import { projects } from '../data/content.js';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Wrap = styled.section`
  width: 100%;
  padding: 120px 24px 96px;
  scroll-margin-top: ${({ theme }) => theme.layout.navHeight};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 96px 20px 64px;
  }
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 48px;
  animation: ${fadeUp} 0.6s ease both;
`;

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  margin: 0 0 12px;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 4.4vw, 3rem);
  margin: 0 0 12px;

  span {
    background: linear-gradient(120deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) =>
      theme.colors.accent});
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`;

const Lede = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 64ch;
  margin: 0;
  font-size: 1.05rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
`;

const Card = styled.a`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease,
    background 0.2s ease;
  animation: ${fadeUp} 0.5s ease both;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    background: ${({ theme }) => theme.colors.surfaceHover};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const CardHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CardTitle = styled.h3`
  font-size: 1.15rem;
  margin: 0;
`;

const Arrow = styled.span`
  color: ${({ theme }) => theme.colors.textSubtle};
  transition: color 0.2s ease, transform 0.2s ease;

  ${Card}:hover & {
    color: ${({ theme }) => theme.colors.primary};
    transform: translate(2px, -2px);
  }
`;

const Body = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.95rem;
  margin: 0;
  flex: 1;
`;

const Tags = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0;
  margin: 4px 0 0;
`;

const Tag = styled.li`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.primary};
  padding: 3px 8px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: rgba(239, 35, 60, 0.10);
  border: 1px solid rgba(239, 35, 60, 0.25);
`;

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 56px;
  padding: 10px 18px;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.9rem;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryHover};
    background: rgba(239, 35, 60, 0.06);
  }
`;

export default function ProjectsPage() {
  return (
    <Wrap>
      <Inner>
        <Header>
          <Eyebrow>Portfolio</Eyebrow>
          <Title>
            Things I&rsquo;ve <span>built</span>.
          </Title>
          <Lede>
            A selection of work — side projects, client builds, and the occasional experiment.
            Click through for code or live demos where available.
          </Lede>
        </Header>

        <Grid>
          {projects.map((p, i) => (
            <Card
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <CardHead>
                <CardTitle>{p.title}</CardTitle>
                <Arrow aria-hidden>↗</Arrow>
              </CardHead>
              <Body>{p.description}</Body>
              <Tags>
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </Tags>
            </Card>
          ))}
        </Grid>

        <Back to="/">← Back to home</Back>
      </Inner>
    </Wrap>
  );
}
