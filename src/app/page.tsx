"use client";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Circle,
  Flame,
  HomeIcon,
  Play,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { createAvatar } from "@dicebear/core";
import { avataaarsNeutral } from "@dicebear/collection";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

export default function Home() {
  const avatar = createAvatar(avataaarsNeutral, {
    seed: "Riley",
    scale: 90,
  });

  const languages = [
    { code: "pt", name: "Portuguese", flag: "🇵🇹" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "it", name: "Italian", flag: "🇮🇹" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "ko", name: "Korean", flag: "🇰🇷" },
    { code: "zh", name: "Chinese", flag: "🇨🇳" },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  return (
    <main className="w-screen min-h-screen flex flex-col items-start justify-center gap-5 p-7">
      <nav className="w-full border-2 border-border shadow-glow mx-auto bg-card/70 backdrop-blur-md rounded-xl flex items-center justify-between px-10 py-5">
        <h1 className="text-primary font-pixel">LingoQuest</h1>
        <div className="flex items-center justify-center gap-2">
          <Button className="p-4 text-white bg-secondary hover:bg-secondary hover:shadow-neon transition duration-300">
            <HomeIcon />
          </Button>
          <Button
            variant={"ghost"}
            className="p-4 text-white hover:shadow-neon transition duration-300"
          >
            <h1>PLAY</h1>
          </Button>
          <Button
            variant={"ghost"}
            className="p-4 text-white hover:shadow-neon transition duration-300"
          >
            <BarChart />
          </Button>
        </div>
        <div className="flex items-center justify-center gap-5">
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-primary font-pixel text-sm">LVL.1</h1>
            <h1 className="text-muted-foreground font-pixel text-sm">250xp</h1>
          </div>
          <div className="aspect-square rounded-full border-2 border-primary w-10 overflow-hidden">
            <img
              src={avatar.toDataUri()}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </nav>
      <section className="w-full h-full bg-background/50 border-2 border-border backdrop-blur-xs flex flex-col items-center justify-between p-4 lg:p-8 gap-8 rounded-xl">
        <h1 className="text-5xl text-primary animate-glow">Lingo Quest</h1>
        <p className="max-w-96 text-center text-muted-foreground">
          Learn languages through fun fill-in-the-blanks exercises, earn xp and
          top the charts
        </p>
        <div className="w-full flex flex-col items-center justify-center gap-3">
          <div className="w-5/6 flex items-center justify-center gap-2">
            <div className="p-4 w-1/4 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <Trophy className="text-amber-500 size-8" />
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary">LVL.1</h1>
                <h2 className="text-muted-foreground">LEVEL</h2>
              </div>
            </div>
            <div className="p-4 w-1/4 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <Flame className="text-amber-500 size-8" />
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary">7 Days</h1>
                <h2 className="text-muted-foreground">STREAK</h2>
              </div>
            </div>
            <div className="p-4 w-1/4 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <Target className="text-emerald-500 size-8" />
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary">80%</h1>
                <h2 className="text-muted-foreground">ACCURACY</h2>
              </div>
            </div>
            <div className="p-4 w-1/4 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <Circle className="text-fuchsia-500 size-8" />
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary">45</h1>
                <h2 className="text-muted-foreground">TOTAL</h2>
              </div>
            </div>
          </div>
          <div className="w-5/6 flex items-center justify-center gap-1">
            <div className="p-4 w-1/2 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary">SELECT LANGUAGE</h1>
                <h2 className="text-muted-foreground">
                  choose the language you're learning
                </h2>
              </div>
              <Select
                value={selectedLanguage || ""}
                onValueChange={setSelectedLanguage}
              >
                <SelectTrigger className="font-pixel text-xs bg-transparent w-1/2 border-2 border-border shadow-pixel">
                  <SelectValue placeholder="Choose Language..." />
                </SelectTrigger>
                <SelectContent className="font-pixel text-xs bg-card border-2 border-border shadow-glow">
                  {languages.map((lang) => (
                    <SelectItem
                      key={lang.code}
                      value={lang.code}
                      className="hover:bg-primary/10 focus:bg-primary/20"
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 w-1/2 flex flex-col items-center justify-center gap-3 border-2 border-border mx-auto bg-card/70 backdrop-blur-md rounded-xl">
              <Play className="text-primary animate-float size-16" />
              <div className="flex flex-col items-center justify-center gap-0">
                <h1 className="text-primary text-2xl">START QUEST</h1>
                <h2 className="text-muted-foreground">
                  ready to forge your skills?
                </h2>
              </div>
              <Button
                disabled={!selectedLanguage}
                className={`w-1/2 h-12 shadow ${
                  selectedLanguage ? "shadow-glow" : ""
                }`}
              >
                {selectedLanguage ? "BEGIN" : "SELECT LANGUAGE"}
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-5 w-full mt-10">
          <h1 className="text-primary ml-16">Game Features</h1>
          <div className="w-5/6 flex items-center justify-between">
            <div className="flex flex-col items-center justify-center gap-2">
              <Target className="text-red-500 size-12" />
              <h1 className="text-white">Fill in the blanks</h1>
              <p className="text-muted-foreground text-sm text-center">
                Complete senteces with missing words
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <Zap className="fill-yellow-500 text-yellow-500 size-12" />
              <h1 className="text-white">Earn XP & Levels</h1>
              <p className="text-muted-foreground text-sm text-center">
                Level up your language skills
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <Trophy className="text-amber-500 size-12" />
              <h1 className="text-white">Unlock achievements</h1>
              <p className="text-muted-foreground text-sm text-center">
                Collect badges and trophies
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
