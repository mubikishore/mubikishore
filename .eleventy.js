module.exports = function (eleventyConfig) {
  eleventyConfig.addDateParsing((value) => {
    if (typeof value === "string" && !/^\d{4}-\d{2}-\d{2}/.test(value)) {
      const date = new Date(value + " UTC");
      if (!isNaN(date)) return date;
    }
  });

  // "2026-10-10" -> "10 October 2026" (matches the old client-side format)
  eleventyConfig.addFilter("readableDate", (value) => {
    if (!value) return "";
    const date = new Date(String(value).slice(0, 10) + "T00:00:00");
    if (isNaN(date)) return String(value);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  });

  eleventyConfig.addPassthroughCopy("static");
  eleventyConfig.addPassthroughCopy("admin");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
  };
};
