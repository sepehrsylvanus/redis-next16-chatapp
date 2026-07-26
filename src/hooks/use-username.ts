import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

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

export const useUsername = () => {
  const [username, setUsername] = useState("");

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

  return { username };
};
