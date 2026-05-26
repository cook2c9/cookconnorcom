import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import { experience } from '../data/content.js';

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

const Timeline = styled.ol`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Item = styled.li`
  position: relative;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surface};
  padding: 22px 24px;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  animation: ${fadeUp} 0.5s ease both;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
`;

const Role = styled.h3`
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;

  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Period = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textSubtle};
`;

const Bullets = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: ${({ theme }) => theme.colors.textMuted};

  li { margin: 4px 0; }
  li::marker {
    color: ${({ theme }) => theme.colors.primary};
  }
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

export default function ExperiencePage() {
  return (
    <Wrap>
      <Inner>
        <Header>
          <Eyebrow>Career</Eyebrow>
          <Title>
            Where I&rsquo;ve <span>been</span>.
          </Title>
          <Lede>
            A timeline of the roles, teams, and problems I&rsquo;ve worked on.
          </Lede>
        </Header>

        <Timeline>
          {experience.map((job, i) => (
            <Item
              key={`${job.role}-${job.company}`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Head>
                <Role>
                  {job.role} <span>@ {job.company}</span>
                </Role>
                <Period>{job.period}</Period>
              </Head>
              <Bullets>
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </Bullets>
            </Item>
          ))}
        </Timeline>

        <Back to="/">← Back to home</Back>
      </Inner>
    </Wrap>
  );
}
