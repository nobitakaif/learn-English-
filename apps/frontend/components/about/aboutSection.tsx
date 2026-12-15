import { LeftContent } from "./LeftContent";

export function AboutSection(){
    return <div className="h-screen">
            <div className="h-[90vh] w-full flex justify-center items-center pt-10 p-10 bg-secondary-foreground rounded-2xl  shadow-2xl shadow-blue-400">
            {/* Left */}
            <div className=" h-full w-full">
                <LeftContent/>
            </div>
            {/* Right */}
            <div className=" h-full w-full">

            </div>
        </div>
    </div>
}