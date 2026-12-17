
import { motion } from "motion/react";
import { Separator } from "../ui/separator";

const steps = [
    {
        steps: "01",
        title: "Students",
        description: "Build the vocabulary you need to improve your communication skills.",
        color: "text-highlight",
    },
    {
        steps: "02",
        title: "Working professionals",
        description: "Learn clear everyday English in short sessions that fit a busy day.",
        color: "text-[#f0b060]",
    },
    {
        steps: "03",
        title: "Self learners",
        description: "Study at your own speed, with no teacher or schedule required.",
        color: "text-[#6fb2e6]",
    },
];

export function RightContent() {
    return (
        <div className="h-full flex justify-center items-center max-sm:h-auto max-sm:items-start">
            <div className="flex w-full flex-col">

                
                <span className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-[#ffc873] max-sm:text-xs">
                    Who it is for
                </span>

                <Separator className="h-0.5 bg-white/20" />

                {steps.map((item, i) => (
                    <motion.div
                        key={item.steps}
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.12 }}
                    >
                        <div className="flex items-baseline gap-6 py-8 max-sm:gap-4 max-sm:py-5">
                            <span className={`w-16 shrink-0 text-5xl font-extrabold ${item.color} max-sm:w-10 max-sm:text-3xl`}>
                                {item.steps}
                            </span>

                            <div className="flex flex-col gap-2 max-sm:gap-1">
                                <h3 className="text-3xl font-bold text-white max-sm:text-xl">
                                    {item.title}
                                </h3>

                                <p className="text-lg leading-relaxed text-white/70 max-sm:text-sm max-sm:leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>

                        <Separator className="h-0.5 bg-white/20" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
