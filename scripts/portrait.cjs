const fs = require("fs");
const src = fs
  .readFileSync(process.argv[2], "utf8")
  .split("function standin(){")[1]
  .split("function hero")[0];
let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-257 0 514 695" width="514" height="695">',
  n = 0,
  mirror = false;
for (const line of src.split("\n")) {
  if (line.includes("for(let s")) mirror = true;
  if (line.includes("c.restore")) mirror = false;
  const m = line.match(/shape\('([^']+)',(.+)\);/);
  if (!m) continue;
  let color = m[2].replaceAll("'", "");
  if (color.startsWith("shade")) {
    const [x, y, X, Y, ...colors] = color.slice(6, -1).split(",");
    svg +=
      '<linearGradient gradientUnits="userSpaceOnUse" id="s' +
      n +
      '" x1="' +
      x +
      '" y1="' +
      y +
      '" x2="' +
      X +
      '" y2="' +
      Y +
      '">' +
      colors
        .map(
          (v, i) =>
            '<stop offset="' +
            i / (colors.length - 1) +
            '" stop-color="' +
            v +
            '"/>',
        )
        .join("") +
      "</linearGradient>";
    color = "url(#s" + n++ + ")";
  }
  for (const scale of mirror ? [1, -1] : [1])
    svg +=
      '<path transform="scale(' +
      scale +
      ' 1)" d="' +
      m[1] +
      '" fill="' +
      color +
      '"/>';
}
fs.writeFileSync("public/portrait.svg", svg + "</svg>");
