// The three hunts, in order. Each difference names the spot a click must
// land near (in the shared 600x450 picture space) and the words the game
// uses to celebrate finding it. Difficulty rises: fewer seconds, more
// differences, smaller changes.
import { drawHarbor } from "./scene-harbor.js";
import { drawBakery } from "./scene-bakery.js";
import { drawObservatory } from "./scene-observatory.js";

export const LEVELS = [
  {
    name: "Lantern Harbor at Dusk",
    seconds: 120,
    draw: drawHarbor,
    intro: "Seven changes hide in the harbor lights. Big, fair, and glowing — warm up your eyes.",
    differences: [
      { x: 508, y: 64, r: 36, label: "The moon lost a bite" },
      { x: 80, y: 127, r: 38, label: "The lighthouse beam went out" },
      { x: 328, y: 254, r: 27, label: "A harbor window went dark" },
      { x: 378, y: 202, r: 29, label: "One string lantern changed colour" },
      { x: 342, y: 330, r: 40, label: "The big sail changed colour" },
      { x: 428, y: 104, r: 29, label: "An extra gull joined the sky" },
      { x: 78, y: 394, r: 31, label: "The crate mark changed" },
    ],
  },
  {
    name: "The Corner Bakery",
    seconds: 110,
    draw: drawBakery,
    intro: "Eight changes among the buns and jam jars. The cat is not telling.",
    differences: [
      { x: 300, y: 50, r: 35, label: "The middle lamp changed colour" },
      { x: 252, y: 104, r: 39, label: "The clock jumped three hours" },
      { x: 273, y: 175, r: 35, label: "The menu changed its mind" },
      { x: 480, y: 114, r: 31, label: "One jam jar changed flavour" },
      { x: 330, y: 282, r: 31, label: "An extra loaf appeared" },
      { x: 96, y: 258, r: 29, label: "The plant lost its flower" },
      { x: 310, y: 244, r: 27, label: "A cherry went missing" },
      { x: 538, y: 312, r: 29, label: "The cat got a new collar" },
    ],
  },
  {
    name: "Starlight Observatory Garden",
    seconds: 100,
    draw: drawObservatory,
    intro: "Ten small changes under the stars. Slow down, sweep in rows, trust the edges.",
    differences: [
      { x: 452, y: 66, r: 29, label: "A constellation star went missing" },
      { x: 148, y: 156, r: 31, label: "The weather vane turned around" },
      { x: 310, y: 127, r: 31, label: "The telescope band changed colour" },
      { x: 176, y: 232, r: 27, label: "The round dome window went dark" },
      { x: 470, y: 260, r: 29, label: "The owl lost its heart" },
      { x: 356, y: 322, r: 27, label: "An extra firefly lit up" },
      { x: 420, y: 356, r: 29, label: "A path lamp changed colour" },
      { x: 499, y: 375, r: 31, label: "The bench book changed colour" },
      { x: 150, y: 404, r: 29, label: "The pond lily closed" },
      { x: 92, y: 420, r: 29, label: "One tulip changed colour" },
    ],
  },
];
