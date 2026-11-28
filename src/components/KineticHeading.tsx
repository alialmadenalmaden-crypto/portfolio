"use client";

import React from "react";
import { motion } from "framer-motion";

export function KineticHeading({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const words = text.split(" ").filter(Boolean);

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.55,
            delay: idx * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block me-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
