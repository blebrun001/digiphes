export default function (eleventyConfig) {
  const pathPrefix = process.env.PATH_PREFIX || "/digiphes/";

  eleventyConfig.addPassthroughCopy("assets");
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
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
