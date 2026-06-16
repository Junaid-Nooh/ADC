'use client';
import BlurText from '@/components/primitives/BlurText';

interface AnimatedParagraphProps {
  text: string;
  startDelay?: number;
  className?: string;
}

export default function AnimatedParagraph({
  text,
  startDelay = 0,
  className,
}: AnimatedParagraphProps) {
  return (
    <BlurText
      text={text}
      className={className}
      startDelay={startDelay}
    />
  );
}
