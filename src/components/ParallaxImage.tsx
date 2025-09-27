"use client";

import clsx from "clsx";
import React, { useEffect, useRef } from "react";
import Image from "next/image";

const ParallaxImage = ({ forgroundImage, backgroundImage, className }) => {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const forgroundRef = useRef<HTMLDivElement>(null);

  const targetPosition = useRef({ x: 0, y: 0 });
  const currentPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let frameId: number;

    function onMouseMove(event: MouseEvent) {
      const { innerWidth, innerHeight } = window;
      const xPercent = (event.clientX / innerWidth - 0.5) * 2;
      const yPercent = (event.clientY / innerHeight - 0.5) * 2;

      targetPosition.current = {
        x: xPercent * -20,
        y: yPercent * -20,
      };
    }

    function animationFrame() {
      const { x: targetX, y: targetY } = targetPosition.current;
      const { x: currentX, y: currentY } = currentPosition.current;

      // Smooth interpolation
      const newX = currentX + (targetX - currentX) * 0.1;
      const newY = currentY + (targetY - currentY) * 0.1;

      currentPosition.current = { x: newX, y: newY };

      if (backgroundRef.current) {
        backgroundRef.current.style.transform = `translate(${newX}px, ${newY}px)`;
      }
      if (forgroundRef.current) {
        forgroundRef.current.style.transform = `translate(${newX * 2.5}px, ${
          newY * 2.5
        }px)`;
      }

      frameId = requestAnimationFrame(animationFrame);
    }

    window.addEventListener("mousemove", onMouseMove);
    frameId = requestAnimationFrame(animationFrame);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className={clsx("grid grid-cols-1 place-items-center", className)}>
      <div
        ref={backgroundRef}
        className="col-start-1 row-start-1 transition-transform"
      >
        <Image
          src={backgroundImage}
          alt="background"
          width={500}
          height={281}
          className="w-11/12"
          style={{ height: "auto" }}
        />
      </div>
      <div
        ref={forgroundRef}
        className="col-start-1 row-start-1 transition-transform"
      >
        <Image
          src={forgroundImage}
          alt="foreground"
          width={667}
          height={500}
          className="h-full max-h-[500px] w-auto"
          style={{ width: "auto" }}
        />
      </div>
    </div>
  );
};

export default ParallaxImage;
