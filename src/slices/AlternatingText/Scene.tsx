"use client";

import FloatingCan from "@/components/FloatingCan";
import { Environment } from "@react-three/drei";
import { useRef, useState } from "react";
import { SodaCanProps } from "@/components/SodaCan";
import { Group } from "three";
import gsap from "gsap";
import { calm } from "@/hooks/calm";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// the records these songs are from, in the order of the texts
const FLAVORS: SodaCanProps["flavor"][] = [
  "innerspeaker",
  "slowRush",
  "lonerism",
];

const BG_COLORS = ["#FFA6D5", "#E9CFF6", "#CBEF9A"];

/** One can beside the texts. It changes sides and turns up another label for each of them. */
export default function Scene() {
  const canRef = useRef<Group>(null);
  const spinRef = useRef<Group>(null);
  const turns = useRef(0);
  const [flavor, setFlavor] = useState(FLAVORS[0]);

  useGSAP(() => {
    if (!canRef.current) return;
    const sections = gsap.utils.toArray(".alternating-section");
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".alternating-text-view",
        endTrigger: ".alternating-text-container",
        pin: true,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
    sections.forEach((section, index) => {
      if (!canRef.current) return;

      // every text turns up its own can: one quick turn, the label changes on the way
      ScrollTrigger.create({
        trigger: section as Element,
        start: "top center",
        end: "bottom center",
        onToggle: ({ isActive }) => {
          if (!isActive || !spinRef.current) return;
          const next = FLAVORS[index % FLAVORS.length];
          if (calm()) return setFlavor(next);
          // to a whole number of turns, also when the last turn was cut off half way
          gsap.to(spinRef.current.rotation, {
            y: ++turns.current * Math.PI * 4,
            duration: 0.9,
            ease: "power2.inOut",
            overwrite: true,
          });
          gsap.delayedCall(0.4, setFlavor, [next]);
        },
      });

      if (index === 0) return;

      const isOdd = index % 2 !== 0;

      scrollTl
        .to(canRef.current.position, {
          x: isOdd ? -1 : 1,
          ease: "circ.inOut",
          delay: 0.5,
        })
        .to(
          canRef.current.rotation,
          {
            y: isOdd ? ".4" : "-.4",
            ease: "back.inOut",
          },
          "<",
        )
        .to(".alternating-text-container", {
          backgroundColor: gsap.utils.wrap(BG_COLORS, index),
        });
    });
  });

  return (
    <group ref={canRef} position={[1, 0, 0]} rotation-y={-0.3}>
      <group ref={spinRef}>
        <FloatingCan flavor={flavor} />
      </group>
      <Environment files={"/hdr/lobby.hdr"} environmentIntensity={1.5} />
    </group>
  );
}

/** Where there is no room beside the words, every text has a can of its own above it, and both scroll together. */
export function CanAbove({ index }: { index: number }) {
  const ref = useRef<Group>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const trigger = gsap.utils.toArray<Element>(".alternating-section")[index];
    if (index === 0)
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".alternating-text-container",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        })
        .to(
          ".alternating-text-container",
          { backgroundColor: BG_COLORS[1], duration: 0.4 },
          0.4,
        )
        .to(
          ".alternating-text-container",
          { backgroundColor: BG_COLORS[2], duration: 0.4 },
          1.4,
        )
        .to({}, { duration: 0.2 });
    if (!calm())
      gsap.from(ref.current.rotation, {
        y: -Math.PI * 1.5,
        ease: "power1.out",
        scrollTrigger: {
          trigger,
          start: "top bottom",
          end: "top top",
          scrub: 0.6,
        },
      });
  });

  return (
    <group ref={ref} rotation-y={index % 2 ? 0.3 : -0.3} scale={1.5}>
      <FloatingCan flavor={FLAVORS[index % FLAVORS.length]} />
      <Environment files={"/hdr/lobby.hdr"} environmentIntensity={1.5} />
    </group>
  );
}
