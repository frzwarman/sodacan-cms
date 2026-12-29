"use client";

import FloatingCan from "@/components/FloatingCan";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import { Group } from "three";
import gsap from "gsap";
import { calm } from "@/hooks/calm";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = { isDesktop: boolean };

export default function Scene({ isDesktop }: Props) {
  const can1Ref = useRef<Group>(null);
  const can2Ref = useRef<Group>(null);
  const can3Ref = useRef<Group>(null);
  const can4Ref = useRef<Group>(null);
  const can5Ref = useRef<Group>(null);

  const can1GroupRef = useRef<Group>(null);
  const can2GroupRef = useRef<Group>(null);

  const groupRef = useRef<Group>(null);
  const FLOAT_SPEED = 1.5;

  useGSAP(
    () => {
      if (
        !can1Ref.current ||
        !can2Ref.current ||
        !can3Ref.current ||
        !can4Ref.current ||
        !can5Ref.current ||
        !can1GroupRef.current ||
        !can2GroupRef.current ||
        !groupRef.current
      )
        return;

      if (!isDesktop) {
        // a phone is 1.24 units wide, a tablet held upright 2: one can above the title, one under the button, both leave upwards with the first scroll
        const wider = innerWidth / innerHeight / 0.46;
        gsap.set(groupRef.current.scale, { x: 0.62, y: 0.62, z: 0.62 });
        gsap.set(can1Ref.current.position, {
          x: -0.68 * wider,
          y: -2.36,
        });
        gsap.set(can1Ref.current.rotation, { z: -0.5 });
        gsap.set(can2Ref.current.position, {
          x: 0.97 * wider,
          y: 1.2,
        });
        gsap.set(can2Ref.current.rotation, { z: 0.5 });
        [can3Ref, can4Ref, can5Ref].forEach((can) =>
          gsap.set(can.current!.position, { y: 9 }),
        );
        if (!calm()) {
          gsap.from(can1GroupRef.current.position, {
            y: -3,
            duration: 1.4,
            ease: "back.out(1.4)",
          });
          gsap.from(can2GroupRef.current.position, {
            y: 3,
            duration: 1.4,
            ease: "back.out(1.4)",
          });
        }
        gsap.to(groupRef.current.position, {
          y: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "50% top",
            scrub: 1,
          },
        });
        return;
      }

      gsap.set(can1Ref.current.position, { x: -1.7 });
      gsap.set(can1Ref.current.rotation, { z: -0.5 });

      gsap.set(can2Ref.current.position, { x: 1.7 });
      gsap.set(can2Ref.current.rotation, { z: 0.5 });

      gsap.set(can3Ref.current.position, { y: 5, z: 2 });
      gsap.set(can4Ref.current.position, { x: 2, y: 4, z: 2 });
      gsap.set(can5Ref.current.position, { y: -5 });

      const introTl = gsap.timeline({
        defaults: {
          duration: 1.4,
          ease: "back.out(1.4)",
        },
      });

      if (window.scrollY < 20 && !calm()) {
        introTl
          .from(
            can1GroupRef.current.position,
            {
              y: -3.2,
              x: 1,
            },
            0,
          )
          .from(
            can1GroupRef.current.rotation,
            {
              z: 3,
            },
            0,
          )
          .from(
            can2GroupRef.current.position,
            {
              y: 3.2,
              x: 1,
            },
            0,
          )
          .from(
            can2GroupRef.current.rotation,
            {
              z: 3,
            },
            0,
          );
      }

      const scrollTl = gsap.timeline({
        defaults: {
          duration: 2,
        },
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      scrollTl
        .to(groupRef.current.rotation, {
          y: calm() ? 0 : Math.PI * 2,
        })
        .to(can1Ref.current.position, { x: -0.2, y: -0.7, z: -0.2 }, 0)
        .to(can1Ref.current.rotation, { z: 0.3 }, 0)

        .to(can2Ref.current.position, { x: 1, y: -0.2, z: -1 }, 0)
        .to(can2Ref.current.rotation, { z: 0 }, 0)

        .to(can3Ref.current.position, { x: -0.3, y: 0.5, z: -1 }, 0)
        .to(can3Ref.current.rotation, { z: -0.1 }, 0)

        .to(can4Ref.current.position, { x: 0, y: -0.3, z: 0.5 }, 0)
        .to(can4Ref.current.rotation, { z: 0.3 }, 0)

        .to(can5Ref.current.position, { x: 0.3, y: 0.5, z: -0.5 }, 0)
        .to(can5Ref.current.rotation, { z: -0.25 }, 0)

        .to(
          groupRef.current.position,
          {
            x: 1,
            duration: 3,
            ease: "sine.inOut",
          },
          1.3,
        );
    },
    { dependencies: [isDesktop], revertOnUpdate: true },
  );

  return (
    <group ref={groupRef}>
      <group ref={can1GroupRef}>
        <FloatingCan ref={can1Ref} flavor="festival" floatSpeed={FLOAT_SPEED} />
      </group>
      <group ref={can2GroupRef}>
        <FloatingCan ref={can2Ref} flavor="tribune" floatSpeed={FLOAT_SPEED} />
      </group>
      <group>
        <FloatingCan
          ref={can3Ref}
          flavor="innerspeaker"
          floatSpeed={FLOAT_SPEED}
        />
      </group>
      <group>
        <FloatingCan ref={can4Ref} flavor="lonerism" floatSpeed={FLOAT_SPEED} />
      </group>
      <group>
        <FloatingCan ref={can5Ref} flavor="slowRush" floatSpeed={FLOAT_SPEED} />
      </group>

      <Environment files="/hdr/lobby.hdr" environmentIntensity={1.5} />
    </group>
  );
}
