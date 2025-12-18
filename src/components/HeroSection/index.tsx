import { useState } from 'react';
import BlurText from '../BlurText';
import SplitText from '../SplitText';

export function HeroSection() {
  const [showSubtitle, setShowSubtitle] = useState(false);

  return (
    <div className="w-full h-[calc(100vh-80px)] flex gap-1 items-center justify-center top-20 relative">
      <div className="h-22 flex flex-col text-center">
        <BlurText
          text="Desenvolvimento de sites profissionais"
          delay={150}
          animateBy="words"
          direction="top"
          className="text-5xl font-bold uppercase"
          onAnimationComplete={() => setShowSubtitle(true)}
        />
        {showSubtitle && (
          <SplitText
            text="Destaque sua empresa na internet"
            className="text-2xl font-semibold text-center text-black opacity-90 m-0"
            delay={50}
            duration={1}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
        )}
      </div>
    </div>
  );
}
