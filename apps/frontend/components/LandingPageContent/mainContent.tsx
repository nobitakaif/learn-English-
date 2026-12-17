
"use client";

import { client } from "@/config/elysia-client";
import { useUserInfoStore } from "@/zustand/userInfo";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

export function LayoutTextFlipDemo() {
    const [feedback, setFeedback] = useState<{ avatar: string }[]>([]);
    const { name } = useUserInfoStore();

    useEffect(() => {
        (() => {
            // const res = client.api.v1.feedback.get()
            // setFeedback(res.data.img)
        })();
    }, []);

    return (
        <div className="h-full p-3 max-sm:px-4 max-sm:py-6">
            <div className="mt-8 flex flex-col max-sm:mt-5">
                <h1 className="text-8xl font-bold max-sm:text-5xl max-sm:leading-[1.15]">
                    Best <br /> way to learn
                </h1>

                <motion.span
                    className="text-chart-2 w-[47%] text-8xl border-2 rounded-md border-highlight-foreground border-dashed max-sm:mt-2 max-sm:w-fit max-sm:text-5xl max-sm:leading-tight max-sm:px-2"
                    whileHover={{}}
                >
                    English
                </motion.span>
            </div>

            <div className="mt-3 max-sm:mt-5">
                <span className="text-lg max-sm:text-base max-sm:leading-relaxed">
                    Be fluent in english in just 90 day. Don't wait for anything just join and start learning from Today
                </span>
            </div>

            {/* feedback section */}
            <div className="mt-8 lg:mt-12 lg:flex lg:items-center max-sm:mt-7">
                <div className="flex justify-center flex-shrink-0 -space-x-4 overflow-hidden lg:justify-start max-sm:justify-start">
                    {feedback.length !== 0 ? (
                        feedback.map((user, index) => (
                            <img
                                key={index}
                                className="inline-block rounded-full w-14 h-14 ring-2 ring-white max-sm:h-11 max-sm:w-11"
                                src={user.avatar}
                                alt="User avatar"
                            />
                        ))
                    ) : (
                        <>
                            <img
                                className="inline-block rounded-full w-14 h-14 ring-2 ring-white max-sm:h-11 max-sm:w-11"
                                src="https://d33wubrfki0l68.cloudfront.net/3bfa6da479d6b9188c58f2d9a8d33350290ee2ef/301f1/images/hero/3/avatar-male.png"
                                alt=""
                            />
                            <img
                                className="inline-block rounded-full w-14 h-14 ring-2 ring-white max-sm:h-11 max-sm:w-11"
                                src="https://d33wubrfki0l68.cloudfront.net/b52fa09a115db3a80ceb2d52c275fadbf84cf8fc/7fd8a/images/hero/3/avatar-female-1.png"
                                alt=""
                            />
                            <img
                                className="inline-block rounded-full w-14 h-14 ring-2 ring-white max-sm:h-11 max-sm:w-11"
                                src="https://d33wubrfki0l68.cloudfront.net/8a2efb13f103a5ae2909e244380d73087a9c2fc4/31ed6/images/hero/3/avatar-female-2.png"
                                alt=""
                            />
                        </>
                    )}
                </div>

                <p className="mt-4 text-lg text-gray-900 lg:mt-0 lg:ml-4 font-pj max-sm:text-sm max-sm:leading-relaxed">
                    Join with <span className="font-bold">4600+ Developers</span> and start getting feedbacks right now
                </p>
            </div>

            <div className="mt-7 max-sm:mt-6">
                <Button className="h-11 w-[50%] text-xl max-sm:w-full max-sm:text-base">
                    {name ? "Continue" : "Start Learning"}
                </Button>
            </div>
        </div>
    );
}
