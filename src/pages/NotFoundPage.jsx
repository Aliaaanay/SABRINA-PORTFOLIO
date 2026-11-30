import { Home, Compass } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 rounded-3xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-center justify-center text-[#8B5CF6] mx-auto mb-6 shadow-sm">
          <Compass className="w-8 h-8 animate-spin duration-1000" />
        </div>

        <div className="text-xs font-mono uppercase text-[#7E42D6] tracking-widest font-semibold mb-2">
          Error 404 • Coordinate Lost
        </div>

        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#191424] mb-3">
          Page Not Found
        </h1>

        <p className="text-sm text-[#60576B] leading-relaxed mb-8">
          The architectural route you are attempting to traverse does not exist in this era of the portfolio.
        </p>

        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#191424] text-white hover:bg-[#281F3B] text-xs font-mono uppercase tracking-wider transition-colors shadow-md"
        >
          <Home className="w-4 h-4" />
          <span>Return to Architecture</span>
        </a>
      </div>
    </div>
  );
};

export default NotFoundPage;
