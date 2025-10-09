import React from "react";
import Home from "../pages/Home";
import { ProductGrid } from "@/pages/ProductGrid";
import TextAndImage from "@/pages/TextAndImage";
import VideoBlock from "@/pages/VideoBlock";
import TeamGrid from "@/pages/TeamGrid";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const page = () => {
  return (
    <main>
      <Header />
      <Home />
      <ProductGrid />
      <TextAndImage />
      <VideoBlock />
      <TeamGrid />
      <Footer />
    </main>
  );
};

export default page;
