import fs from "node:fs";
import path from "node:path";
import CoffeeVideo from "./CoffeeVideo";
import { SectionHeading } from "./Reveal";

// Video files live in public/videos. Missing files are detected, never linked blindly.
const COLD = "cold-coffee.mp4";
const HOT = "hot-coffee.mp4";

function exists(file: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "videos", file));
  } catch {
    return false;
  }
}

export default function CoffeeCraft() {
  return (
    <section id="craft" className="scroll-mt-20 overflow-x-clip">
      <div className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="The craft" title="Watch a cup come to life" center>
            Every drink starts the same way: patient, precise, and a little bit theatrical.
          </SectionHeading>
          <div className="mt-16 sm:mt-24">
            <CoffeeVideo
              eyebrow="Cold coffee experience"
              title="Poured slow. Served cold."
              intro="Clear ice, deep espresso and cold milk, layered until they melt into one another."
              src={`/videos/${COLD}`}
              poster="/images/cold-coffee/cold-poster.jpg"
              available={exists(COLD)}
              steps={[
                "Ice cubes drop into a clear glass",
                "Espresso pours over the ice",
                "Cold milk is slowly poured in",
                "Milk and coffee swirl together",
                "Condensation beads on the glass",
              ]}
            />
          </div>
        </div>
      </div>

      <div className="bg-espresso py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <CoffeeVideo
            tone="dark"
            reverse
            eyebrow="Hot coffee experience"
            title="Ground fresh. Poured warm."
            intro="From whole bean to latte art, every step is done by hand, right when you order."
            src={`/videos/${HOT}`}
            poster="/images/hot-coffee/latte-art-making.jpg"
            available={exists(HOT)}
            steps={[
              "Fresh coffee beans fall into the grinder",
              "Beans are ground to order",
              "Espresso extracts into the cup",
              "Milk is steamed to silk",
              "Latte art is poured by hand",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
