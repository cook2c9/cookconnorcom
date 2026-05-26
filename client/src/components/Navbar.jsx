import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile, navLinks } from '../data/content.js';

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  height: ${({ theme }) => theme.layout.navHeight};
  display: flex;
  align-items: center;
  padding: 0 24px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  background: rgba(13, 13, 15, 0.55);
  border-bottom: 1px solid transparent;
  transition: background 0.25s ease, border-color 0.25s ease;

  ${({ $scrolled, theme }) =>
    $scrolled &&
    css`
      background: rgba(13, 13, 15, 0.85);
      border-bottom-color: ${theme.colors.border};
    `}
`;

const Inner = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.text};

  &:hover { color: ${({ theme }) => theme.colors.text}; }
`;

const BrandMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) =>
    theme.colors.primaryDeep});
  box-shadow: ${({ theme }) => theme.shadows.glow};
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 16px;
  }
`;

const navItemStyles = css`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.95rem;
  font-weight: 500;
  position: relative;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  font-family: inherit;

  &:hover { color: ${({ theme }) => theme.colors.text}; }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -6px;
    height: 2px;
    background: ${({ theme }) => theme.colors.primary};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.2s ease;
  }
  &:hover::after,
  &[data-active='true']::after {
    transform: scaleX(1);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: none;
  }
`;

const NavButton = styled.button`
  ${navItemStyles}
`;

const NavRouteLink = styled(Link)`
  ${navItemStyles}
`;

const ResumeBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
  border: 1px solid transparent;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
    color: #fff;
    transform: translateY(-1px);
  }
`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onHashClick = (id) => (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${id}`);
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <Bar $scrolled={scrolled}>
      <Inner>
        <Brand to="/" aria-label="Home">
          <BrandMark>{profile.initials}</BrandMark>
          <span>{profile.name}</span>
        </Brand>
        <Nav>
          {navLinks.map((l) =>
            l.kind === 'route' ? (
              <NavRouteLink
                key={l.label}
                to={l.to}
                data-active={location.pathname === l.to ? 'true' : 'false'}
              >
                {l.label}
              </NavRouteLink>
            ) : (
              <NavButton key={l.label} type="button" onClick={onHashClick(l.id)}>
                {l.label}
              </NavButton>
            )
          )}
          <ResumeBtn href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </ResumeBtn>
        </Nav>
      </Inner>
    </Bar>
  );
}
