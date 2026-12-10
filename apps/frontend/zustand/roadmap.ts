import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { RoadmapState, RoadmapStore } from "./stateTypes"

const roadmapDefault: RoadmapState = {
    data: null,
}

export const useRoadmapStore = create<RoadmapStore>()(
    persist(
        (set) => ({
            ...roadmapDefault,
            setRoadmap: (d) => {
                if (!d || !d.phases) {
                    set({ data: null });
                } else {
                    const mappedPhases = d.phases.map((phase: any) => ({
                        ...phase,
                        name: phase.name,
                        weeks: phase.weeks,
                    }));
                    set({ data: { ...d, phases: mappedPhases } });
                }
            },
        }),
        {
            name: "user-roadmap",
            storage: createJSONStorage(() => localStorage),
            skipHydration: true,
        }
    )
)