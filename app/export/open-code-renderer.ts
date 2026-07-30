import satori from "satori";

import { htmlToStudioTree } from "./core/html-parser";

import { studioNodeToSatori } from "./core/node-to-satori";

import { loadFonts } from "./font-loader";

export async function renderCodeToSvg(html: string, canvas: any) {
  const tree = htmlToStudioTree(html);
  console.log("poon", tree);

  const node = studioNodeToSatori(tree);

  return await satori(node, {
    width: canvas.width ?? 1200,

    height: canvas.height ?? 630,

    fonts: await loadFonts(),
  });
}
