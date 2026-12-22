import { cx } from "@/lib/cx";

/** Título que gana peso al entrar en pantalla sin mover lo que tiene debajo. */
export function SectionTitle({ id, text, className = "title" }: { id: string; text: string; className?: string }) {
  return (
    <h2 id={id} data-text={text} className={cx("title-scroll", className)}>
      <span>{text}</span>
    </h2>
  );
}
