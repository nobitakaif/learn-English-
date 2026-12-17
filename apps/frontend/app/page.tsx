"use client"
import { Button } from "@/components/ui/button";
import  { type App } from "@repo/elysia/app"
import { treaty } from "@elysiajs/eden"
import { client } from "@/config/elysia-client";
import { useState } from "react";
import axios from "axios"
import GenerateRoadMap from "@/components/roadmap/generateRoadmap";
import { RoadmapData, UserView } from "@/components/landing Page/authorizedUser";
import { Navbar } from "@/components/navbar/navbar";
import { Content } from "@/components/LandingPageContent/content";
import { AboutSection } from "@/components/about/aboutSection";
import { Working } from "@/components/how it work/work";
import { ContactPage } from "@/components/contact/ContactPage";
 "@/components/roadmap/generateRoadmap";

 
type UserViewProps = {
   view: RoadmapData;
 };

export default function Page(){

  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<RoadmapData | undefined>()

  return<div className="min-h-screen">
  <Navbar />

  <section id="home"><Content /></section>

  <div className="flex flex-col gap-4 p-5">
    <section id="about">
      <AboutSection />
    </section>

    <section id="how-it-works">
      <Working />
    </section>
  </div>

  <section id="contact">
    <ContactPage />
  </section>
</div>
}