/* theme.js — the settings that make this hunt its own.
   app.js and tool.html read these; colors live in theme.css. */
window.THEME = {
  name: "Treat Crawl",
  storageKey: "treatCrawlFrederick:progress",   // unique per site, so hunts on the same phone don't mix
  toolKey: "treatCrawlFrederick:toolSource",
  defaultMascot: "donut",                        // used when a stop doesn't name one
  successMsg: "Sweet! You solved it 🎉",
  finishEmojis: "🎉🍩🎉",
  particles: { shape: "sprinkle", colors: ["#F07AA5", "#7CCFB7", "#FFD166", "#B79FD1", "#7EC4F2"] }
};
