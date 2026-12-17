
import { motion } from "motion/react";

const Tags = [
    { color: "chart-1", text: "ephemeral" },
    { color: "chart-2", text: "meticulous" },
    { color: "chart-3", text: "palpable" },
    { color: "chart-4", text: "ameliorate" },
    { color: "chart-5", text: "eloquence" }
];

export function LeftContent() {
    return (
        <div className="flex flex-col gap-2 max-sm:gap-4">

            
            <motion.div>
                <motion.span className="rounded-xl border-highlight w-sm px-4 py-1 border-2 font-semibold text-highlight max-sm:text-xs max-sm:px-3 max-sm:py-1">
                    ABOUT FLUENT-PATH
                </motion.span>
            </motion.div>

            
            <motion.div className="flex flex-col gap-6 max-sm:gap-4">
                <motion.h1 className="text-7xl font-extrabold text-secondary max-sm:text-4xl max-sm:leading-[1.2]">
                    A place to learn
                    <br className="max-sm:hidden" />
                    <span className="max-sm:block">English </span>
                    <motion.span className="text-chart-1">
                        at you own
                        <br className="max-sm:hidden" />
                        <span className="max-sm:inline"> pace.</span>
                    </motion.span>
                </motion.h1>

                <motion.p className="text-md font-semibold text-border max-sm:text-sm max-sm:leading-relaxed">
                    There are no timed tests and no long word lists.
                    <br className="max-sm:hidden" />
                    You read, you check what you do not know, and you keep going.
                    <br className="max-sm:hidden" />
                    The platform keeps track of the words you meet.
                </motion.p>
            </motion.div>

            <motion.div className="flex lg:h-70 max-w-[560px] items-center max-sm:h-auto max-sm:mt-2 max-sm:items-start">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-3 max-sm:gap-2"
                >
                    {Tags.map((tag) => (
                        <motion.span
                            key={tag.text}
                            whileHover={{ scale: 1.08, rotate: -2 }}
                            className={`rounded-full px-5 py-3 text-xl font-bold border-popover border-2 cursor-default text-sidebar-accent bg-${tag.color} shadow-md shadow-amber-400 max-sm:px-3 max-sm:py-2 max-sm:text-sm`}
                        >
                            {tag.text}
                        </motion.span>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}
