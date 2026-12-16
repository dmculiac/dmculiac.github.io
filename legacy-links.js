'use strict';
const legacy = {
  "motivation": "motivation.html#motivation",
  "modes": "motivation.html#modes",
  "particles": "motivation.html#particles",
  "play": "motivation.html#play",
  "time": "motivation.html#time",
  "description": "motivation.html#description",
  "kagome": "motivation.html#kagome",
  "tilt": "motivation.html#tilt",
  "links": "motivation.html#links",
  "atlas": "formation-atlas.html#atlas",
  "relax": "formation-atlas.html#relax",
  "ratio": "formation-atlas.html#ratio",
  "scale": "formation-atlas.html#scale",
  "remaining": "formation-atlas.html#remaining",
  "methodological-charter": "charter.html#methodological-charter",
  "methodological-charter-heading": "charter.html#methodological-charter-heading",
  "charter": "charter.html#charter",
  "comparative-models": "charter.html#comparative-models",
  "comparative-models-heading": "charter.html#comparative-models-heading",
  "philosophy": "philosophy.html#philosophy",
  "methods": "methods.html#methods",
  "findings": "findings.html#findings",
  "basement": "notebook.html#basement",
  "about": "about.html#about"
};
const fragment = location.hash.slice(1);
if ((location.pathname === '/' || location.pathname === '/index.html') && Object.hasOwn(legacy, fragment)) {
  location.replace(legacy[fragment]);
}
