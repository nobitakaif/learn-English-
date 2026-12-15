"use client";
import { client } from "@/config/elysia-client";
import { useUserInfoStore } from "@/zustand/userInfo";
import { motion } from "motion/react"
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export function LayoutTextFlipDemo() {

    const [feedback, setFeedback] = useState<{ avatar: string }[]>([])
    const {name} = useUserInfoStore()

    console.log("id -> ",name)

    useEffect(() => {
        (() => {
            // const res = client.api.v1.feedback.get()
            // setFeedback(res.data.img)
        })()
    }, [])

    return (
        <div className=" h-full p-3">
            <div className="mt-8 flex flex-col">
                <h1 className="text-8xl font-bold">
                    Best <br /> way to learn
                </h1>
                <motion.span className="text-chart-2 w-[47%] text-8xl border-2 rounded-md border-highlight-foreground border-dashed " whileHover={{

                }}> English </motion.span>
            </div>
            <div className="mt-3">
                <span className="text-lg ">
                    Be fluent in english in just 90 day. Don't wait for anything just join and start learning from Today
                </span>
            </div>

            {/* feeback section */}
            <div className="mt-8 lg:mt-12 lg:flex lg:items-center" >
                <div className="flex justify-center flex-shrink-0 -space-x-4 overflow-hidden lg:justify-start">
                    {
                        feedback.length != 0 ? feedback.map((user) => (
                            <img className="inline-block rounded-full w-14 h-14 ring-2 ring-white" src={user.avatar} alt="" />
                        )) :
                            <>
                                <img className="inline-block rounded-full w-14 h-14 ring-2 ring-white" src="https://d33wubrfki0l68.cloudfront.net/3bfa6da479d6b9188c58f2d9a8d33350290ee2ef/301f1/images/hero/3/avatar-male.png" alt="" />
                                <img className="inline-block rounded-full w-14 h-14 ring-2 ring-white" src="https://d33wubrfki0l68.cloudfront.net/b52fa09a115db3a80ceb2d52c275fadbf84cf8fc/7fd8a/images/hero/3/avatar-female-1.png" alt="" />
                                <img className="inline-block rounded-full w-14 h-14 ring-2 ring-white" src="https://d33wubrfki0l68.cloudfront.net/8a2efb13f103a5ae2909e244380d73087a9c2fc4/31ed6/images/hero/3/avatar-female-2.png" alt="" />
                            </>
                    }

                </div>

                <p className="mt-4 text-lg text-gray-900 lg:mt-0 lg:ml-4 font-pj">Join with <span className="font-bold">4600+ Developers</span> and start getting feedbacks right now</p>
            </div>
            <div className="mt-7 ">{   name ? 
                        <Button className={"h-11 w-[50%] text-xl"}>
                            Continue
                        </Button>
                    : 
                        <Button className={"h-11 w-[50%] text-xl"}>
                            Start Learning
                        </Button>
                }
            </div>
        </div>
    );
}
