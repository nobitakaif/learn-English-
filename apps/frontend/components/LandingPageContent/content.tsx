import { DemoContent } from "./demoContent";
import { LayoutTextFlipDemo } from "./mainContent";

export function Content(){
    return <div className="h-full w-full flex justify-center items-center p-5 max-sm:flex max-sm:flex-col">
        {/* Left */}
            <div className="h-full w-full lg:mt-10 ">
                <LayoutTextFlipDemo/>
            </div>
        {/* Right */}
        <div className=" h- w-full flex justify-center items-center">
            <DemoContent/>
        </div>
        
    </div>
}