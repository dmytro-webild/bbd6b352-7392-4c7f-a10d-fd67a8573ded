import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { title: string; description?: string; imageSrc: string; imageAlt?: string };

type TeamTiltedPortraitsProps = {
  title?: string;
  accent?: string;
  description?: string;
  items?: Member[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

type TiltedProps = { item: Member; index: number; rest: number; sign: number; offset: boolean; reduce: boolean | null };

const Tilted = ({ item, index, rest, sign, offset, reduce }: TiltedProps) => {
  const kit = useKitMotion();
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : "hidden"}
      animate={reduce || (inView && ready) ? "shown" : "hidden"}
      variants={{
        hidden: { rotate: rest + sign * 8, y: 40 },
        shown: { rotate: rest, y: 0, transition: { duration: kit.slow, ease: kit.ease, delay: (index % 4) * 0.08 } },
      }}
      style={{ rotate: rest }}
      className={cn("flex min-w-0 flex-col gap-[clamp(0.75rem,1.2vw,1rem)]", offset && "lg:mt-[clamp(3rem,8vw,7rem)]")}
    >
      <div className="rounded-[var(--radius-image)] bg-secondary p-[clamp(0.5rem,0.9vw,0.8rem)]">
        <motion.div
          variants={{
            hidden: { clipPath: "inset(100% 0% 0% 0%)" },
            shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.ease, delay: 0.1 + (index % 4) * 0.08 } },
          }}
          className="aspect-[4/5] overflow-hidden rounded-[calc(var(--radius-image)-0.25rem)]"
        >
          <Media src={item.imageSrc} alt={item.imageAlt ?? ""} aria-hidden={!item.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </motion.div>
      </div>
      <div className="flex flex-col gap-[0.6rem] px-[0.2rem]">
        <h3 className="text-balance text-[length:var(--text-label)] font-semibold uppercase leading-[0.95] [overflow-wrap:anywhere]">{item.title}</h3>
        {item.description && <p className="text-balance text-[length:var(--text-small)] leading-[1.15] text-muted-foreground">{item.description}</p>}
      </div>
    </motion.li>
  );
};

const TeamTiltedPortraits = ({
  title = "The people",
  accent = "behind every scoop.",
  description,
  items = [
    { title: "Lina Osei", description: "Founder", imageSrc: photo(7900679), imageAlt: "Portrait of Lina Osei" },
    { title: "Jonas de Wit", description: "Head of product", imageSrc: photo(4398362), imageAlt: "Portrait of Jonas de Wit" },
    { title: "Mara Lind", description: "Nutritionist", imageSrc: photo(8727530), imageAlt: "Portrait of Mara Lind" },
    { title: "Daniel Okafor", description: "Community lead", imageSrc: photo(12311564), imageAlt: "Portrait of Daniel Okafor" },
  ],
  model,
  media = "model",
  ariaLabel,
  className,
}: TeamTiltedPortraitsProps) => {
  const isModel = media === "model";
  const reduce = useReducedMotion();
  const cut =Math.ceil(items.length / 2);
  const sides = [items.slice(0, cut), items.slice(cut)];

  return (
    <section aria-label={ariaLabel ?? `${title} ${accent}`} {...modelChapter(isModel ? model : undefined)} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(1rem,1.6vw,1.25rem)] text-center">
        <MoreTwoTone title={title} accent={accent} className="max-w-[12em] justify-center text-center" />
        {description && <p className="max-w-[28em] text-balance text-[length:var(--text-body)] leading-[1.15]">{description}</p>}
      </div>

      <div
        className={cn(
          "relative mx-auto mt-[clamp(1.5rem,3vw,3rem)] grid w-[var(--container)] grid-cols-1 gap-y-[clamp(2rem,4vw,3rem)]",
          isModel ? "lg:grid-cols-[minmax(0,1fr)_clamp(15rem,28vw,28rem)_minmax(0,1fr)] lg:items-center lg:gap-x-[var(--gap)]" : "lg:grid-cols-2 lg:items-start lg:gap-x-[var(--gap)]",
        )}
      >
        {isModel && (
          <div data-model-anchor="" aria-hidden="true" className="pointer-events-none mx-auto aspect-[4/5] h-[30svh] max-w-full lg:col-start-2 lg:row-start-1 lg:h-[clamp(22rem,38vw,38rem)]" />
        )}
        {sides.map((side, s) => (
          <ul
            key={s}
            className={cn(
              "grid grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:row-start-1",
              s === 0 ? "lg:col-start-1" : isModel ? "lg:col-start-3" : "lg:col-start-2",
            )}
          >
            {side.map((item, i) => {
            const index = s * cut + i;
            const rest = index % 2 === 0 ? -2.5 : 2;
            const sign = rest < 0 ? -1 : 1;
            return (
              <Tilted key={index} item={item} index={index} rest={rest} sign={sign} offset={i % 2 === 1} reduce={reduce} />
            );
          })}
          </ul>
        ))}
      </div>
    </section>
  );
};

export default TeamTiltedPortraits;
