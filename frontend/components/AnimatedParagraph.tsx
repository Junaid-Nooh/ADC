'use client';
import BlurText from '@/components/primitives/BlurText';

interface AnimatedParagraphProps {
  text: string;
  startDelay?: number;
  className?: string;
  onComplete?: () => void;
}

export default function AnimatedParagraph({
  text,
  startDelay = 0,
  className,
  onComplete,
}: AnimatedParagraphProps) {
  return (
    <BlurText
      text={text}
      className={className}
      startDelay={startDelay}
      onAnimationComplete={onComplete}
    />
  );
}
