import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#241630]/92 backdrop-blur-md border border-[#E4DCF4]/25 text-[#FBF8FA] hover:bg-[#5B4268] hover:text-white shadow-xl shadow-[#241630]/15 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-hidden"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

export default BackToTop;
