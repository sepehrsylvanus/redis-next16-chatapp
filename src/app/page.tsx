"use client";
import { client } from "@/lib/client";
import { useMutation } from "@tanstack/react-query";
import { nanoid } from "nanoid";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ANIMALS = [
  "Dog",
  "Cat",
  "Lion",
  "Tiger",
  "Elephant",
  "Giraffe",
  "Zebra",
  "Horse",
  "Cow",
  "Sheep",
  "Goat",
  "Pig",
  "Chicken",
  "Duck",
  "Goose",
  "Turkey",
  "Rabbit",
  "Deer",
  "Bear",
  "Wolf",
  "Fox",
  "Monkey",
  "Gorilla",
  "Chimpanzee",
  "Kangaroo",
  "Koala",
  "Panda",
  "Sloth",
  "Otter",
  "Raccoon",
  "Squirrel",
  "Hedgehog",
  "Bat",
  "Mouse",
  "Rat",
  "Hamster",
  "Guinea Pig",
  "Camel",
  "Donkey",
  "Buffalo",
  "Bison",
  "Rhinoceros",
  "Hippopotamus",
  "Leopard",
  "Cheetah",
  "Jaguar",
  "Hyena",
  "Crocodile",
  "Alligator",
  "Turtle",
  "Tortoise",
  "Snake",
  "Lizard",
  "Chameleon",
  "Iguana",
  "Frog",
  "Toad",
  "Salamander",
  "Octopus",
  "Squid",
  "Jellyfish",
  "Crab",
  "Lobster",
  "Shrimp",
  "Starfish",
  "Seahorse",
  "Dolphin",
  "Whale",
  "Shark",
  "Seal",
  "Walrus",
  "Penguin",
  "Eagle",
  "Hawk",
  "Falcon",
  "Owl",
  "Parrot",
  "Sparrow",
  "Pigeon",
  "Crow",
  "Raven",
  "Peacock",
  "Flamingo",
  "Swan",
  "Pelican",
  "Woodpecker",
  "Hummingbird",
  "Butterfly",
  "Bee",
  "Ant",
  "Spider",
  "Scorpion",
  "Dragonfly",
  "Grasshopper",
  "Ladybug",
  "Mosquito",
  "Fly",
  "Moth",
  "Snail",
  "Worm",
];

const STORAGE_KEY = "chat_username";

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `anonymous-${word}-${nanoid(5)}`;
};

export default function Home() {
  const [username, setUsername] = useState("");
  const [displayedHeading, setDisplayedHeading] = useState("");
  const [displayedSubtitle, setDisplayedSubtitle] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const router = useRouter();

  const headingRef = useRef("");
  const subtitleRef = useRef("");

  useEffect(() => {
    const headingText = ">private_chat";
    const subtitleText = "A private, self-destructing chat room.";

    let headingIndex = 0;
    let subtitleIndex = 0;
    let isTypingHeading = true;

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    const typeInterval = setInterval(() => {
      if (isTypingHeading) {
        if (headingIndex < headingText.length) {
          headingRef.current += headingText[headingIndex];
          setDisplayedHeading(headingRef.current);
          headingIndex++;
        } else {
          isTypingHeading = false;
        }
      } else {
        if (subtitleIndex < subtitleText.length) {
          subtitleRef.current += subtitleText[subtitleIndex];
          setDisplayedSubtitle(subtitleRef.current);
          subtitleIndex++;
        } else {
          clearInterval(typeInterval);
          clearInterval(cursorInterval);
          setShowCursor(false);
        }
      }
    }, 80);

    return () => {
      clearInterval(typeInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setUsername(stored);
        return;
      }

      const generated = generateUsername();
      localStorage.setItem(STORAGE_KEY, generated);
      setUsername(generated);
    };

    main();
  }, []);

  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post();

      if (res.status === 200) {
        router.push(`/room/${res.data?.roomId}`);
      }
    },
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-green-500">
            {displayedHeading}

            {showCursor && (
              <span className="inline-block w-2 h-5 bg-green-500 ml-1 animate-pulse">
                |
              </span>
            )}
          </h1>
          <p className="text-zinc-500 text-sm font-mono">
            {displayedSubtitle}
            {showCursor && displayedSubtitle.length === 0 && (
              <span className="inline-block w-2 h-5 bg-zinc-500 ml-1 animate-pulse">
                |
              </span>
            )}
          </p>
        </div>

        <div className="border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-md">
          <div className="space-y-5">
            <label className="flex items-center text-zinc-500">
              Your Identity
            </label>

            <div className="flex items-center gap-3">
              <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-sm text-zinc-400 font-mono">
                {username}
              </div>
            </div>
          </div>

          <button
            onClick={() => createRoom()}
            className="w-full bg-zinc-100 text-black p-3 text-sm font-bold hover:bg-zinc-50 hover:text-black transition-colors mt-2 cursor-pointer disabled:opacity-50"
          >
            CREATE SECURE ROOM
          </button>
        </div>
      </div>
    </main>
  );
}
