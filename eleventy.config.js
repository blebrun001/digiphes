import { execFileSync } from "node:child_process";

export default function (eleventyConfig) {
  const pathPrefix = process.env.PATH_PREFIX || "/digiphes/";
  const outputDir = pathPrefix === "/" ? "_site-dev" : "_site";

  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy({ "node_modules/three/build/three.module.js": "assets/vendor/three/three.module.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/three/build/three.core.js": "assets/vendor/three/three.core.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/three/examples/jsm/loaders/GLTFLoader.js": "assets/vendor/loaders/GLTFLoader.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/three/examples/jsm/utils/BufferGeometryUtils.js": "assets/vendor/utils/BufferGeometryUtils.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/three/examples/jsm/objects/MarchingCubes.js": "assets/vendor/objects/MarchingCubes.js" });
  eleventyConfig.ignores.add("_site-dev/**");
  eleventyConfig.ignores.add("styles/**");
  eleventyConfig.addWatchTarget("styles/daisy.css");
  eleventyConfig.on("eleventy.before", () => {
    execFileSync("./node_modules/.bin/tailwindcss", ["-i", "styles/daisy.css", "-o", `${outputDir}/assets/css/daisy.css`, "--minify"], { stdio: "inherit" });
  });
  eleventyConfig.ignores.add("AGENTS.md");
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("technical-projects-website-brief.md");
  eleventyConfig.ignores.add("technology-stack-brief.md");

  eleventyConfig.addFilter("siteUrl", (value = "/") => {
    const cleanPrefix = pathPrefix === "/" ? "" : pathPrefix.replace(/\/$/, "");
    const cleanValue = String(value).startsWith("/") ? value : `/${value}`;
    return `${cleanPrefix}${cleanValue}` || "/";
  });

  eleventyConfig.addFilter("sortByOrder", (items = []) =>
    [...items].sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0)),
  );
  eleventyConfig.addFilter("formatIndex", (value) => String(value).padStart(2, "0"));

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: outputDir,
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
