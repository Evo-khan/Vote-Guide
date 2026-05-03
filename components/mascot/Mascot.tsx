"use client";

import dynamic from "next/dynamic";

const MascotScene = dynamic(() => import("./MascotScene"), {
  ssr: false,
});

export default function Mascot() {
  return <MascotScene />;
}
