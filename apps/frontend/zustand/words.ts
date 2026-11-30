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
            setWordMeaning : (w :string[]) => set({word : w})
        }),{
            name : "word-meaning",
            storage : createJSONStorage(() =>localStorage),
            skipHydration : true,
        }
    )
)