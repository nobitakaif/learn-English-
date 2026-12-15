import { LeftContent } from "./leftContent";

export function Working(){
    return <div className="p-3">
            <div className="h-screen rounded-lg  w-full flex gap-2 p-10  ">
            {/* left content */}
            <div className=" w-full p-8 shadow-xl rounded-2xl shadow-secondary-foreground">
                <LeftContent/>
            </div>
            {/* right content */}
            <div className="w-full">
                
            </div>
        </div>
    </div>
}