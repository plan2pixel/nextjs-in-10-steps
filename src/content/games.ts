export type Game = { slug: string; name: string; emoji: string; description: string; plays: number };

// The tiny "game catalogue" used by the demo app. The games are real Tinkerbin games; the play counts are made up.
export const games: Game[] = [
  { slug: "bin-catch", name: "Bin Catch", emoji: "🗑️", description: "Balls drop through a field of pegs. Slide the bin to catch them.", plays: 4210 },
  { slug: "paper-plane", name: "Paper Plane", emoji: "✈️", description: "Hold to climb, let go to glide between the clouds.", plays: 3120 },
  { slug: "neon-snake", name: "Neon Snake", emoji: "🐍", description: "The classic snake game, with easy tap controls for phones.", plays: 2875 },
  { slug: "putt-putt", name: "Putt Putt Physics", emoji: "⛳", description: "Nine holes of mini golf with windmills, sand and water.", plays: 1960 },
  { slug: "wobble-tower", name: "Wobble Tower", emoji: "🏗️", description: "Drop odd-shaped blocks and build the tallest tower you can.", plays: 1544 },
  { slug: "draw-the-way", name: "Draw the Way", emoji: "✏️", description: "Draw ramps to roll the ball into the cup.", plays: 1302 },
];
