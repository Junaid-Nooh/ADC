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
      className="flex overflow-hidden pl-0 sm:pl-20"
      style={{
        height: "100vh",
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ── Left: content panel ──────────────────────────── */}
      <div
        className="relative flex flex-col justify-center  shrink-0 w-full sm:w-125 px-5 sm:px-10"
        style={{
          backgroundImage: `url('${contentBgImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="text-body-sm text-foreground-muted mb-4 uppercase tracking-wider">
          {eyebrow}
        </p>

        <svg
          className="w-full my-5"
          xmlns="http://www.w3.org/2000/svg"
          width="603"
          height="2"
          viewBox="0 0 603 2"
          fill="none"
        >
          <path
            d="M0 1L603 1"
            stroke="#A8A8A8"
            strokeOpacity="0.35"
            strokeWidth="2"
          />
        </svg>

        <h2 className="text-display-0 font-bold text-foreground">{body}</h2>
      </div>
    </section>
  );
}
