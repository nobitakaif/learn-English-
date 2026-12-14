import { LeftContent } from "./LeftContent";

export function AboutSection(){
    return <div className="h-screen w-full flex justify-center items-center pt-10 p-10 bg-secondary-foreground rounded-2xl">
        {/* Left */}
        <div className=" h-full w-full">
            <LeftContent/>
        </div>
        {/* Right */}
        <div className=" h-full w-full">

        </div>
    </div>
}