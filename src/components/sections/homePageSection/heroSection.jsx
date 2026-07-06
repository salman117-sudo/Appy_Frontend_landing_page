import { Button } from "@ui";

function HeroSection() {
  return (
    <div className=" max-w-384 min-w-75 flex items-center mx-auto my-auto  px-6 md:px-12 lg:px-25 pt-10 border-b border-b-border bg-white">
      <div className="flex flex-col lg:flex-row lg:items-center gap-10">

        {/* Left section */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          <h1 className="font-extrabold mob:text-4xl  text-3xl md:text-5xl xl:text-7xl  clash-display text-center lg:text-left text-black">
            Building apps just got easier
          </h1>
          <p className="text-center lg:text-left mob:text-base text-[14px] md:text-lg">
            Aliquam vel platea curabitur sit vestibulum egestas sit id lorem.
            Aliquet neque, dui sed eget scelerisque. Non at at venenatis
            tortor amet feugiat ullamcorper in. Odio vulputate cras vel
            lacinia turpis volutpat adipiscing. Sollicitudin at velit, blandit
            tempus nunc in.
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-6">
            <Button />
            <div className="flex gap-2 items-center">
              <img src="homePage/heroSection/play.svg" alt="play" className="w-5 h-5" />
              <p className="font-medium text-[15px] text-blue-800">Watch Video</p>
            </div>
          </div>
        </div>

        {/* Right section */}
        <div className="w-full lg:w-1/2 flex justify-center items-end">
          <img
            src="homePage/heroSection/Col5.webp"
            alt="mobile"
            className="w-full max-w-full object-contain"
          />
        </div>

      </div>
    </div>
  );
}

export default HeroSection;