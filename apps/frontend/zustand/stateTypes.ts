
export type Level = "BEGINNER" | "MEDIUM" | "ADVANCE" | "TEST"
export type Occupation = "STUDENT" | "WORKING PROFESSIONAL"
import type { RenderData } from "@/types/roadmap";

export interface UserInfoState {
  name: string
  dob: number | Date
  phoneNumber: number
  occupation: Occupation
  level: Level
  id : string | undefined
}

export interface Phase {
  
  [key: string]: unknown
}

export interface RoadmapData {
  phases: Phase[]
}

export interface RoadmapState {
  data: RenderData | null
}

export interface RoadmapAction {
  setRoadmap: (d: RoadmapData | null) => void
}

export type RoadmapStore = RoadmapState & RoadmapAction


export interface UserInfoAction {
  setName: (name: string) => void
  setDob: (dob: number | Date) => void
  setPhoneNumber: (phoneNumber: number) => void
  setOccupation: (occupation: Occupation) => void
  setLevel: (level: Level) => void
  setId : (id : string) => void
}

export type UserInfoStore = UserInfoState & UserInfoAction

export interface UserDataState {
  token : string | null
}
export interface UserDataAction {
  setToken : (t : any) => void
}
export type UserDataStore = UserDataState & UserDataAction

export type WordItem = {
  text: string;
  meaning: string;
};
export interface WordMeaningState{
  word : WordItem[],
  meaning : string | null
}
export interface WordMeaningAction {
  setWordMeaning: (w: WordItem[]) => void;
  clearWordMeaning: () => void;
}

export type WordMeaningStore = WordMeaningState & WordMeaningAction

export interface StoryState {
  word : string[]
  story : string
  explanation : string
}
export interface StoryAction{
  setExplanation : (w : string) => void,
  setStory : (s : string) => void
}
export type StoryStore = StoryState & StoryAction