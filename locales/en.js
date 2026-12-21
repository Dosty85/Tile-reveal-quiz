// English. To add a language: copy this file (e.g. to de.js), change the "en" key below
// to your language code, translate the values and add a <script> line to index.html.
// Values with {placeholders} keep the placeholders as they are. Plural forms are keyed by
// category (one / few / many / other) as defined by Intl.PluralRules for the language.
window.QUIZ_LOCALES = window.QUIZ_LOCALES || {};
window.QUIZ_LOCALES.en = {
  name: "English",
  strings: {
    title: "Tile Reveal Quiz",
    subtitle: "Uncover the tiles and guess what is in the picture.",
    imagesReady: { one: "{n} image ready", other: "{n} images ready" },

    labelImages: "Images per game",
    labelColumns: "Columns",
    labelRows: "Rows",
    labelStep: "Tiles per press",

    start: "Start quiz",
    chooseFolder: "Choose your own folder",
    fullscreen: "Fullscreen",
    hostView: "Host view",
    home: "Home",
    playAgain: "Play again",

    keySpace: "Space",
    shortcutUncover: "uncover a tile; once revealed, go to the next image",
    shortcutRevealAll: "reveal the whole image",
    shortcutFullscreen: "fullscreen",
    shortcutExitFullscreen: "exit fullscreen",
    shortcutHostView: "host view with the correct answer (move it to your own display)",
    shortcutMouse: "Click a tile to uncover that particular tile.",

    round: "Image {n} / {total}",
    progress: "{n} / {total} uncovered",
    revealAll: "Reveal all",
    uncover: "Uncover",
    nextImage: "Next image",
    loading: "Loading image…",
    loadError: "This image cannot be loaded. Press Space to skip it.",

    endTitle: "That's all!",
    endText: "You have revealed every image.",

    noticeFullscreen: "You can also switch to fullscreen with F11.",
    noticeNoImages: "The image list is empty. Add images and run the generator, or choose a folder.",
    noticeFolderEmpty: "The selected folder contains no supported images.",
    noticeFolderLoaded: "Your folder has been loaded.",
    noticePopupBlocked: "The browser blocked the host view. Allow pop-ups for this page.",

    hostTitle: "Host view – correct answer",
    hostNotRunning: "The quiz is not running yet",
    hostEnd: "End of the quiz",
    hostAnswer: "Correct answer",
    hostUpNext: "Up next",
    hostLast: "this is the last image",
    hostBroken: "The image cannot be loaded – skip it with Space.",
    hostRevealed: "Revealed – the title is now visible on the big screen.",
    hostProgress: "{n} / {total} tiles uncovered",
    hostKeys: "Keys work in this window too: Space / Enter uncover · R reveal all. Toggle fullscreen (F) in the quiz window.",
  },
};
