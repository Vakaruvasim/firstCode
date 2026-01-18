"use client";

import React from "react";

export function useViewport() {
  const [vp, setVp] = React.useState({ w: 1024, h: 768 });

  React.useEffect(() => {
    const update = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return vp;
}

