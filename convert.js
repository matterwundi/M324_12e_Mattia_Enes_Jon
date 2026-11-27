import fs from "fs";
import MarkdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import markdownItTOC from "markdown-it-table-of-contents";

const inputFile = "README.md";
const outputFile = "README.html";

const md = new MarkdownIt()
  .use(markdownItAnchor)
  .use(markdownItTOC, { markerPattern: /^\[TOC\]/im, includeLevel: [2, 3] });

const markdown = fs.readFileSync(inputFile, "utf-8");
const body = md.render(markdown);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>M324 12e - Generate HTML from Markdown</title>
</head>
<body>
${body}</body>
</html>
`;

fs.writeFileSync(outputFile, html);
console.log(`${outputFile} created`);
