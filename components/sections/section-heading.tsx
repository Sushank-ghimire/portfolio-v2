interface SectionHeadingProps {
  id: string;
  children: string;
}

export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <div
      className="
        sticky top-0 z-20 -mx-6 mb-4 w-screen
        bg-slate-900/75 px-6 py-5 backdrop-blur
        md:-mx-12 md:px-12
        lg:static lg:mx-0 lg:mb-8 lg:w-full
        lg:bg-transparent lg:p-0 lg:backdrop-blur-none
      "
    >
      <h2
        id={id}
        className="
          flex items-center gap-3
          text-sm font-bold uppercase tracking-widest text-slate-200
          lg:text-foreground
        "
      >
        {children}
      </h2>
    </div>
  );
}
