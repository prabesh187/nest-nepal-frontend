export default function Footer() {
  return (
    <footer className="w-full border-t mt-24">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Nest Nepal. All rights reserved.
      </div>
    </footer>
  );
}
