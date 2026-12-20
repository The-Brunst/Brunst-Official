"use client";

const kitchen = "/interiors/assets/room-kitchen.webp";
const bath = "/interiors/assets/room-bath.webp";
import { ScrubWords } from "@/interiors/components/site/text";
import { RevealImage } from "@/interiors/components/site/media";
import { TransitionLink } from "@/interiors/components/site/Curtain";

export function Philosophy() {
  return (
    <section className="px-6 py-16 md:px-12 md:py-44">
      <ScrubWords
        className="text-display-md max-w-5xl"
        text="Every corner in a space deserves their own main character energy,"
      />
      <p className="mt-6 max-w-2xl font-display text-xl leading-relaxed text-muted-foreground md:mt-8 md:text-2xl">
        And that’s our vision: to make sure every nook and hook of your space stands out as if it were the only thing that matters.
      </p>

      <div className="mt-14 grid gap-8 md:mt-36 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <TransitionLink
            to="/projects"
            search={{ open: "travertine-kitchen" }}
            className="group block"
            aria-label="Open case study: The Travertine Kitchen"
          >
            <RevealImage
              src={kitchen}
              alt="Travertine kitchen island with smoked oak joinery"
              className="aspect-[4/5] md:aspect-[5/6]"
              imgClassName="transition-[filter] duration-700 group-hover:brightness-105"
              from="center"
              view
            />
            <div className="mt-4 flex justify-between text-eyebrow text-muted-foreground transition-colors group-hover:text-charcoal">
              <span>The Travertine Kitchen</span>
              <span>Jubilee Hills</span>
            </div>
          </TransitionLink>
        </div>
        <div className="flex flex-col justify-end md:col-span-5">
          <div className="mb-10 max-w-sm space-y-4 text-base leading-relaxed text-muted-foreground md:mb-16">
            <p>
              For the past few years, we have been working with several teams to understand how homeowners and commercial space owners want their spaces to look and feel.
            </p>
            <p>
              And now, clap for us as we officially make our way into the market!
            </p>
            <p className="font-medium text-charcoal">
              We are all set to design, create and build.
            </p>
          </div>
          <TransitionLink
            to="/projects"
            search={{ open: "atelier-bath" }}
            className="group block"
            aria-label="Open case study: Atelier Bath"
          >
            <RevealImage
              src={bath}
              alt="Skylit stone bathtub in a microcement bathroom"
              className="aspect-[3/4]"
              imgClassName="transition-[filter] duration-700 group-hover:brightness-105"
              from="bottom"
              view
            />
            <div className="mt-4 flex justify-between text-eyebrow text-muted-foreground transition-colors group-hover:text-charcoal">
              <span>Atelier Bath</span>
              <span>Goa</span>
            </div>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
