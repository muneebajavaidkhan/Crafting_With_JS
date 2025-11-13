import { greet } from "./greet.js";
greet();

document.getElementById("load").addEventListener("click", () => {
  import("./math.js").then(data => {
    console.log("2 + 3 =", data.add(2, 3));
  });
});
