type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5d7166]">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-light leading-none tracking-[-0.06em] text-[#121a17] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#52615d] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
