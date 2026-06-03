export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-zinc-500">
          © {year} Hassan Raza. Built with React, Vite, Tailwind CSS, and passion
          for clean code.
        </p>
      </div>
    </footer>
  );
}
