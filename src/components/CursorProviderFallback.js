import React, { useEffect, useState } from "react";
import styled from "styled-components";
import "./CursorProviderFallback.css";

const CursorRing = styled.div`
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border: 2px solid ${(props) => props.color};
  border-radius: 100%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transition: all ${(props) => props.transitionTime}ms ease;
  transform: translate(-50%, -50%);
  opacity: ${(props) => (props.isHovered ? 0.5 : 1)};
  scale: ${(props) => (props.isHovered ? 1.5 : 1)};
`;

const CursorDot = styled.div`
  width: 4px;
  height: 4px;
  background: ${(props) => props.color};
  border-radius: 100%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transition: all ${(props) => props.transitionTime}ms ease;
  transform: translate(-50%, -50%);
  opacity: ${(props) => (props.isHovered ? 0.5 : 1)};
`;

const CursorProviderFallback = ({
  children,
  color = "#000000",
  ringSize = 25,
  transitionTime = 75,
}) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseEnter = (e) => {
      if (
        e.target.tagName === "A" ||
        e.target.tagName === "BUTTON" ||
        e.target.role === "button" ||
        e.target.tabIndex === 0
      ) {
        setIsHovered(true);
      }
    };

    const onMouseLeave = () => {
      setIsHovered(false);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseEnter);
    document.addEventListener("mouseout", onMouseLeave);

    // Add cursor-custom-active class to body
    document.body.classList.add("cursor-custom-active");

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseEnter);
      document.removeEventListener("mouseout", onMouseLeave);
      document.body.classList.remove("cursor-custom-active");
    };
  }, []);

  return (
    <>
      <CursorRing
        style={{ left: position.x, top: position.y }}
        color={color}
        size={ringSize}
        transitionTime={transitionTime}
        isHovered={isHovered}
      />
      <CursorDot
        style={{ left: position.x, top: position.y }}
        color={color}
        transitionTime={transitionTime}
        isHovered={isHovered}
      />
      {children}
    </>
  );
};

export default CursorProviderFallback;
