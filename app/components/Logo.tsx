interface LogoProps {
  size?: "large" | "small";
}

export default function Logo({ size = "large" }: LogoProps) {
  if (size === "small") {
    return (
      <div className="flex items-center gap-2.5">
        <span className="font-noto-jp text-[26px] text-white leading-none">
          柱
        </span>
        <span className="text-[12px] font-bold tracking-[0.3em] text-white uppercase">
          Hashira
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="font-noto-jp text-[80px] text-white leading-none">
        柱
      </span>
      <span className="text-xl font-bold tracking-[0.45em] text-white uppercase">
        HASHIRA
      </span>
      <div className="flex items-center w-56">
        <div className="flex-1 h-px bg-white/30" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/50 mx-2.5 shrink-0" />
        <div className="flex-1 h-px bg-white/30" />
      </div>
      <span className="text-sm text-white/50 tracking-[0.05em]">
        O pilar que sustenta o seu negócio.
      </span>
    </div>
  );
}
