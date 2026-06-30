import { Logo } from "@/components/svg/Logo";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: "linear-gradient(135deg, #0F1B3D 0%, #1E3A8A 40%, #1E2D5B 70%, #0F1B3D 100%)",
      }}
    >
      <div className="text-center max-w-md">
        <Logo size={80} className="mx-auto mb-8" />

        <h1
          className="text-8xl font-bold text-white/10 mb-2"
          style={{ fontFamily: "Georgia, serif" }}
        >
          404
        </h1>

        <h2
          className="text-2xl font-bold text-white mb-4"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Page Not Found
        </h2>

        <p className="text-white/60 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>

        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-8 py-3 text-sm font-bold text-royal-dark hover:bg-saffron-light transition-all duration-300"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 8H4M4 8L8 4M4 8L8 12" />
          </svg>
          Back to Home
        </a>
      </div>
    </div>
  );
}
