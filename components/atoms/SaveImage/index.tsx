"use client";

import { MouseEvent, ReactNode } from "react";
import { toPng } from "html-to-image";

interface SaveImageProps {
  fileName: string;
  className?: string;
  children: ReactNode;
}

const SaveImage: React.FC<SaveImageProps> = ({ fileName, className, children }) => {
  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    const target = event.currentTarget.closest<HTMLElement>("[data-capture]");
    if (!target) return;

    target.dataset.capturing = "";
    const dataUrl = await toPng(target, {
      pixelRatio: 3,
      style: { transform: "none", margin: "0" },
      filter: (node) => !(node instanceof HTMLElement && "captureIgnore" in node.dataset),
    }).finally(() => delete target.dataset.capturing);

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = fileName;
    link.click();
  };

  return (
    <button type="button" data-capture-ignore onClick={handleClick} className={className}>
      {children}
    </button>
  );
};

export default SaveImage;
