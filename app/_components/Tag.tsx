export default function Tag({
  children,
  ghost,
}: {
  children: React.ReactNode;
  ghost?: boolean;
}) {
  return (
    <div className={`tag${ghost ? " ghost" : ""}`}>
      <img src="/assets/tag-icon-green.svg" alt="" />
      <span>{children}</span>
    </div>
  );
}
