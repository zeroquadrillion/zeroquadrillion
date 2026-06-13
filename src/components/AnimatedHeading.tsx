import { motion } from "motion/react";

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  wordDelay?: number;
}

export default function AnimatedHeading({
  text,
  className = "",
  tag = "h2",
  delay = 0,
  wordDelay = 0.04,
}: AnimatedHeadingProps) {
  const words = text.split(" ");
  const Tag = tag;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: wordDelay,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "110%",
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
    visible: {
      y: "0%",
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
  };

  return (
    <Tag className={`${className} overflow-hidden inline-flex flex-wrap`}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-10%" }}
        className="inline-flex flex-wrap"
      >
        {words.map((word, index) => (
          <span
            key={index}
            className="inline-block overflow-hidden mr-[0.25em] py-[0.1em] -my-[0.1em]"
          >
            <motion.span
              variants={wordVariants}
              className="inline-block origin-bottom"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
