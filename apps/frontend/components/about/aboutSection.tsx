
import { LeftContent } from "./LeftContent";
import { RightContent } from "./RightContent";

export function AboutSection() {
    return (
        <div className="h-screen flex flex-col justify-center items-center max-sm:h-auto max-sm:min-h-screen max-sm:py-5">
            <div className="h-[90vh] w-full flex justify-center items-center pt-10 p-10 bg-secondary-foreground rounded-2xl shadow-2xl shadow-blue-400 max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-10 max-sm:p-5 max-sm:py-8">
                
                {/* Left */}
                <div className="h-full w-full max-sm:h-auto">
                    <LeftContent />
                </div>

                {/* Right */}
                <div className="h-full w-full max-sm:h-auto">
                    <RightContent />
                </div>
            </div>
        </div>
    );
}
