export default function (eleventyConfig) {
  // Copy these folders to the finished site unchanged.
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/media");

  // All news posts, newest first.
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date)
  );

  // "head(3)" keeps the first 3 items of a list. Used for "Latest news" on the home page.
  eleventyConfig.addFilter("head", (arr, n) => (arr || []).slice(0, n));

  // Shows dates as "1 December 2026".
  eleventyConfig.addFilter("dateDisplay", (d) =>
    new Date(d).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
  );

  // "markdown" turns formatted text typed in Pages CMS (paragraphs, bold, links) into web page code.
  // It uses the same Markdown settings as the rest of the site.
  let markdownLibrary;
  eleventyConfig.amendLibrary("md", (md) => {
    markdownLibrary = md;
  });
  eleventyConfig.addFilter("markdown", (text) => markdownLibrary.render(text || ""));

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
