"use client";
import Image from "next/image";
import hero1 from "../public/heroimages/hero1.png";
import hero2 from "../public/heroimages/hero2.png";
import hero3 from "../public/heroimages/hero3.png";
import { Button } from "../lib/ui/button";
import { useState } from "react";
const Hero = () => {
  const [activeTab, setActiveTab] = useState("Organize Applications");
  return (
    <section>
      {/* hero images section with tabls */}
      <div className="container mx-auto px-4 ">
        <div className="mx-auto max-w-6xl">
          {/* tabs */}
          <div className="flex gap-2 justify-center mb-8">
            <Button
              onClick={() => setActiveTab("Organize Applications")}
              className={`rounded-lg px-6 text-sm font-medium transistion-colors ${activeTab === "Organize Applications" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Organise Applications
            </Button>
            <Button
              onClick={() => setActiveTab("Get hired")}
              className={`rounded-lg px-6 text-sm font-medium transistion-colors ${activeTab === "Get hired" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Get Hired
            </Button>
            <Button
              onClick={() => setActiveTab("Manage Boards")}
              className={`rounded-lg px-6 text-sm font-medium transistion-colors ${activeTab === "Manage Boards" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Manage Boards
            </Button>
          </div>
          <div className="relative mx-auot max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">
            {activeTab === "Organize Applications" && (
              <Image
                src={hero1}
                alt="Organize Applications"
                width={1200}
                height={800}
              />
            )}
            {activeTab === "Get hired" && (
              <Image src={hero2} alt="Get hired" width={1200} height={800} />
            )}{" "}
            {activeTab === "Manage Boards" && (
              <Image
                src={hero3}
                alt="Manage Baords"
                width={1200}
                height={800}
              />
            )}{" "}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
