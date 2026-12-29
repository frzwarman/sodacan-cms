"use client";

import { Bounded } from "@/components/Bounded";
import { asText, Content } from "@prismicio/client";
import {
  PrismicRichText,
  PrismicText,
  SliceComponentProps,
} from "@prismicio/react";
import { View } from "@react-three/drei";
import { useWide } from "@/hooks/useWide";
import Scene, { CanAbove } from "./Scene";

/**
 * Props for `AlternatingText`.
 */
export type AlternatingTextProps =
  SliceComponentProps<Content.AlternatingTextSlice>;

/**
 * Component for "AlternatingText" Slices.
 */
const AlternatingText = ({ slice }: AlternatingTextProps): JSX.Element => {
  const isWide = useWide();

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="alternating-text-container relative bg-yellow-300 text-sky-950"
    >
      <div>
        <div className="relative grid">
          {isWide && (
            <View className="alternating-text-view absolute left-1/2 top-0 -ml-[50vw] h-screen w-screen">
              <Scene />
            </View>
          )}
          {slice.primary.text_group.map((item, index) => (
            <div
              key={asText(item.heading)}
              className="alternating-section grid h-screen place-content-center gap-x-12 gap-y-6 md:landscape:grid-cols-2 md:landscape:place-content-stretch md:landscape:place-items-center"
            >
              {!isWide && (
                <View className="h-[46vh] w-[calc(100vw-2rem)]">
                  <CanAbove index={index} />
                </View>
              )}
              <div
                className={
                  index % 2 === 0 ? "col-start-1" : "md:landscape:col-start-2"
                }
              >
                <h2 className="text-balance text-6xl font-bold">
                  <PrismicText field={item.heading} />
                </h2>
                <div className="mt-4 text-xl">
                  <PrismicRichText field={item.body} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Bounded>
  );
};

export default AlternatingText;
