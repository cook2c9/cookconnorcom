import styled, { css } from 'styled-components';

const SectionWrap = styled.section`
  width: 100%;
  padding: 96px 24px;
  scroll-margin-top: ${({ theme }) => theme.layout.navHeight};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 64px 20px;
  }
`;

const Inner = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;

  ${({ $centered }) =>
    $centered &&
    css`
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    `}
`;

const Eyebrow = styled.p`
  font-family: ${({ theme }) => theme.fonts.mono};
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.primary};
  margin: 0 0 12px;
`;

const Title = styled.h2`
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 8px;
`;

const Lede = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 64ch;
  margin: 0 0 40px;
`;

export default function Section({ id, eyebrow, title, lede, centered = false, children }) {
  return (
    <SectionWrap id={id}>
      <Inner $centered={centered}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        {title && <Title>{title}</Title>}
        {lede && <Lede>{lede}</Lede>}
        {children}
      </Inner>
    </SectionWrap>
  );
}
