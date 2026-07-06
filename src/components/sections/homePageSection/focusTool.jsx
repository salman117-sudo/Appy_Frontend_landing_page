

import { Button } from "@ui";

export default function Focus() {
  return (
    <section className="w-full border-b border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-20">

        {/* Heading */}
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6 mb-16">
          <h2 className="font-extrabold text-3xl md:text-4xl lg:text-[56px] text-center">
            Focus on what matters
          </h2>

          <p className="text-base md:text-lg text-center leading-8">
            Odio vulputate cras vel lacinia turpis volutpat adipiscing.
            Sollicitudin at velit, blandit tempus nunc in.
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="homePage/focus/Col2.webp"
              alt="Mobile"
              className="w-full max-w-[320px] md:max-w-100 lg:max-w-full"
            />
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-10">

            {/* Item 1 */}
            <div className="flex items-start gap-5">
              <div className="w-0.75 bg-accent-primary self-stretch rounded-full"></div>

              <div className="flex-1">
                <h3 className="font-bold text-xl text-blue-grau mb-4">
                  Sem augue tempus
                </h3>

                <p className="text-base leading-6 text-blue-grau">
                  Venenatis blandit habitasse nunc, sapien enim elit in.
                  Arcu, pharetra, et cursus sit senectus in blandit.
                  Aliquet enim fermentum non semper nibh ut neque.
                  Pellentesque ut tincidunt vitae arcu bibendum malesuada
                  lorem sapien volutpat.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-5">
              <div className="w-0.75 bg-accent-secondary self-stretch rounded-full"></div>

              <div className="flex-1">
                <h3 className="font-bold text-xl text-blue-grau">
                  Habitant integer interdum a
                </h3>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-5">
              <div className="w-0.75 bg-accent-secondary self-stretch rounded-full"></div>

              <div className="flex-1">
                <h3 className="font-bold text-xl text-blue-grau">
                  Tempus natoque id
                </h3>
              </div>
            </div>

          </div>

        </div>

        {/* Button */}
        <div className="hidden sm:flex justify-center mt-16">
          <Button />
        </div>

      </div>
    </section>
  );
}