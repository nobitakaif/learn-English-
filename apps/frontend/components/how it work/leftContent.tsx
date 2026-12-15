import { motion } from "motion/react"
export function LeftContent(){
    return <div className="flex flex-col gap-3">
        <div >
            <motion.span className="bg-foreground text-highlight font-semibold px-3 py-1 rounded-lg">
                HOW IT WORKS
            </motion.span>
        </div>
        <div>
            <motion.h1 className="text-5xl font-extrabold">
                From a new WORD to a <br />
                known word in <br/>
                <motion.span className="text-primary">
                    Four steps
                </motion.span>
            </motion.h1>
        </div>
    </div>
}