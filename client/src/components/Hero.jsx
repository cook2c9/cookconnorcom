import styled, { keyframes } from 'styled-components';
import { profile } from '../data/content.js';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Wrap = styled.section`
  position: relative;
  padding: 120px 24px 96px;
  scroll-margin-top: ${({ theme }) => theme.layout.navHeight};
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 80px 20px 64px;
  }
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Heading = styled.h1`
  font-size: clamp(2.4rem, 6vw, 4.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.text};
  animation: ${fadeUp} 0.7s 0.05s ease both;
`;

const Accent = styled.span`
  background: linear-gradient(120deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) =>
    theme.colors.accent});
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

const RoleLine = styled.p`
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 14px 0 0;
  animation: ${fadeUp} 0.7s 0.12s ease both;

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
`;

const Tagline = styled.p`
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 60ch;
  margin-top: 22px;
  animation: ${fadeUp} 0.7s 0.18s ease both;
`;

const CTARow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 32px;
  animation: ${fadeUp} 0.7s 0.24s ease both;
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-weight: 600;
  border: 1px solid transparent;
  transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
    color: #fff;
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }
`;

const GhostBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 600;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primaryHover};
    background: rgba(239, 35, 60, 0.06);
  }
`;

const Glow = styled.div`
  position: absolute;
  pointer-events: none;
  top: -120px;
  right: -120px;
  width: 480px;
  height: 480px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(239, 35, 60, 0.22), transparent 70%);
  filter: blur(12px);
`;

export default function Hero() {
  return (
    <Wrap id="top">
      <Glow />
      <Inner>
        <Heading>
          Hi, I&rsquo;m <Accent>{profile.name}</Accent>.
        </Heading>
        <RoleLine>
          <strong>{profile.role}</strong> based in {profile.location}.
        </RoleLine>
        <Tagline>{profile.tagline}</Tagline>
        <CTARow>
          <PrimaryBtn href="#contact">Get in touch</PrimaryBtn>
          <GhostBtn href={profile.resumeUrl} target="_blank" rel="noreferrer">
            View resume
          </GhostBtn>
        </CTARow>
      </Inner>
    </Wrap>
  );
}
