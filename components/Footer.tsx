export default function Footer() {
  return (
    <footer className="py-6 text-center bg-zinc-950 border-t border-red-700 text-gray-400 text-sm">
      © {new Date().getFullYear()} <span className="text-red-500 font-semibold">AS a.k.a Better Call Doel</span>. All rights reserved.
    </footer>
  );
}
