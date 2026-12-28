import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomeExhibition } from "@/components/home/HomeExhibition";

export default function HomePage() {
  return (
    <>
      <Navbar tone="light" />
      <main>
        <HomeExhibition />
      </main>
      <Footer />
    </>
  );
}
