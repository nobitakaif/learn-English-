
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const HOLD_MS = 3000;
const MOVE_S = 0.5;

const items = [
    {
        steps: "01",
        title: "Your background",
        description:
            "Tell us about your background and phone number so that we can send daily new words on your WhatsApp.",
    },
    {
        steps: "02",
        title: "Generate roadmap",
        description:
            "Based on your info, we generate a 90-day roadmap to help you become fluent in English.",
    },
    {
        steps: "03",
        title: "Daily activity",
        description:
            "See your activity and stay consistent. Complete your daily task based on the roadmap.",
    },
    {
        steps: "04",
        title: "Read stories & research papers",
        description:
            "Read stories and research papers on your favorite subject and grow in confidence.",
    },
];

export function LeftContent() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setActive((prev) => (prev + 1) % items.length);
        }, HOLD_MS + MOVE_S * 1000);

        return () => clearInterval(id);
    }, []);

    return (
        <div className="flex flex-col gap-6 max-sm:gap-5">

            <div>
                <span className="rounded-lg bg-foreground px-3 py-1 font-semibold text-highlight max-sm:text-xs">
                    HOW IT WORKS
                </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight max-sm:text-3xl max-sm:leading-[1.2]">
                From a new word to a
                <br className="max-sm:hidden" />
                {" "}known word in
                <br className="max-sm:hidden" />
                <span className="text-primary">four steps.</span>
            </h1>

            {/* Steps */}
            <ul className="flex w-full flex-col gap-2 max-sm:gap-3">
                {items.map((item, i) => {
                    const isActive = active === i;

                    return (
                        <motion.li
                            key={item.steps}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="relative flex items-center gap-4 rounded-3xl h-23 bg-white p-4 max-sm:h-auto max-sm:min-h-[88px] max-sm:gap-3 max-sm:rounded-2xl max-sm:p-3"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="active-step"
                                    className="absolute inset-0 rounded-3xl bg-foreground max-sm:rounded-2xl"
                                    transition={{
                                        duration: MOVE_S,
                                        ease: "easeInOut",
                                    }}
                                />
                            )}

                            <span
                                className={`relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-extrabold transition-colors duration-500 max-sm:size-10 max-sm:text-sm ${
                                    isActive
                                        ? "bg-highlight text-foreground"
                                        : "bg-secondary text-foreground"
                                }`}
                            >
                                {item.steps}
                            </span>

                            <div className="relative z-10 min-w-0">
                                <h3
                                    className={`text-xl font-bold transition-colors duration-500 max-sm:text-base ${
                                        isActive
                                            ? "text-white"
                                            : "text-foreground"
                                    }`}
                                >
                                    {item.title}
                                </h3>

                                <p
                                    className={`text-sm leading-snug transition-colors duration-500 max-sm:text-xs max-sm:leading-relaxed ${
                                        isActive
                                            ? "text-white/75"
                                            : "text-foreground/70"
                                    }`}
                                >
                                    {item.description}
                                </p>
                            </div>
                        </motion.li>
                    );
                })}
            </ul>
        </div>
    );
}
