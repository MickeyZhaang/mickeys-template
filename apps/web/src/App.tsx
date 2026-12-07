import styled, { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export function App() {
  return (
    <Page>
      <GlobalStyle />
      <Card>
        <Eyebrow>MICKEY'S TEMPLATE</Eyebrow>
        <Title>Ready to build.</Title>
        <Description>
          React, TypeScript, Vite, and a clean boundary for the API.
        </Description>
      </Card>
    </Page>
  );
}

const GlobalStyle = createGlobalStyle`
  :root {
    color: ${theme.color.text};
    background: ${theme.color.canvas};
    font-family: ${theme.font.sans};
    font-synthesis: none;
    text-rendering: optimizeLegibility;
  }

  * {
    box-sizing: border-box;
  }

  body {
    min-width: 320px;
    margin: 0;
  }
`;

const Page = styled.main`
  display: grid;
  min-height: 100vh;
  padding: ${theme.space.xl};
  background: ${theme.color.canvas};
  place-items: center;
`;

const Card = styled.section`
  display: grid;
  width: min(100%, 36rem);
  gap: ${theme.space.md};
  padding: ${theme.space.xxl};
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius};
  background: ${theme.color.surface};
`;

const Eyebrow = styled.span`
  color: ${theme.color.accent};
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 8vw, 4rem);
  letter-spacing: -0.04em;
`;

const Description = styled.p`
  margin: 0;
  color: ${theme.color.textMuted};
  font-size: 1rem;
  line-height: 1.5;
`;
