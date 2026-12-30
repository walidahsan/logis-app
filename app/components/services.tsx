"use client";

import { useState, type ReactNode } from "react";
import { Box, furniture } from "./furniture";
import { CheckIcon } from "./icons";
import { Van } from "./van";

function At({ x, y = 300, s = 1, children }: { x: number; y?: number; s?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
}

function Scene({ floor, children }: { floor: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
      <path d="M-600 288h1800v60H-600Z" fill={floor} />
      {children}
    </svg>
  );
}

type Service = { title: string; wall: string; text: string; points: string[]; art: ReactNode };

const homeServices: Service[] = [
  {
    title: "House removals",
    wall: "bg-[#0a4fa3]",
    text: "Removals for flats and houses, with careful loading, secure transport and safe delivery.",
    points: ["Collected from your door", "Large and bulky items loaded with care", "Unloaded at your new address"],
    art: (
      <Scene floor="#083f84">
        <At x={300} s={1.75}>{furniture.sofa}</At>
        <At x={128} s={1.5}>{furniture.lamp}</At>
        <At x={478} s={1.5}><Box label="LIVING" /></At>
        <At x={472} y={219} s={1.15}><Box label="BOOKS" /></At>
        <At x={548} s={1.2}>{furniture.plant}</At>
      </Scene>
    ),
  },
  {
    title: "Furniture removals",
    wall: "bg-[#a4503a]",
    text: "One sofa or a whole room. We collect and deliver beds, wardrobes, appliances and other bulky items.",
    points: ["Single items welcome", "Marketplace purchases collected", "From homes and businesses"],
    art: (
      <Scene floor="#863f2d">
        <At x={300} s={1.9}>{furniture.wardrobe}</At>
        <At x={128} s={1.35}>{furniture.bed}</At>
        <At x={412} s={1.6}>{furniture.fridge}</At>
        <At x={520} s={1.7}>{furniture.lamp}</At>
      </Scene>
    ),
  },
  {
    title: "Packing",
    wall: "bg-[#7c4a1f]",
    text: "We pack and protect furniture, valuables and household belongings before they travel.",
    points: ["We agree what needs packing", "Belongings boxed and organised", "Furniture protected for handling"],
    art: (
      <Scene floor="#613816">
        <At x={250} s={2}><Box label="KITCHEN" /></At>
        <At x={362} s={2}><Box label="BED 1" /></At>
        <At x={306} y={192} s={2}><Box label="FRAGILE" /></At>
        <At x={478} s={1.5}><Box label="BATH" /></At>
        <At x={136} s={1.5}><Box label="TOYS" /></At>
        <At x={136} y={219} s={1.5}>{furniture.plant}</At>
        <g transform="translate(478 193)">
          <circle r="25" fill="#38bdf8" />
          <circle r="11" fill="#7c4a1f" />
        </g>
      </Scene>
    ),
  },
];

const moreServices: Service[] = [
  {
    title: "Storage",
    wall: "bg-[#3a4a68]",
    text: "Space for furniture, boxes and household belongings between moves, for a short or long stay.",
    points: ["Collected as part of your move", "Prepared and packed for storing", "Delivered back when you need it"],
    art: (
      <Scene floor="#2c3a54">
        <path d="M176 300V84h248v216" fill="#16223a" />
        <path d="M166 74h268v26H166Z" fill="#f5b02e" />
        <path d="M176 100h248v14H176ZM176 118h248v10H176Z" fill="#93a4c0" />
        <At x={226} s={1.4}><Box label="BED 2" /></At>
        <At x={302} s={1.4}><Box label="LOFT" /></At>
        <At x={262} y={224} s={1.4}><Box label="BOOKS" /></At>
        <At x={378} s={1.2}>{furniture.lamp}</At>
        <At x={520} s={1.4}><Box label="GARAGE" /></At>
        <At x={84} s={1.5}>{furniture.plant}</At>
      </Scene>
    ),
  },
  {
    title: "Long distance",
    wall: "bg-[#0e3a78]",
    text: "Moves between towns and cities across the UK, with careful loading, secure transport and clear route pricing.",
    points: ["Routes across the UK", "Clear pricing for your route", "Unloaded at the delivery address"],
    art: (
      <Scene floor="#0b1830">
        <circle cx="470" cy="70" r="30" fill="#ffd48a" />
        <path d="M-600 240q300-120 620-40t380-50 400 40 500-20v118H-600Z" fill="#0b2a58" />
        <path d="M-600 314h1800" stroke="#46608c" strokeWidth="5" strokeDasharray="44 34" />
        <At x={128} y={306}><Van idPrefix="distance" /></At>
      </Scene>
    ),
  },
  {
    title: "Man and van",
    wall: "bg-[#1c6a4a]",
    text: "For smaller loads: a few items, a student room, the end of a tenancy or a move at short notice.",
    points: ["Student and room moves", "Short notice where we have space", "Help with loading and unloading"],
    art: (
      <Scene floor="#15543a">
        <At x={300} s={1.7}><Box label="ROOM 12" /></At>
        <At x={296} y={208} s={1.2}>{furniture.plant}</At>
        <At x={176} s={1.7}>{furniture.lamp}</At>
        <At x={432} s={1.35}>{furniture.desk}</At>
        <At x={84} s={1.3}><Box label="KIT" /></At>
      </Scene>
    ),
  },
  {
    title: "Office removals",
    wall: "bg-[#14555c]",
    text: "Desks, chairs, files and business equipment, moved with as little disruption as possible.",
    points: ["Planned around your schedule", "Equipment and documents prepared", "Unloaded ready for your team"],
    art: (
      <Scene floor="#0e4147">
        <At x={300} s={1.45}>{furniture.desk}</At>
        <At x={478} s={1.5}><Box label="FILES" /></At>
        <At x={478} y={219} s={1.5}><Box label="DESK 4" /></At>
        <At x={118} s={1.7}>{furniture.plant}</At>
        <At x={552} s={1.1}><Box label="CABLES" /></At>
      </Scene>
    ),
  },
];

function Row({ services, start }: { services: Service[]; start: number }) {
  const [active, setActive] = useState(start);

  return (
    <div className="flex flex-col gap-3 lg:h-[31rem] lg:flex-row">
      {services.map((service, i) => {
        const open = i === active;
        const id = `service-${service.title.toLowerCase().replaceAll(" ", "-")}`;
        return (
          <article
            key={service.title}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
            className={`relative flex min-w-0 flex-col overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:basis-0 ${service.wall} ${
              open ? "lg:grow-[2.6]" : "lg:grow"
            }`}
          >
            <div className={`relative transition-[height] duration-700 lg:h-auto lg:flex-1 ${open ? "h-48" : "h-28"}`}>
              {service.art}
            </div>
            <div className="relative bg-night/90 px-6 pt-5 pb-6">
              <h3 className="text-[1.35rem] leading-tight font-black tracking-tight lg:whitespace-nowrap">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="cursor-pointer text-left after:absolute after:inset-x-0 after:top-0 after:h-18"
                >
                  {service.title}
                </button>
              </h3>
              <div
                id={id}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="lg:w-[29rem]">
                    <p className="pt-3 leading-relaxed">{service.text}</p>
                    <ul className="mt-4 flex flex-col gap-2 text-white">
                      {service.points.map((point) => (
                        <li key={point} className="flex gap-2.5">
                          <CheckIcon className="mt-0.5 size-5 text-gold" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Services() {
  return (
    <div className="flex flex-col gap-3">
      <Row services={homeServices} start={0} />
      <Row services={moreServices} start={1} />
    </div>
  );
}
