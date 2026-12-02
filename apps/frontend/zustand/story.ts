import { create } from "zustand";
import { StoryState, StoryStore } from "./stateTypes";
import { createJSONStorage, persist } from "zustand/middleware";

const defaultStory : StoryState ={
    word : [],
    story : "",
    explanation : ""
}

export const useStoryStore = create<StoryStore>()(
    persist(
        (set) =>({
            ...defaultStory,
            setExplanation : (s : string) => set({explanation : s}),
            setStory : (s : string) => set({story : s})
        }),{
            name : "story-store",
            storage : createJSONStorage(() => localStorage),
            skipHydration : true
        }
    )
)

if(typeof window !== "undefined"){
    useStoryStore.persist.rehydrate()
}