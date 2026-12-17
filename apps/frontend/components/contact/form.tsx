import { motion } from "motion/react"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"
import { toast } from "sonner"

export function ContactForm() {
    return <motion.div className="h-8xl w-2xl bg-background rounded-2xl p-4 mx-6">
        <div className=" flex flex-col gap-5">
            <div>
                <motion.h1 className="text-2xl font-bold"> Send us a message </motion.h1>
            </div>
            <div className="flex flex-col gap-4 font-semibold">
                <div>
                    <label>Name</label>
                    <Input placeholder="Your name"/>
                </div>
                <div>
                    <label>Email</label>
                    <Input placeholder="you@example.com"/>
                </div>
                <div>
                    <label>Your message</label>
                    <Textarea placeholder="How can we help?" className="h-35"/>
                </div>
            </div>
            <div>
                <Button onClick={()=>{
                    toast.success("message send")
                }} 
                    className={"hover:bg-highlight bg-foreground w-full h-12 cursor-pointer text-xl font-bold"}>
                    Send message
                </Button>
            </div>
        </div>
    </motion.div>
}