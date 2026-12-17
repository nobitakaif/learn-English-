
import { GoDotFill } from "react-icons/go";
import { motion } from "motion/react";

export function RightContent() {
    return (
        <div className="h-[70vh] w-full bg-white rounded-4xl shadow-2xl max-sm:h-auto max-sm:rounded-2xl">

            {/* Header */}
            <div className="h-15 w-full flex justify-center items-center bg-[#d5e0ebfd] rounded-t-4xl max-sm:h-12 max-sm:rounded-t-2xl">
                <div className="flex w-[10%] px-3 text-lg max-sm:w-[22%] max-sm:px-2 max-sm:text-sm">
                    <span className="text-red-500">
                        <GoDotFill />
                    </span>
                    <span className="text-yellow-400">
                        <GoDotFill />
                    </span>
                    <span className="text-green-400">
                        <GoDotFill />
                    </span>
                </div>

                <div className="w-[90%] text-sm max-sm:w-[78%] max-sm:text-xs">
                    The Scholar - 3 min read
                </div>
            </div>

            
            <div className="p-9 max-sm:p-5">
                <motion.span className="text-3xl leading-13 max-sm:text-lg max-sm:leading-[2]">
                    A shy scholar read an esoteric lexicon by candlelight every night. Each word felt{" "}
                    <span className="bg-amber-200 border-b-amber-400 border-b-4 rounded-lg p-1">
                        ephemeral
                    </span>
                    , yet he was meticulous in his study.
                </motion.span>
            </div>

            {/* Meaning */}
            <div className="w-full flex flex-col gap-10 max-sm:gap-6">

                <div className="flex justify-center items-center">
                    <motion.div className="bg-foreground py-3 w-60 px-4 rounded-xl flex flex-col max-sm:w-[80%] max-sm:py-3 max-sm:px-3">
                        <h2 className="text-chart-2 font-semibold max-sm:text-sm">
                            ephemeral
                        </h2>

                        <span className="text-white max-sm:text-sm">
                            lasting a very long time
                        </span>
                    </motion.div>
                </div>

                <div className="px-9 flex gap-2 max-sm:px-4 max-sm:gap-2 max-sm:pb-5">

                    <div className="w-40 h-12 bg-amber-300 rounded-4xl flex justify-center items-center max-sm:h-10 max-sm:flex-1">
                        <span className="text-xl font-semibold max-sm:text-sm">
                            + Save word
                        </span>
                    </div>

                    <div className="px-3 h-12 bg-[#d5e0ebfd] rounded-4xl flex justify-center items-center max-sm:h-10 max-sm:flex-1 max-sm:px-2">
                        <span className="text-md font-semibold max-sm:text-xs max-sm:text-center">
                            3 words saved today
                        </span>
                    </div>

                </div>
            </div>
        </div>
    );
}
