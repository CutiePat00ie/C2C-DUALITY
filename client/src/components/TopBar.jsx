export default function TopBar({ left = "PS03 · Red String Theory", right }) {
  return (
    <header className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-ink/10">
      <span className="annotation">{left}</span>
      {right && <span className="annotation">{right}</span>}
    </header>
  );
}