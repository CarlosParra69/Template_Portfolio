// Flechas y puntos nativos de CSS (Chrome y Edge). Van en un <style> porque el procesador de CSS
// de la compilación aún no reconoce estos pseudoelementos y avisa de un error.
const css = `
.gallery {
  scroll-marker-group: after;
}

.gallery::scroll-marker-group {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
}

.gallery > li::scroll-marker {
  content: "" / attr(data-label);
  width: 1.75rem;
  height: 0.5rem;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.25);
  cursor: pointer;
}

.gallery > li::scroll-marker:target-current {
  background: var(--color-red);
}

.gallery > li::scroll-marker:focus-visible {
  outline: 2px solid var(--color-rose);
  outline-offset: 3px;
}

@media (pointer: fine) {
  .gallery::scroll-button(*) {
    position: absolute;
    top: calc(50% - 0.75rem);
    z-index: 1;
    width: 2.75rem;
    height: 2.75rem;
    translate: 0 -50%;
    border: 1px solid rgb(255 255 255 / 0.2);
    border-radius: 9999px;
    background: rgb(12 10 9 / 0.82);
    color: var(--color-paper);
    font-size: 1.5rem;
    cursor: pointer;
  }

  .gallery::scroll-button(left) {
    content: "‹" / attr(data-prev);
    left: 0.75rem;
  }

  .gallery::scroll-button(right) {
    content: "›" / attr(data-next);
    right: 0.75rem;
  }

  .gallery::scroll-button(*):hover {
    border-color: var(--color-rose);
  }

  .gallery::scroll-button(*):focus-visible {
    outline: 2px solid var(--color-rose);
    outline-offset: 3px;
  }

  .gallery::scroll-button(*):disabled {
    opacity: 0;
    pointer-events: none;
  }
}
`;

export function GalleryControls() {
  return (
    <style href="gallery-controls" precedence="default">
      {css}
    </style>
  );
}
