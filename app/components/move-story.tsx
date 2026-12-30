"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Box, furniture } from "./furniture";
import { VanBack, VanFront } from "./van";

const VAN_START = 640;
const VAN_END = 1836;
const ROAD = 604;

/** Where each piece stands in the old home and in the new one. */
const pieces = [
  { name: "plant", from: [516, 390], to: [2500, 550], label: "HALL" },
  { name: "lamp", from: [298, 550], to: [2408, 550], label: "LIVING" },
  { name: "desk", from: [424, 390], to: [2548, 390], label: "STUDY" },
  { name: "table", from: [412, 550], to: [2736, 550], label: "DINING" },
  { name: "bed", from: [192, 390], to: [2304, 390], label: "BED 1" },
  { name: "sofa", from: [196, 550], to: [2308, 550], label: "LIVING" },
  { name: "wardrobe", from: [294, 390], to: [2404, 390], label: "BED 1" },
  { name: "fridge", from: [518, 550], to: [2836, 550], label: "KITCHEN" },
] as const;

const captions = [
  {
    title: "First, we pack",
    text: "Belongings are boxed and organised. Furniture is prepared so it travels safely.",
    from: 0.1,
    to: 0.27,
    side: "right",
  },
  {
    title: "Then we load",
    text: "Large and bulky items are handled carefully as they go into the van.",
    from: 0.27,
    to: 0.48,
    side: "right",
  },
  {
    title: "We drive it over",
    text: "Across town or across the UK, your belongings go to the agreed address.",
    from: 0.48,
    to: 0.73,
    side: "left",
  },
  {
    title: "And you're home",
    text: "We unload everything carefully at your new front door, ready for you to settle in.",
    from: 0.73,
    to: 1.1,
    side: "left",
  },
] as const;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const span = (p: number, start: number, length: number) => clamp((p - start) / length);
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const pop = (t: number) => (t === 0 ? 0 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Camera centre over time. A narrow screen has to follow the action more closely. */
const wideCamera = [
  [0, 60],
  [0.1, 610],
  [0.5, 610],
  [0.73, 2330],
];
const narrowCamera = [
  [0, 330],
  [0.24, 330],
  [0.36, 640],
  [0.5, 830],
  [0.73, 2030],
  [0.78, 2180],
  [0.9, 2540],
];

function cameraAt(p: number, keys: number[][]) {
  const next = keys.findIndex(([at]) => at > p);
  if (next === -1) return keys[keys.length - 1][1];
  const [startAt, start] = keys[next - 1];
  const [endAt, end] = keys[next];
  return mix(start, end, ease(span(p, startAt, endAt - startAt)));
}

function Room({ x, y, w, fill, i }: { x: number; y: number; w: number; fill: string; i: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="150" fill={fill} />
      <rect x={x} y={y} width={w} height="150" fill="#0a1a36" className="room-dark" style={{ animationDelay: `${0.5 + i * 0.22}s` }} />
      <path d={`M${x} ${y + 144}h${w}v6h-${w}Z`} fill="#8a5727" />
    </g>
  );
}

function Pane({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="44" height="52" rx="2" fill="#0b2146" stroke="#e8eef8" strokeWidth="4" />
      <path d="M22 0v52M0 26h44" stroke="#e8eef8" strokeWidth="3" />
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 560) scale(${s})`}>
      <path d="M0 0v-70" stroke="#3a2a1c" strokeWidth="9" />
      <circle cy="-104" r="46" fill="#11514f" />
      <circle cx="-26" cy="-76" r="30" fill="#0d4245" />
      <circle cx="24" cy="-80" r="32" fill="#176460" />
    </g>
  );
}

function Terrace({ x, tones }: { x: number; tones: string[] }) {
  return (
    <g transform={`translate(${x} 560)`}>
      {tones.map((tone, i) => (
        <g key={i} transform={`translate(${i * 128} 0)`}>
          <path d="M92-262h20v50H92Z" fill="#0d2144" />
          <path d="M0-196h128V0H0Z" fill={tone} />
          <path d="M-5-192 64-256l69 64Z" fill="#0d2144" />
          <path d="M80-78h30V0H80Z" fill="#0b1c39" />
          <rect x="20" y="-74" width="40" height="44" fill={i % 2 ? "#ffd48a" : "#0b2146"} />
          <rect x="20" y="-166" width="34" height="46" fill={i % 2 ? "#0b2146" : "#ffd48a"} />
          <rect x="76" y="-166" width="34" height="46" fill="#0b2146" />
        </g>
      ))}
    </g>
  );
}

export function MoveStory({ intro }: { intro: ReactNode }) {
  const trackRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const svg = svgRef.current;
    if (!track || !svg) return;

    const all = (name: string) => [...track.querySelectorAll<SVGGElement>(`[data-${name}]`)];
    const one = (name: string) => all(name)[0];
    const oldPieces = all("old");
    const newPieces = all("new");
    const boxes = all("box");
    const wheels = all("wheel");
    const captionEls = [...track.querySelectorAll<HTMLElement>("[data-caption]")];
    const introEl = track.querySelector<HTMLElement>("[data-intro]");
    const vans = all("van");
    const shutter = one("shutter");
    const beam = one("beam");
    const hills = one("hills");
    const oldDark = one("old-dark");
    const newDark = one("new-dark");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = -1;
    let frame = 0;

    const draw = (p: number) => {
      const { clientWidth: width, clientHeight: height } = svg;
      if (!width || !height) return;
      const aspect = width / height;
      const narrow = aspect < 1.05;
      const viewWidth = Math.max(narrow ? (width > 600 ? 800 : 670) : 1240, (narrow ? 740 : 800) * aspect);
      const viewHeight = viewWidth / aspect;
      const bottom = narrow ? 694 : 668;
      const centre = cameraAt(p, narrow ? narrowCamera : wideCamera);
      const left = centre - viewWidth / 2;
      svg.setAttribute("viewBox", `${left} ${bottom - viewHeight} ${viewWidth} ${viewHeight}`);
      hills.setAttribute("transform", `translate(${left * 0.6} 0)`);

      const drive = ease(span(p, 0.5, 0.23));
      const vanX = mix(VAN_START, VAN_END, drive);
      const moving = drive > 0 && drive < 1;
      const bump = moving ? Math.sin(drive * 90) * 1.4 : 0;
      vans.forEach((layer) => layer.setAttribute("transform", `translate(${vanX} ${ROAD + bump})`));
      wheels.forEach((wheel) => wheel.setAttribute("transform", `rotate(${((vanX - VAN_START) / 25) * 57.3})`));
      const closed = ease(span(p, 0.455, 0.035)) - ease(span(p, 0.735, 0.03));
      shutter.setAttribute("transform", `translate(0 ${mix(-154, 0, closed)})`);
      beam.style.opacity = String(closed);
      oldDark.style.opacity = String(span(p, 0.44, 0.05) * 0.72);
      newDark.style.opacity = String((1 - span(p, 0.7, 0.06)) * 0.72);

      pieces.forEach((piece, i) => {
        const packed = span(p, 0.085 + i * 0.019, 0.045);
        const loaded = ease(span(p, 0.275 + i * 0.016, 0.06));
        const unloaded = ease(span(p, 0.765 + i * 0.014, 0.065));
        const unpacked = span(p, 0.835 + i * 0.014, 0.045);

        const slotX = vanX + 36 + (i % 4) * 60;
        const slotY = ROAD + bump - 36 - Math.floor(i / 4) * 60;
        let x = mix(piece.from[0], slotX, loaded);
        let y = mix(piece.from[1], slotY, loaded) - Math.sin(Math.PI * loaded) * 120;
        if (unloaded > 0) {
          x = mix(slotX, piece.to[0], unloaded);
          y = mix(slotY, piece.to[1], unloaded) - Math.sin(Math.PI * unloaded) * 120;
        }
        const tilt = Math.sin(Math.PI * (unloaded || loaded)) * (i % 2 ? 14 : -14);
        const boxScale = pop(span(packed, 0.45, 0.55)) * (1 - span(unpacked, 0, 0.4));
        const oldScale = 1 - ease(span(packed, 0, 0.6));
        const newScale = pop(span(unpacked, 0.35, 0.65));

        boxes[i].setAttribute("transform", `translate(${x} ${y}) rotate(${tilt}) scale(${boxScale})`);
        oldPieces[i].setAttribute("transform", `translate(${piece.from[0]} ${piece.from[1]}) scale(${oldScale})`);
        newPieces[i].setAttribute("transform", `translate(${piece.to[0]} ${piece.to[1]}) scale(${newScale})`);
      });

      if (introEl) {
        const gone = span(p, 0.035, 0.05);
        introEl.style.opacity = String(1 - gone);
        introEl.style.transform = `translateY(${-gone * 40}px)`;
        introEl.inert = gone > 0.6;
      }
      captionEls.forEach((el, i) => {
        const { from, to } = captions[i];
        const shown = span(p, from, 0.025) * (1 - span(p, to - 0.025, 0.025));
        el.style.opacity = String(shown);
        el.style.transform = `translateY(${(1 - span(p, from, 0.04)) * 36}px)`;
      });
    };

    const target = () => {
      if (still.matches) return 0;
      const room = track.offsetHeight - window.innerHeight;
      // The last stretch holds on the finished home.
      return clamp(-track.getBoundingClientRect().top / (room * 0.95));
    };

    // Ease towards the scroll position so a mouse wheel doesn't look jerky.
    const tick = () => {
      frame = 0;
      const goal = target();
      current = current < 0 || Math.abs(goal - current) < 0.0004 ? goal : current + (goal - current) * 0.16;
      draw(current);
      if (current !== goal) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      still.removeEventListener("change", wake);
    };
  }, []);

  return (
    <section ref={trackRef} className="story relative h-[560vh]">
      <div id="how-it-works" className="absolute top-[13%]" aria-hidden="true" />
      <div className="story-stage sticky top-0 h-svh overflow-hidden">
        <svg ref={svgRef} viewBox="-580 -132 1280 800" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="hill" x2="0" y2="1">
              <stop stopColor="#0f3a78" />
              <stop offset="1" stopColor="#0a2349" />
            </linearGradient>
          </defs>

          <g data-hills>
            <g fill="#dbe8fa">
              {Array.from({ length: 70 }, (_, i) => (
                <circle key={i} cx={((i * 397) % 2700) - 700} cy={((i * 211) % 900) - 700} r={i % 5 ? 1.3 : 2.2} opacity={i % 3 ? 0.5 : 0.9} />
              ))}
            </g>
            <path d="M-900 470q260-150 560-60t520-60 560 40 520-70 700 60v320H-900Z" fill="#0b2a58" />
            <path d="M-900 520q300-90 640-30t620-40 640 40 960-40v240H-900Z" fill="url(#hill)" />
          </g>

          <path d="M-1500 556h6000v400h-6000Z" fill="#0b1830" />
          <path d="M-1500 556h6000v8h-6000Z" fill="#1f3c69" />
          <path d="M-1500 574h6000v400h-6000Z" fill="#081122" />
          <path d="M-1500 634h6000" stroke="#46608c" strokeWidth="5" strokeDasharray="52 40" />

          <Tree x={-20} s={1.15} />
          <Tree x={-340} s={0.8} />
          <Tree x={1110} s={1.2} />
          <Terrace x={1190} tones={["#1b3a6b", "#24497f", "#1a3563", "#2a4f88"]} />
          <Tree x={1770} />
          <Tree x={2960} s={1.3} />
          <Tree x={3110} s={0.9} />

          {/* The old home, cut open */}
          <g>
            <path d="M452 96h40v90h-40Z" fill="#24497f" />
            <path d="M446 88h52v14h-52Z" fill="#33609f" />
            <path d="M72 240 330 92l258 148Z" fill="#17335f" />
            <path d="M72 240 330 92l258 148h-34L330 112 106 240Z" fill="#2f5b98" />
            <circle cx="330" cy="186" r="22" fill="#ffd48a" stroke="#e8eef8" strokeWidth="5" />
            <path d="M98 236h464v324H98Z" fill="#dfe9f7" />
            <Room x={108} y={246} w={222} fill="#a9cbef" i={0} />
            <Room x={340} y={246} w={212} fill="#8cc9c3" i={1} />
            <Room x={108} y={406} w={222} fill="#ef9f86" i={2} />
            <Room x={340} y={406} w={212} fill="#7fb2e5" i={3} />
            <Pane x={218} y={276} />
            <Pane x={478} y={262} />
            <Pane x={126} y={426} />
            <rect x="196" y="428" width="60" height="42" fill="#f4f8ff" />
            <path d="M202 464l16-20 12 12 8-8 12 16Z" fill="#016ddb" />
            <Pane x={390} y={430} />
          </g>
          {pieces.map((piece) => (
            <g key={piece.name} data-old transform={`translate(${piece.from[0]} ${piece.from[1]})`}>
              {furniture[piece.name]}
            </g>
          ))}
          <path data-old-dark d="M72 240 330 92l258 148h-26v320H98V240Z" fill="#050b18" opacity="0" />

          {/* The new home */}
          <g>
            <path d="M2726 40h46v110h-46Z" fill="#2f6bb8" />
            <path d="M2719 32h60v15h-60Z" fill="#5593df" />
            <path d="M2176 240 2300 96h480l124 144Z" fill="#17335f" />
            <path d="M2300 96h480l14 16h-508Z" fill="#3a78c8" />
            <path d="M2440 240v-90l108-88 108 88v90Z" fill="#dfe9f7" />
            <path d="M2420 164 2548 58l128 106h-32l-96-80-96 80Z" fill="#3a78c8" />
            <circle cx="2548" cy="176" r="32" fill="#ffd48a" stroke="#016ddb" strokeWidth="6" />
            <path d="M2516 176h64M2548 144v64" stroke="#016ddb" strokeWidth="4" />
            <path d="M2204 236h672v324h-672Z" fill="#dfe9f7" />
            <Room x={2214} y={246} w={220} fill="#a9cbef" i={0} />
            <Room x={2444} y={246} w={208} fill="#f3d9a6" i={1} />
            <Room x={2662} y={246} w={204} fill="#8cc9c3" i={2} />
            <Room x={2214} y={406} w={220} fill="#ef9f86" i={3} />
            <Room x={2444} y={406} w={208} fill="#a9cbef" i={4} />
            <Room x={2662} y={406} w={204} fill="#7fb2e5" i={5} />
            <Pane x={2316} y={274} />
            <Pane x={2466} y={266} />
            <Pane x={2706} y={270} />
            <Pane x={2790} y={270} />
            <Pane x={2236} y={424} />
            <Pane x={2690} y={424} />
            <path d="M2538 550v-24h26v-24h26v-24h26v-24h36v96Z" fill="#c98f55" />
            <path d="M2538 526h26v-24h26v-24h26v-24h36" stroke="#f3d9b0" strokeWidth="5" fill="none" />
            <path d="M2686 390v-8M2838 390v-8" stroke="#e8eef8" strokeWidth="6" />
            <path d="M2676 344h172q0 40-34 40h-104q-34 0-34-40Z" fill="#f4f8ff" />
            <path d="M2690 344v-30q0-10 12-10h8" stroke="#93a4c0" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
          {pieces.map((piece) => (
            <g key={piece.name} data-new transform="scale(0)">
              {furniture[piece.name]}
            </g>
          ))}
          <path data-new-dark d="M2176 240 2300 96h134l114-38 114 38h118l124 144h-28v320h-672V240Z" fill="#050b18" opacity="0.72" />

          <g data-van transform={`translate(${VAN_START} ${ROAD})`}>
            <VanBack idPrefix="story" />
          </g>
          {pieces.map((piece) => (
            <g key={piece.name} data-box transform="scale(0)">
              <Box label={piece.label} />
            </g>
          ))}
          <g data-van transform={`translate(${VAN_START} ${ROAD})`}>
            <VanFront idPrefix="story" />
          </g>
        </svg>

        <div data-intro className="story-intro absolute inset-x-0 top-0 mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-[20vh]">
          {intro}
        </div>

        <ol className="story-captions pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-7xl px-5 sm:px-8">
          {captions.map((caption) => (
            <li
              key={caption.title}
              data-caption
              className={`absolute top-28 w-[min(30rem,calc(100%-2.5rem))] opacity-0 lg:top-[17vh] ${
                caption.side === "right" ? "lg:right-8" : ""
              }`}
            >
              <h2 className="text-5xl leading-none font-black tracking-tight sm:text-6xl">{caption.title}</h2>
              <p className="mt-4 max-w-sm text-lg leading-relaxed sm:text-xl">{caption.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
