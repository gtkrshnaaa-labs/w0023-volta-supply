(function (App) {
  'use strict';

  App.POSTS = [
  {
    "slug": "why-through-hole",
    "title": "Why we still build through-hole",
    "category": "Bench notes",
    "date": "2026-11-20",
    "readTime": "4 min read",
    "excerpt": "Easy repairs, visible joints, and a board you can live with for twenty years.",
    "quote": "A module should outlast the fashion for it, and that starts with a board a person can fix.",
    "body": [
      "Through-hole parts cost more and take longer to place, but every joint can be inspected, reflowed, and replaced on a kitchen table.",
      "We keep the schematics printed in the box so an owner or a local tech can trace a fault without reverse engineering the board."
    ],
    "related": "sawtooth-tower-vco",
    "image": "assets/images/items/sawtooth-tower-vco.png"
  },
  {
    "slug": "calibrating-one-volt-per-octave",
    "title": "Calibrating one volt per octave",
    "category": "Technical guide",
    "date": "2026-10-24",
    "readTime": "5 min read",
    "excerpt": "A patient trimmer routine before any oscillator leaves the shop.",
    "quote": "One volt per octave is a promise; we check it across five octaves before it ships.",
    "body": [
      "The oscillator warms for twenty minutes, then we trim the low end, the high end, and the mid slope in turn.",
      "Each module gets a sticker with its measured tracking range and the name of the person who set it."
    ],
    "related": "fold-filter-12",
    "image": "assets/images/items/fold-filter-12.png"
  },
  {
    "slug": "a-small-rack-for-small-rooms",
    "title": "A small rack for small rooms",
    "category": "Patch notes",
    "date": "2026-09-19",
    "readTime": "4 min read",
    "excerpt": "Why six well-chosen modules beat a wall of possibility.",
    "quote": "A compact rack gets played more when every input has a job.",
    "body": [
      "Start with one sound source, one filter, one modulation source, and one way to shape volume.",
      "Add only when you find yourself borrowing the same function from another module every session."
    ],
    "related": "mixer-four-two",
    "image": "assets/images/items/mixer-four-two.png"
  },
  {
    "slug": "inside-the-spring-tank",
    "title": "Inside the spring tank",
    "category": "Bench notes",
    "date": "2026-08-21",
    "readTime": "3 min read",
    "excerpt": "Why a real spring sounds like no algorithm and how we drive it safely.",
    "quote": "The three springs in the tank are long enough to hear every bend and crash of the room.",
    "body": [
      "A spring reverb is a mechanical instrument: the springs ring, bounce, and pick up knocks from the workbench.",
      "We add a drive stage so a hot synth signal stays clean at the input, and a low cut so the tank never muddies the bass."
    ],
    "related": "spring-tank-echo",
    "image": "assets/images/items/spring-tank-echo.png"
  }
];
})(window.VoltaSupplyApp = window.VoltaSupplyApp || {});
