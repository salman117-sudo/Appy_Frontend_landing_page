export default function Success() {
  return (
    <div className="w-full bg-[linear-gradient(180deg,#F1F5F9_0%,rgba(255,255,255,0)_100%)] ">
    <div className="max-w-384 min-w-[320px]  mx-auto px-6 md:px-12 lg:px-20 pt-12 pb-0 lg:pt-20 lg:pb-0 ">

      {/* Mobile layout: stacked */}
      <div className="flex flex-col items-center gap-8 md:hidden">
        <div className="w-full max-w-xs flex justify-center">
          <img src="homePage/success/Col3.webp" alt="girl img" className="w-full rounded-2xl" />
        </div>
        <div className="flex flex-col gap-4 items-center text-center max-w-sm">
          <h2 className="font-bold text-[14px] tracking-[3px] text-gray uppercase">
            Success Stories
          </h2>
          <p className="text-blue-grau text-base leading-[160%]">
            " Id urna, nisl, ut quam. Diam suspendisse fringilla quam arcu
            mattis est velit in. Nibh in purus sit convallis phasellus ut. At
            vel erat ultricies commodo. Neque suspendisse a habitasse commodo. "
          </p>
          <div className="flex flex-col gap-1">
            <p className="text-blue-grau text-sm">Marie Poirot,</p>
            <p className="text-blue-grau font-bold text-sm">Bigapp</p>
          </div>
          <img src="homePage/success/Slider Cues.svg" alt="dots" className="w-20" />
        </div>
      </div>

      {/* Desktop layout: side by side */}
      <div className="hidden md:flex items-center justify-center gap-6 h-160">
        <img src="homePage/success/Vector (Stroke).svg" alt="vector" />
        <div className="flex flex-col gap-12">
          <img src="homePage/success/Col3.webp" alt="girl img" />
        </div>
        <div className="w-132 h-86.25 flex flex-col gap-3 p-10">
          <h2 className="font-bold text-[20px] tracking-[3px] text-gray">
            Success Stories
          </h2>
          <p className="text-blue-grau text-lg leading-[160%]">
            "Id urna, nisl, ut quam. Diam suspendisse fringilla quam arcu
            mattis est velit in. Nibh in purus sit convallis phasellus ut. At
            vel erat ultricies commodo. Neque suspendisse a habitasse commodo".
          </p>
          <div className="flex flex-col">
            <p className="text-blue-grau text-sm">Marie Poirot,</p>
            <p className="text-blue-grau font-bold text-sm">Bigapp</p>
          </div>
          <img src="homePage/success/Slider Cues.svg" alt="dots" className="w-20 pt-7" />
        </div>
        <img src="homePage/success/Vector (Stroke1).svg" alt="vector" />
      </div>

    </div>
    </div>
  );
}