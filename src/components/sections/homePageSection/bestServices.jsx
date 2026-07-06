
import { Button } from "@ui";

function Services() {
  return (
    <div className=" max-w-384 min-w-75 flex items-center mx-auto my-auto  px-6 md:px-12 lg:px-25 pt-10 border-b border-b-border bg-white">
      <div className="flex flex-col lg:flex-row lg:items-center gap-10">

        {/* Left section */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          <h1 className="font-extrabold mob:text-4xl  text-3xl md:text-5xl xl:text-7xl  clash-display text-center lg:text-left text-black">
           Start now and get the best services
           
          </h1>
          <p className="text-center lg:text-left mob:text-base text-[14px] md:text-lg">
             Ac urna elementum purus vulputate tincidunt. Quam maecenas feugiat
          congue orci, eget tellus pellentesque aliquet. Felis fringilla morbi
           dui ac consequat risus pharetra odio pulvinar. Id pellentesque in
           tortor nec nulla cras sapien. Adipiscing nisi tellus quisque aliquet
           sit risus elementum scelerisque.??
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-6">
            <Button />
           
          </div>
        </div>

        {/* Right section */}
        <div className="w-full lg:w-1/2 flex justify-center items-end">
          <img
            src="homePage/bestServices/Col (7).webp"
            alt="mobile"
            className=" object-contain"
          />
        </div>

      </div>
    </div>
  );
}

export default Services;
