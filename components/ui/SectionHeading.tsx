type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  centered?: boolean;
};

export function SectionHeading({ eyebrow, title, text, centered = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
