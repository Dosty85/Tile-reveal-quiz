// Tile Reveal Quiz – settings. Edit by hand; the image list lives in images.js,
// which is generated from the images/ folder (see README).
window.QUIZ_CONFIG = {
  // "auto" = last choice on this computer, then the browser language, then English.
  // Or force one of the languages from locales/: "en", "cs", ...
  language: "auto",

  // Optional texts. Empty = use the translation. A plain string, or one per language:
  //   title: { en: "Christmas Movie Quiz", cs: "Vánoční filmový kvíz" }
  title: "",
  subtitle: "",
  endTitle: "",
  endText: "",

  imageCount: 0,          // images per game; 0 = all. With more images a random subset is played.
  columns: 10,            // tile grid
  rows: 10,
  tilesPerPress: 1,       // tiles uncovered by one Space / Enter press
  revealDurationMs: 5000, // R: the whole reveal never takes longer than this
  revealTileMs: 100,      // R: pace when only a few tiles are left (shorter reveal)
  shuffle: true,          // false = play images in list order (by file name)
};
