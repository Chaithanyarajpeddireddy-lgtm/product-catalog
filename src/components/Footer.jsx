export default function Footer() {
  return (
    <footer className="bg-[var(--nav-bg)] text-[var(--on-dark)] text-center p-5 mt-auto">
      <h1 className="m-0 text-[18px]">
        © {new Date().getFullYear()} TEAM-CSS
      </h1>
    </footer>
  );
}