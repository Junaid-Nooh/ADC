interface AboutPageVisionComponentProps {
  /** Small label above the body — e.g. "Our Vision" */
  eyebrow: string;
  /** Main vision statement — displayed as a large heading */
  body: string;
  /** Full-bleed background image for the entire section */
  bgImage: string;
  /** Texture / background image for the left content panel */
  contentBgImage: string;
}

export default function AboutPageVisionComponent({
  eyebrow,
  body,
  bgImage,
  contentBgImage,
}: AboutPageVisionComponentProps) {
  return (
    <section
      className="flex overflow-hidden ps-0 sm:ps-20 min-h-[75vh]"
      aria-label={eyebrow}
      style={{
        /* background-image via inline style — Next.js <Image> does not support CSS bg images */
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ── Inline-start: content panel ──────────────────────────── */}
      <div
        className="relative flex flex-col justify-center shrink-0 w-full sm:w-125 px-5 sm:px-10"
        style={{
          /* background-image via inline style — Next.js <Image> does not support CSS bg images */
          backgroundImage: `url('${contentBgImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="text-body-sm text-foreground-muted mb-4">
          {eyebrow}
        </p>

        {/* Divider — currentColor picks up text-foreground-subtle (token) at 35% opacity */}
        <svg
          className="w-full my-5 text-foreground-subtle"
          xmlns="http://www.w3.org/2000/svg"
          width="603"
          height="2"
          viewBox="0 0 603 2"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 1L603 1"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
        </svg>

        <h2 className="text-display-0 font-bold text-foreground">{body}</h2>
      </div>
    </section>
  );
}
