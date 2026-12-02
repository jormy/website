import styles from "@/components/gradientCard/GradientCard.module.css";
import clsx from "clsx";
import React, { useEffect, useRef } from "react";

export default function GradientCard({
  children,
  className,
  contentClassName,
  style,
}: {
  children?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      cardRef.current.style.setProperty("--mouse-x", `${x}px`);
      cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    const throttledMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => handleMouseMove(e));
    };

    document.body.addEventListener("mousemove", throttledMouseMove);

    return () => {
      document.body.removeEventListener("mousemove", throttledMouseMove);
    };
  }, []);

  return (
    <>
      <div
        ref={cardRef}
        className={clsx(
          styles["card"],
          "from-black-800/70 to-black-900/30 text-black-300 flex h-full min-w-0 items-center justify-center rounded-lg bg-linear-to-b backdrop-blur-xs",
          className,
        )}
      >
        <div className={styles["card-border"]}></div>
        <div
          className={clsx(
            styles["card-content"],
            "bg-black-950/95 relative isolate min-w-0 rounded-[inherit] px-4 py-3",
            contentClassName,
          )}
          style={style}
        >
          {children}
        </div>
      </div>
    </>
  );
}
