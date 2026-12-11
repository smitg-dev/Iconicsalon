import { useEffect, useRef, useState } from "react";

type Direction = "left" | "right";
type LaneId = "back" | "middle" | "front";

type WalkerAsset = {
  id: string;
  src: string;
  facing: Direction;
};

const walkerModules = import.meta.glob<string>("@/assets/walkers/*.webp", {
  eager: true,
  import: "default",
});

const WALKERS: WalkerAsset[] = Object.entries(walkerModules)
  .map(([path, src]) => {
    const filename = path.split("/").pop() ?? path;
    const facing: Direction = filename.includes("-left.") ? "left" : "right";
    return { id: filename, src, facing };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const LEFT_WALKERS = WALKERS.filter((w) => w.facing === "left");
const RIGHT_WALKERS = WALKERS.filter((w) => w.facing === "right");

type LaneConfig = {
  id: LaneId;
  direction: Direction;
  minDuration: number;
  maxDuration: number;
  desktopCount: number;
  mobileCount: number;
};

const LANE_CONFIGS: LaneConfig[] = [
  { id: "back", direction: "left", minDuration: 24, maxDuration: 30, desktopCount: 10, mobileCount: 6 },
  { id: "middle", direction: "right", minDuration: 18, maxDuration: 24, desktopCount: 10, mobileCount: 6 },
  { id: "front", direction: "left", minDuration: 13, maxDuration: 18, desktopCount: 10, mobileCount: 6 },
];

type ActiveWalker = {
  slotId: string;
  lane: LaneId;
  direction: Direction;
  walker: WalkerAsset;
  duration: number;
  delay: number;
  cycle: number;
  bobDuration: number;
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pickWalker(direction: Direction, excludeIds: Set<string>): WalkerAsset {
  const pool = direction === "left" ? LEFT_WALKERS : RIGHT_WALKERS;
  const candidates = pool.filter((w) => !excludeIds.has(w.id));
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)] ?? pool[0];
}

function createInitialWalkers(isMobile: boolean): ActiveWalker[] {
  const items: ActiveWalker[] = [];
  const usedIds = new Set<string>();

  for (const lane of LANE_CONFIGS) {
    const count = isMobile ? lane.mobileCount : lane.desktopCount;
    const laneDuration = randomBetween(lane.minDuration, lane.maxDuration);
    for (let i = 0; i < count; i++) {
      const progress = (i + 0.35 + Math.random() * 0.3) / count;
      const delay = -(progress * laneDuration);
      const walker = pickWalker(lane.direction, usedIds);
      usedIds.add(walker.id);

      items.push({
        slotId: `${lane.id}-${i}`,
        lane: lane.id,
        direction: lane.direction,
        walker,
        duration: laneDuration + randomBetween(-0.6, 0.6),
        delay,
        cycle: 0,
        bobDuration: randomBetween(0.48, 0.62),
      });
    }
  }
  return items;
}

export function WalkingCrowd() {
  const [walkers, setWalkers] = useState<ActiveWalker[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const reset = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      setWalkers(
        createInitialWalkers(mq.matches).map((w) => ({
          ...w,
          cycle: Date.now(),
        })),
      );
    };
    reset();
    mq.addEventListener("change", reset);
    return () => {
      mq.removeEventListener("change", reset);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleCrossingEnd = (slotId: string) => {
    const gapMs = randomBetween(50, 350);
    const timerId = window.setTimeout(() => {
      setWalkers((prev) => {
        const activeIds = new Set(prev.map((w) => w.walker.id));
        return prev.map((item) => {
          if (item.slotId !== slotId) return item;
          const laneCfg = LANE_CONFIGS.find((l) => l.id === item.lane)!;
          const nextWalker = pickWalker(item.direction, activeIds);
          activeIds.add(nextWalker.id);
          return {
            ...item,
            walker: nextWalker,
            duration: randomBetween(laneCfg.minDuration, laneCfg.maxDuration),
            delay: 0,
            cycle: item.cycle + 1,
            bobDuration: randomBetween(0.48, 0.62),
          };
        });
      });
    }, gapMs);
    timersRef.current.push(timerId);
  };

  return (
    <div className="walking-crowd" aria-hidden="true">
      <div className="walking-crowd__line walking-crowd__line--back" />
      <div className="walking-crowd__line walking-crowd__line--middle" />
      <div className="walking-crowd__line walking-crowd__line--front" />
      {walkers.map((item) => (
        <div
          key={`${item.slotId}-${item.cycle}`}
          className={`walking-crowd__walker walking-crowd__walker--${item.lane} walking-crowd__walker--${item.direction}`}
          style={{
            animationDuration: `${item.duration.toFixed(2)}s`,
            animationDelay: `${item.delay.toFixed(2)}s`,
          }}
          onAnimationEnd={() => handleCrossingEnd(item.slotId)}
        >
          <img
            src={item.walker.src}
            alt=""
            className="walking-crowd__sprite"
            style={{ animationDuration: `${item.bobDuration.toFixed(2)}s` }}
            loading="eager"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}
