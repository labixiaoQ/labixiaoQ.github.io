"use client";

import { useEffect, useId, useRef } from "react";

type PaperFigureProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export function PaperFigure({ src, alt, title, width, height }: PaperFigureProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const titleId = useId();

  function restoreScroll() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  }

  useEffect(() => () => restoreScroll(), []);

  function open() {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }

  return (
    <>
      <button type="button" className="paper-figure-link" onClick={open} aria-label={`Enlarge figure: ${title}`} aria-haspopup="dialog">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </button>
      <dialog ref={dialog} className="paper-image-dialog" aria-labelledby={titleId} onClose={restoreScroll} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="paper-image-panel">
          <div className="paper-image-header">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="paper-image-close" onClick={() => dialog.current?.close()} aria-label="Close enlarged figure" autoFocus>×</button>
          </div>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        </div>
      </dialog>
      <figcaption><button type="button" className="paper-figure-caption" onClick={open} aria-haspopup="dialog">Enlarge architecture <span aria-hidden="true">⤢</span></button></figcaption>
    </>
  );
}
