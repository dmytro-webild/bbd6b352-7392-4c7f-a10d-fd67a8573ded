import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter, type ModelPose } from "@/components/kit/modelPose";
import MoreProductPhoto from "@/components/kit/MoreProductPhoto";
import MoreTwoTone from "@/components/kit/MoreTwoTone";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description?: string; imageSrc?: string; imageAlt?: string };

type FeaturesRibbonCardsProps = {
  items?: Item[];
  title?: string;
  accent?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const SIDE_X = [36, 64];

const poseFor = (model: ModelChapter | undefined, index: number): ModelChapter => {
  if (!model) return false;
  if (!Array.isArray(model)) return { ...model, at: 0.5 };
  if (!model.length) return false;
  const pose: ModelPose = { ...model[index % model.length], at: 0.5 };
  return pose;
};

const trail = (count: number, w: number, h: number) => {
  const step = h / count;
  const px = (pct: number) => (pct / 100) * w;
  const anchors = Array.from({ length: count }, (_, i) => {
    const left = i % 2 === 0;
    return { x: px(SIDE_X[i % 2]), y: step * (i + 0.5), tx: left ? -px(28) : px(28), ty: step * 0.4 };
  });
  const lastRight = anchors[anchors.length - 1].x > w / 2;
  const points = [
    { x: px(-4), y: 0, tx: px(30), ty: step * 0.4 },
    ...anchors,
    { x: lastRight ? px(104) : px(-4), y: h, tx: lastRight ? px(20) : -px(20), ty: step * 0.4 },
  ];
  let d = `M${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    d += `C${a.x + a.tx} ${a.y + a.ty} ${b.x - b.tx} ${b.y - b.ty} ${b.x} ${b.y}`;
  }
  return d;
};

const Smiley = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-[62%]">
    <circle cx="20" cy="20" r="16" />
    <path d="M13.5 16.5c.8-1.4 2.6-1.4 3.4 0M23.1 16.5c.8-1.4 2.6-1.4 3.4 0M12.5 22.5c2.2 4.6 12.8 4.6 15 0" />
    <path d="M21.5 25.6c.6 2 2.8 2.4 3.6.6" />
  </svg>
);

const Statement = ({ item, index, pose, photo }: { item: Item; index: number; pose: ModelChapter; photo?: { src: string; alt: string } }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, (v) => `calc(var(--rise) * ${((0.5 - v) * 2).toFixed(4)})`);
  const edge = typeof window !== "undefined" && !window.matchMedia("(min-width: 880px)").matches ? 0.08 : 0.18;
  const opacity = useTransform(scrollYProgress, (v) => Math.max(0, Math.min(1, v < 0.5 ? (v - edge) / 0.12 : (1 - edge - v) / 0.12)));
  const left = index % 2 === 0;
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [left ? 7 : -7, left ? 2.5 : -2.5, left ? -2 : 2]);

  return (
    <div ref={ref} {...modelChapter(pose)} className="relative h-[74svh] [--rise:3svh] lg:h-[88svh] lg:[--rise:20svh]">
      <div
        aria-hidden={!photo || undefined}
        data-model-anchor={photo ? undefined : ""}
        className={cn(
          "pointer-events-none absolute left-1/2 top-[3svh] h-[30svh] w-[56vw] -translate-x-1/2 lg:top-1/2 lg:h-[min(58svh,34rem)] lg:w-[22%] lg:-translate-y-1/2",
          left ? "lg:left-[36%]" : "lg:left-[64%]",
        )}
      >
        {photo && <MoreProductPhoto imageSrc={photo.src} imageAlt={photo.alt} tilt={left ? -3 : 3} />}
      </div>
      <div className={cn("absolute inset-x-0 top-[39svh] flex lg:inset-y-0 lg:bottom-auto lg:items-center", left ? "lg:pl-[52%]" : "lg:justify-end lg:pr-[52%]")}>
        <motion.div
          style={reduce ? undefined : { y, opacity, rotate }}
          className="kit-card relative flex w-full flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] px-[clamp(1.25rem,3vw,2.75rem)] pb-[clamp(1.75rem,3vw,2.75rem)] pt-[clamp(2.25rem,3.4vw,3rem)] text-center will-change-transform lg:max-w-[26rem]"
        >
          <div className="absolute left-1/2 top-0 flex size-[clamp(2.75rem,3.6vw,3.5rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-secondary bg-card text-secondary">
            <Smiley />
          </div>
          <h3 className="text-balance text-[length:var(--text-h3)] uppercase leading-[0.82] text-secondary [overflow-wrap:anywhere]">{item.title}</h3>
          {item.description && <p className="max-w-[22em] text-balance text-[length:var(--text-small)] leading-[1.15] text-card-foreground">{item.description}</p>}
        </motion.div>
      </div>
    </div>
  );
};

const FeaturesRibbonCards = ({
  items = [
    { title: "More taste", description: "Smooth and creamy, made with finest grade leaves for a clean everyday drink." },
    { title: "More energy", description: "A steady lift that lasts all morning, without the crash that follows." },
    { title: "More protein", description: "Twenty grams in every serving to keep you full and moving." },
    { title: "Less sugar", description: "Only what occurs naturally, with far less than the usual café version." },
  ],
  title = "Made just the way",
  accent = "you like it.",
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/32897779/pexels-photo-32897779.jpeg?auto=compress&w=1200",
  productImageAlt = "Clear tea box with a pink gradient lid being lifted",
  ariaLabel,
  className,
}: FeaturesRibbonCardsProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 80%", "end 50%"] });
  const draw = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0.01, v)));
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? [title, accent].filter(Boolean).join(" ")}
      className={cn("relative overflow-x-clip pb-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div ref={trackRef} className="relative">
          {items.length > 0 && size.w > 0 && (
            <svg aria-hidden="true" viewBox={`0 0 ${size.w} ${size.h}`} fill="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-secondary">
              <motion.path
                d={trail(items.length, size.w, size.h)}
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: reduce ? 1 : draw, strokeWidth: "clamp(18px, 2.2vw, 36px)" }}
              />
            </svg>
          )}
          {items.map((item, index) => (
            <Statement
              key={index}
              item={item}
              index={index}
              pose={media === "model" ? poseFor(model, index) : false}
              photo={media === "image" ? { src: item.imageSrc ?? productImageSrc, alt: item.imageAlt ?? productImageAlt } : undefined}
            />
          ))}
        </div>
        {(title || accent) && (
          <div className="relative flex justify-center pt-[clamp(1rem,4vw,3rem)] text-center">
            <MoreTwoTone title={title} accent={accent} className="mx-auto max-w-[12em] justify-center text-center" />
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturesRibbonCards;
