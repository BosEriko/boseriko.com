"use client";

import { HTMLAttributes, MouseEvent, useRef } from "react";

type TiltProps = HTMLAttributes<HTMLDivElement> & { [key: `data-${string}`]: boolean | string };

const MAX_TILT = 12;

const Tilt: React.FC<TiltProps> = ({ className, children, ...rest }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    element.style.transform = `perspective(900px) rotateX(${(0.5 - y) * MAX_TILT}deg) rotateY(${(x - 0.5) * MAX_TILT}deg) scale(1.03)`;
    element.style.setProperty("--glare-x", `${x * 100}%`);
    element.style.setProperty("--glare-y", `${y * 100}%`);
    element.style.setProperty("--glare-opacity", "1");
  };

  const handleLeave = () => {
    const element = ref.current;
    if (!element) return;

    element.style.transform = "";
    element.style.setProperty("--glare-opacity", "0");
  };

  return (
    <div
      {...rest}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d] ${className ?? ""}`}
    >
      {children}
      <span
        aria-hidden="true"
        data-capture-ignore
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--glare-opacity, 0)",
          background:
            "radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgb(255 255 255 / 0.35), transparent 55%)",
        }}
      />
    </div>
  );
};

export default Tilt;
