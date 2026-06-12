export default function SectionHead({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="sec-head rv">
      <span className="tag">{tag}</span>
      <h2 className="glitchable" data-text={title}>
        {title}
      </h2>
      <div className="rule" />
    </div>
  );
}
