
import { MotorbikeIcon } from "lucide-react"
import { motion } from "motion/react"


const Tags = [{
        color : "chart-1", 
        text : "ephemeral"
    },
    {
        color : "chart-2", 
        text : "meticulous"
    },
    {
        color : "chart-3", 
        text : "palpable"
    },
    {
        color : "chart-4", 
        text : "ameliorate"
    },
    {
        color : "chart-5", 
        text : "eloquence"
    }]

export function LeftContent(){
    return <div className="flex flex-col gap-2">
        {/* tag */}
        <motion.div className="">
            <motion.span className="rounded-xl border-highlight w-sm px-4 py-1 border-2 font-semibold text-highlight">
                ABOUT FLUENT-PATH
            </motion.span>
        </motion.div>

        {/* Title */}
        <motion.div className="flex flex-col gap-6">
            <motion.h1 className="text-7xl font-extrabold text-secondary">
                A place to learn <br/>
                English <motion.span className="text-chart-1">
                    at you own <br /> pace.
                </motion.span>
            </motion.h1>
            <motion.p className="text-md font-semibold text-border">
                There are no timed tests and no long word lists. <br />
                You read, you check what you do not know, and you keep going. <br />
                The platform keeps track of the words you meet.
            </motion.p>
        </motion.div>

        {/* down button */}
        <motion.div className="flex lg:h-70 max-w-[560px] items-center  ">
            <motion.div
                // variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
            >
                {Tags.map((tag) => (
                <motion.span
                    key={tag.text}
                    // variants={chip}
                    whileHover={{ scale: 1.08, rotate: -2 }}
                    className={`rounded-full px-5 py-3 text-xl font-bold border-popover border-2 cursor-default text-sidebar-accent  bg-${tag.color} shadow-md shadow-amber-400`}
                >
                    {tag.text}
                </motion.span>
                ))}
            </motion.div>
            </motion.div>
    </div>
}