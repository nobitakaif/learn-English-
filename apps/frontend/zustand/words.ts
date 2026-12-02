import { create } from "zustand"
import { WordMeaningState, WordMeaningStore } from "./stateTypes"
import { createJSONStorage, persist } from "zustand/middleware"

const wordMeaningDefault: WordMeaningState = {
    word: [],
    meaning : null
}

export const useWordMeaningStore = create<WordMeaningStore>()(
    persist(
        (set) =>({
            ...wordMeaningDefault,
            setWordMeaning : (w ) => set({word : w}),
            clearWordMeaning : () => set({word : [], meaning : null})
        }),{
            name : "word-meaning",
            storage : createJSONStorage(() =>localStorage),
            skipHydration : true,
        }
    )
)

if (typeof window !== "undefined") {
  useWordMeaningStore.persist.rehydrate();
}