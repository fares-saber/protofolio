import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../../hooks/useTheme';

const BackgroundPattern = () => {
  const { theme } = useTheme();

  if (theme === 'light') {
    return (
      <LightWrapper>
        <div className="grid-wrapper">
          <div className="grid-background" />
        </div>
      </LightWrapper>
    );
  }

  return (
    <DarkWrapper>
      <div className="container" />
    </DarkWrapper>
  );
}

const LightWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -2;
  pointer-events: none;

  .grid-wrapper {
    min-height: 100%;
    width: 100%;
    position: relative;
    background-color: var(--color-background);
  }

  .grid-background {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 0;
    background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px),
      linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
    background-size: 20px 30px;
    -webkit-mask-image: radial-gradient(
      ellipse 70% 60% at 50% 0%,
      #000 60%,
      transparent 100%
    );
    mask-image: radial-gradient(
      ellipse 70% 60% at 50% 0%,
      #000 60%,
      transparent 100%
    );
  }
`;

const DarkWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -2;
  pointer-events: none;

  .container {
    width: 100%;
    height: 100%;
    --color: #1e1e1e;
    background-color: var(--color-background);
    background-image: linear-gradient(
        0deg,
        transparent 24%,
        var(--color) 25%,
        var(--color) 26%,
        transparent 27%,
        transparent 74%,
        var(--color) 75%,
        var(--color) 76%,
        transparent 77%,
        transparent
      ),
      linear-gradient(
        90deg,
        transparent 24%,
        var(--color) 25%,
        var(--color) 26%,
        transparent 27%,
        transparent 74%,
        var(--color) 75%,
        var(--color) 76%,
        transparent 77%,
        transparent
      );
    background-size: 55px 55px;
  }
`;

export default BackgroundPattern;
