import NavIconButton from "./NavIconButton";
import IconArrow from "../IconArrow";

interface CarouselNavProps {
  onPrev: () => void;
  onNext: () => void;
  prevAriaLabel: string;
  nextAriaLabel: string;
  variant?: "bordered" | "ghost-dark" | "ghost";
  prevDisabled?: boolean;
  nextDisabled?: boolean;
}

export default function CarouselNav({
  onPrev,
  onNext,
  prevAriaLabel,
  nextAriaLabel,
  variant,
  prevDisabled = false,
  nextDisabled = false,
}: CarouselNavProps) {
  return (
    <div className="flex items-center gap-2">
      <NavIconButton onClick={onPrev} ariaLabel={prevAriaLabel} variant={variant} disabled={prevDisabled}>
        <IconArrow direction="start" size={14} />
      </NavIconButton>
      <NavIconButton onClick={onNext} ariaLabel={nextAriaLabel} variant={variant} disabled={nextDisabled}>
        <IconArrow direction="end" size={14} />
      </NavIconButton>
    </div>
  );
}
