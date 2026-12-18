import { createServer } from "node:http";
import { watch } from "chokidar";
import sirv from "sirv";
import { build } from "./build.mjs";
build();
watch("src", {
  ignoreInitial: true,
  awaitWriteFinish: { stabilityThreshold: 150 },
}).on("all", () => {
  try {
    build();
  } catch (error) {
    console.error(error);
  }
});
const port = Number(process.env.PORT || 8080);
createServer(sirv("dist", { dev: true })).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port),
);
