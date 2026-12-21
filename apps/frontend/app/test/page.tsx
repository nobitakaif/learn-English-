"use client";

import { Button } from "@/components/ui/button";
import { client } from "@/config/elysia-client";
import { useWordMeaningStore } from "@/zustand/words";

export default function Page() {
    const wordMeaning = useWordMeaningStore((u) => u.word);

//   console.log("length ->", JSON.stringify(word));
    const word = wordMeaning.map((w) => w.text)

    console.log(word)
    
    
    
    return (
        <div>
            
        {wordMeaning.map((w) => (
            <div key={w.text}>
            <strong>{w.text}</strong>: {w.meaning}
            </div>
        ))}

        
        
        </div>
    );
}