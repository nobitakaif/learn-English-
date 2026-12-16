import { GoDotFill } from "react-icons/go";
import { motion } from "motion/react"

export function RightContent(){
    return <div className=" h-[70vh] w-full bg-white  rounded-4xl shadow-2xl">
        {/* terminal like */}

            {/* header */}
        <div className="h-15 w-full flex justify-center items-center bg-[#d5e0ebfd] rounded-t-4xl">
            <div className="flex w-[10%] px-3 text-lg">
                <span className="text-red-500">
                    <GoDotFill/>
                </span>
                <span className=" text-yellow-400">
                    <GoDotFill/>
                </span>
                <span className=" text-green-400">
                    <GoDotFill/>
                </span>
            </div>
            <div className="w-[90%]">
                The Scholar - 3 min read
            </div>
        </div>

        {/* Paragraph */}
        <div className="p-9">
            <motion.span className="text-3xl leading-13">
                A shy scholar read an esoteric lexicon by candlelight every night. Each word felt <br />
                <span className="bg-amber-200 border-b-amber-400 border-b-4  rounded-lg p-1"> ephemeral</span>,
                yet he was meticulous in his study.
            </motion.span>
        </div>

        {/* meaning */}
        <div className=" w-full flex flex-col gap-10">
            <div className="flex justify-center items-center">
                <motion.div className="bg-foreground py-3 w-60 px-4 rounded-xl flex flex-col ">
                    <h2 className="text-chart-2 font-semibold">
                        ephemeral
                    </h2>
                    <span className="text-white">
                        lasting a very long time 
                    </span>
                </motion.div>
            </div>
            <div className="px-9 flex gap-2">
                <div className="w-40 h-12 bg-amber-300 rounded-4xl flex justify-center items-center">
                    <span className="text-xl font-semibold">
                        + Save word
                    </span>
                </div>
                <div className=" px-3 h-12 bg-[#d5e0ebfd] rounded-4xl flex justify-center items-center">
                    <span className="text-md font-semibold ">
                        3 words saved today
                    </span>
                </div>
            </div>
        </div>
    </div>
}
