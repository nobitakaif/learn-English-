"use client" 
import { RenderRoadmap } from "@/components/roadmap/renderRoadmap";
import { client } from "@/config/elysia-client";

import { useEffect, useState } from "react";

export default function Page() {
    const [data, setData] = useState<any | null>(null)

    useEffect(() =>{
        (async ()=>{
            const  res = await client.api.v1.roadmap.get({query : {
                roadmap : "beginner"
            }})
            // @ts-ignore
            setData(res.data?.roadmapId.state.data)
        })()
    }, [])

    if(!data){
        return <div>
            loading...
        </div>
    }
    
    console.log("data ->>",data)
    
    return <div>
        <RenderRoadmap data={data} />
    </div>
}