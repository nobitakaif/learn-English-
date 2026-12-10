
"use client";

import { useState } from "react";
import axios from "axios";
import { Button } from "../ui/button";
import { DailyPlan, RenderData } from "@/types/roadmap";
import { RenderRoadmap } from "./renderRoadmap";

export default function GenerateRoadMap() {
  const [data, setData] = useState<RenderData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateRoadmap() {
    try {
      setIsLoading(true);
      setError("");

      const res = await axios.get(
        "http://localhost:8080/api/roadmap?occupation=bio_engineer"
      );

      const roadmap = res.data.state.data;

      setData(roadmap);
    } catch (err) {
      console.error(err);
      setError("Unable to generate roadmap. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleStartDay(day: DailyPlan) {
    console.log("Selected day:", day);

  }

  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6">

      {!data && !isLoading && (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-semibold">
            Start your English journey
          </h1>

          <p className="max-w-md text-center text-sm text-muted-foreground">
            Generate your personalized 90-day roadmap and
            start improving your English every day.
          </p>

          <Button onClick={generateRoadmap}>
            Generate Roadmap
          </Button>
        </div>
      )}

      {isLoading && (
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="animate-pulse text-sm text-muted-foreground">
            Creating your personalized roadmap...
          </p>
        </div>
      )}

      {error && (
        <div className="space-y-3 text-center">
          <p className="text-sm text-red-500">{error}</p>
          <Button onClick={generateRoadmap}>Try again</Button>
        </div>
      )}

      {data && !isLoading && (
        <RenderRoadmap
          data={data}
          onStartDay={handleStartDay}
        />
      )}
    </div>
  );
}
