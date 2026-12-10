"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import { LineSpinner } from "ldrs/react"
import "ldrs/react/LineSpinner.css"
import { ArrowLeft, ChevronsRight } from "lucide-react"
import type { RenderData } from "@/types/roadmap";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { UserLevel } from "@/components/userInfo/level"
import { UserQualification } from "@/components/userInfo/qualification"
import { UserInfo } from "@/components/userInfo/user_info"
import { RenderRoadmap } from "@/components/roadmap/renderRoadmap"
import { useUserInfoStore } from "@/zustand/userInfo"
import { useRouter } from "next/navigation"
import { useRoadmapStore } from "@/zustand/roadmap"
import { client } from "@/config/elysia-client"
import { toast } from "sonner"
import { userUserDataStore } from "@/zustand/userTokenData"
import { RoadmapData } from "@/zustand/stateTypes"

enum INFO_STATE { name, occupation, level }

// TODO : if user is already gave their info if they again try to visit /info page then they can't because user will send unnecessary request or try to update it again 

export default function Page() {
  const [state, setState] = useState<INFO_STATE>(INFO_STATE.name)
  const [isLoading, setIsLoading] = useState(false)
  const { data, setRoadmap } = useRoadmapStore(d => d)
  const id = useUserInfoStore(u => u.id)

  const name = useUserInfoStore((s) => s.name)
  const occupation = useUserInfoStore((s) => s.occupation)
  const level = useUserInfoStore((s) => s.level)
  const phoneNumber = useUserInfoStore((u) => u.phoneNumber)
  const date = useUserInfoStore((u) => u.dob)


  const setToken = userUserDataStore(u => u.setToken)

  const router = useRouter()

  useEffect(() => {
    useUserInfoStore.persist.rehydrate()
  }, [])
  useEffect(() => {
    if (data) {
      router.push("/roadmap")
    }
  }, [data, router])

  const handleNext = async () => {
    console.log("name -> ", name, "phonenumber -> ", phoneNumber, "occupation -> ", occupation, "level -> ", level, "dob -> ", date)
    if (state < INFO_STATE.level) {
      setState((p) => p + 1)
      return
    }
    try {
      setIsLoading(true)
 
      if (!id) {
        toast.error("id is not present !")
        return
      }
      const res = await client.api.v1.user.info.post({
        dob: Date(),
        level: level,
        occupation: occupation,
        phoneNumber: phoneNumber,
        name: name,
      }, {
        query: {
          id: id
        }
      })

      const roadmap = await client.api.v1.roadmap.get({
        query: {
          roadmap: level.toLowerCase() as "beginner" | "medium" | "advance"
        }
      })

      if(roadmap.status == 400 || !roadmap.data){
        return toast.error("something went wrong here!")
      }
      
      if (roadmap.status === 200 && "roadmapId" in roadmap.data) {
        const saved = roadmap.data.roadmapId as unknown as {
          state: { data: RoadmapData }
        }
        setRoadmap(saved.state.data)

        router.push("/roadmap")
      }


    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="h-screen w-full flex justify-center items-center">
        <span>Generating Roadmap </span><LineSpinner size="40" stroke="3" speed="1" color="black" />

      </div>
    )
  }


  return (
    <div className="h-screen w-full flex justify-center items-center">
      <Card className="lg:h-100 lg:w-150 flex flex-col shadow-2xl bg-card-foreground">
        <CardTitle className="flex justify-start">
          <ArrowLeft
            className={`h-8 w-8 text-chart-2 lg:ml-3 hover:bg-[#2c5375] rounded-sm ${state === INFO_STATE.name ? "cursor-not-allowed opacity-50" : "cursor-pointer"
              }`}
            onClick={() => state > INFO_STATE.name && setState((p) => p - 1)}
          />
          <div className="text-secondary font-bold w-full text-2xl mr-12 text-center">
            User Details
          </div>
        </CardTitle>

        <CardContent>
          {state === INFO_STATE.name && <UserInfo />}
          {state === INFO_STATE.occupation && <UserQualification />}
          {state === INFO_STATE.level && <UserLevel />}
        </CardContent>

        <CardFooter className="p-0 bg-transparent m-2 border-none mt-auto lg:mb-4">
          <Button className="text-2xl h-10 w-full cursor-pointer" onClick={handleNext}>
            <span>{state === INFO_STATE.level && "Generate Roadmap"}</span>
            <ChevronsRight className="shrink-0 size-6" size={44} />
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}