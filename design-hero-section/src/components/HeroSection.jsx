import Button from "./Button";
import circle from "../assets/circle.svg";
import heroIllustration from "../assets/hero-illustration.svg";
import heroImage from "../assets/hero-image.webp";

const HeroSection = () => {
  return (
    <section className="bg-(--color-primary) rounded-bl-[15%] px-(--space-sm) md:px-(--space-md) lg:px-(--space-lg) text-(--color-main)  py-10">
      <nav className="text-right mb-5">
        <Button>Get your card</Button>
      </nav>

      <main className="flex  h-full items-center gap-2">
        <article className="mt-0  lg:w-1/2 flex flex-col gap-10">
          <h1 className="font-bold text-4xl">
            Create physical and virtual cards for your{" "}
            <span className="relative inline-block">
              business
              <img
                src={circle}
                alt="circle"
                className="absolute top-0 left-0  w-full h-full object-cover z-10"
              />
            </span>
          </h1>
          <p className="text-[#BEDAFE]">
            Our landing page template works on all devices, so you only have to
            set it up once, and get beautiful results forever.
          </p>
          <div className="flex  items-center gap-4">
            <Button>Get your card</Button>
            <Button bgColor="bg-[#5397F7]">Read documentation</Button>
          </div>
        </article>
        <div className="images relative w-1/2 hidden lg:block">
          <img
            src={heroIllustration}
            alt="hero Illustration"
            className="absolute  top-[-420px] left-0  h-full object-contain  w-[800px] min-h-[800px] "
          />
          <img
            src={heroImage}
            alt="hero Image"
            className="absolute top-[-150px] left-0 w-full h-full object-cover z-10 min-w-[500px] max-w-[400px] min-h-[500px] max-h-[400px]"
          />
        </div>
      </main>
    </section>
  );
};

export default HeroSection;
