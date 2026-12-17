
import { LeftContent } from "./leftContent";
import { RightContent } from "./RightContent";

export function Working() {
    return (
        <div className="p-3 max-sm:p-2">
            <div className="h-screen rounded-lg w-full flex gap-2 p-10 max-sm:h-auto max-sm:flex-col max-sm:gap-8 max-sm:p-3">

                {/* left content */}
                <div className="w-full p-8 shadow-xl rounded-2xl shadow-secondary-foreground max-sm:p-3 max-sm:shadow-lg">
                    <LeftContent />
                </div>

                {/* right content */}
                <div className="w-full h-full flex justify-center items-center max-sm:h-auto">
                    <RightContent />
                </div>

            </div>
        </div>
    );
}
