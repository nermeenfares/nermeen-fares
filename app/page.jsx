"use client";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/Stats";
import { Suspense } from "react";

const LoadingFallback = () => (
  <div className="py-20 flex justify-center">
    <div className="w-8 h-8 border-2 border-[#22d3ee]/30 border-t-[#22d3ee] rounded-full animate-spin" />
  </div>
);

const About = dynamic(() => import("@/components/sections/About"), { ssr: true, loading: () => <LoadingFallback /> });
const Experience = dynamic(() => import("@/components/sections/Experience"), { ssr: true, loading: () => <LoadingFallback /> });
const Speaking = dynamic(() => import("@/components/sections/Speaking"), { ssr: true, loading: () => <LoadingFallback /> });
const Skills = dynamic(() => import("@/components/sections/Skills"), { ssr: true, loading: () => <LoadingFallback /> });
const Services = dynamic(() => import("@/components/sections/Services"), { ssr: true, loading: () => <LoadingFallback /> });
const Projects = dynamic(() => import("@/components/sections/Projects"), { ssr: true, loading: () => <LoadingFallback /> });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true, loading: () => <LoadingFallback /> });
const Footer = dynamic(() => import("@/components/sections/Footer"), { ssr: true, loading: () => <LoadingFallback /> });

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Suspense fallback={<LoadingFallback />}><About /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Experience /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Speaking /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Skills /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Services /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Projects /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Contact /></Suspense>
      <Suspense fallback={<LoadingFallback />}><Footer /></Suspense>
    </>
  );
}