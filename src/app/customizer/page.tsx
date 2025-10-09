import { Button } from "@/components/Button";
import { Heading } from "@/components/Heading";
import { Logo } from "@/components/Logo";
import Link from "next/link";
import React from "react";
import { CustomizerControlsProviderProps } from "./context";
import Preview from "./Preview";
export default async function page() {
  const customizerSettings = await getCustomizerSettings("board_customizer");

  const { wheel, metals, deck } = customizerSettings;

  const defaultWheel = wheel[0];
  const defaultDeck = deck[0];
  const defaultTruck = metals[0];
  const defaultBolt = metals[0];

  const wheelTextureUrl = wheel
    .map((texture) => asImageSrc(texture.texture))
    .filter((url): url is string => Boolean(url));

  const deckTextureUrl = deck
    .map((texture) => asImageSrc(texture.texture))
    .filter((url): url is string => Boolean(url));

  return (
    <div className="flex min-h-screen flex-col lg:flex-row ">
      <CustomizerControlsProviderProps
        defaultWheel={defaultWheel}
        defaultBolt={defaultBolt}
        defaultDeck={defaultDeck}
        defaultTruck={defaultTruck}
      >
        <div className=" relative aspect-square shrink-0 bg-[#3a414a] lg:aspect-auto lg:grow">
          <div className="absolute inset-0">
            <Preview
              deckTextureUrl={deckTextureUrl}
              wheelTextureUrl={wheelTextureUrl}
            />
          </div>
          <Link href="/" className="absolute left-6 top-6">
            <Logo className="h-12 text-white" />
          </Link>
        </div>
        <div className="grow bg-texture bg-zinc-900 text-white p-5 lg:w-96 lg:shrink-0 lg:grow-0">
          <Heading as="h1" size="lg" className="mb-6 mt-0 font-bold">
            {" "}
            Build your board
          </Heading>

          <Button color="lime" icon="plus">
            Add to cart
          </Button>
        </div>
      </CustomizerControlsProviderProps>
    </div>
  );
}
