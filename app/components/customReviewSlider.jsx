import React, {useEffect, useRef, useState} from 'react';

function formatDate(date) {
  try {
    const d = new Date(date);
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch (_) {
    return date;
  }
}

function Stars({value = 0}) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const filled = i <= value;
    stars.push(
      <svg
        key={i}
        className={`w-4 h-4 inline-block ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
        viewBox="0 0 20 20"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.286 3.966c.3.921-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.176 0l-3.38 2.455c-.784.57-1.84-.197-1.54-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.06 9.393c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69L9.05 2.927z" />
      </svg>,
    );
  }
  return <span className="inline-flex items-center gap-1">{stars}</span>;
}

export default function CustomReviewSlider({
  reviews = [],
  autoplay = true,
  interval = 4000,
}) {
  const [index, setIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const trackRef = useRef(null);
  const autoplayRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setSlidesToShow(w >= 1024 ? 3 : w >= 768 ? 2 : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!autoplay || !reviews.length) return;
    autoplayRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, interval);
    return () => clearInterval(autoplayRef.current);
  }, [autoplay, interval, reviews.length]);

  // Robust scroll-to-center helper
  const scrollToIndex = (i, behavior = 'smooth') => {
    const track = trackRef.current;
    if (!track || !track.children || !track.children[i]) return;
    const node = track.children[i];
    const left = Math.max(
      0,
      Math.min(
        node.offsetLeft + node.offsetWidth / 2 - track.clientWidth / 2,
        track.scrollWidth - track.clientWidth,
      ),
    );
    try {
      track.scrollTo({left, behavior});
    } catch (e) {
      // Fallback to scrollIntoView if scrollTo is not supported
      node.scrollIntoView({behavior, block: 'nearest', inline: 'center'});
    }
  };

  useEffect(() => {
    scrollToIndex(index, 'smooth');
  }, [index, slidesToShow, reviews.length]);

  // Autoplay start/stop helpers
  const startAutoplay = () => {
    if (!autoplay || !reviews.length) return;
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, interval);
  };
  const stopAutoplay = () => clearInterval(autoplayRef.current);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, interval, reviews.length]);

  // Prev / Next that also scrolls and resets autoplay timer
  const prev = () => {
    const nextIndex = (index - 1 + reviews.length) % reviews.length;
    setIndex(nextIndex);
    scrollToIndex(nextIndex);
    if (autoplay) {
      stopAutoplay();
      startAutoplay();
    }
  };
  const next = () => {
    const nextIndex = (index + 1) % reviews.length;
    setIndex(nextIndex);
    scrollToIndex(nextIndex);
    if (autoplay) {
      stopAutoplay();
      startAutoplay();
    }
  };

  if (!reviews || !reviews.length) {
    return (
      <section className="my-8">
        <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>
        <p className="text-sm text-gray-500">No reviews yet.</p>
      </section>
    );
  }

  return (
    <section className="my-8">
      <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>

      <div className="relative">
        <div className="overflow-hidden px-8">
          <div
            ref={trackRef}
            className="flex gap-4 will-change-scroll justify-start overflow-x-auto [scrollbar-width:none] snap-x snap-mandatory"
            style={{scrollBehavior: 'smooth'}}
            aria-live="polite"
            onMouseEnter={() => stopAutoplay()}
            onMouseLeave={() => startAutoplay()}
            onTouchStart={() => stopAutoplay()}
            onTouchEnd={() => startAutoplay()}
          >
            {reviews.map((r, idx) => (
              <article
                key={r.id ?? idx}
                className="shrink-0 snap-center text-center bg-white rounded-lg shadow-lg m-2 p-4 w-[90%] sm:w-[48%] lg:w-[30%]"
                aria-label={`Review by ${r.author || 'customer'}`}
                tabIndex={0}
                onFocus={() => {
                  setIndex(idx);
                  scrollToIndex(idx, 'smooth');
                }}
              >
                <div className="mb-2">
                  <Stars value={r.rating || 0} />
                </div>
                <p className="text-sm text-gray-700 grow">{r.text}</p>
                <div className="mt-4 text-sm text-gray-500">
                  — {r.author}{' '}
                  <span className="ml-2">· {formatDate(r.date)}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Prev/Next controls */}
        <button
          onClick={prev}
          aria-label="Previous reviews"
          className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow ml-2"
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="Next reviews"
          className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow mr-2"
        >
          ›
        </button>
      </div>

      {/* Simple dots indicator
      <div className="mt-4 flex gap-2 justify-center">
        {reviews.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to review ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full ${i === index ? 'bg-gray-800' : 'bg-gray-300'}`}
          />
        ))}
      </div> */}
    </section>
  );
}
