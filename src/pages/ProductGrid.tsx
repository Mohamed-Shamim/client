import { Heading } from "@/components/Heading";
import ProductGridCard from "@/components/ProductGridCard";
import { productsData } from "@/constants/intext";
import React from "react";

export const ProductGrid = () => {
  return (
    <div className="bg-texture py-10 overflow-hidden">
      <div className=" max-w-7xl mx-auto px-8 ">
        <div className="text-center pt-7">
          <Heading size="lg" as="h2">
            <div className="font-extrabold font-bowlby">LATEST DROP</div>
          </Heading>
          <p className="">Grab our freshest designs before they sell out!</p>
        </div>

        <div className="grid w-full grid-cols-1 h-full md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {productsData.map((board) => (
            <ProductGridCard key={board.id} board={board} />
          ))}
        </div>
      </div>
    </div>
  );
};
