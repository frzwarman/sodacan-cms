import React from "react";
import { FizziLogo } from "./FizziLogo";

type Props = {};

export default function Footer({}: Props) {
  return (
    <footer className="bg-[#FEE832] text-[#FE6334]">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-10">
        <FizziLogo />
        <p className="mt-4 text-balance text-center text-base font-medium text-sky-950">
          A concept page, not a real tour. Built along Prismic&apos;s 3D soda
          can course.
        </p>
      </div>
    </footer>
  );
}
