export function createHtmlDocument(body: string): string {
    return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">

<style>

@page {
    size: A4;
    margin: 20mm;
}

* {
    box-sizing: border-box;
}

html {
    font-size: 16px;
}

body {
    font-family:
        "Segoe UI",
        "Helvetica Neue",
        Arial,
        sans-serif;

    color: #222;
    line-height: 1.65;

    max-width: 800px;
    margin: 0 auto;

    word-wrap: break-word;
}

/* ------------------------- */
/* Headings                  */
/* ------------------------- */

h1,
h2,
h3,
h4,
h5,
h6 {
    font-weight: 600;
    line-height: 1.25;
    margin-top: 1.8em;
    margin-bottom: .6em;
    page-break-after: avoid;
}

h1 {
    font-size: 2.2rem;
    border-bottom: 2px solid #ddd;
    padding-bottom: .35rem;
}

h2 {
    font-size: 1.8rem;
    border-bottom: 1px solid #e5e5e5;
    padding-bottom: .25rem;
}

h3 {
    font-size: 1.45rem;
}

h4 {
    font-size: 1.2rem;
}

h5 {
    font-size: 1rem;
}

h6 {
    font-size: .9rem;
    color: #666;
}

/* ------------------------- */
/* Paragraphs                */
/* ------------------------- */

p {
    margin: 1em 0;
}

/* ------------------------- */
/* Lists                     */
/* ------------------------- */

ul,
ol {
    margin: 1em 0;
    padding-left: 2em;
}

li {
    margin: .3em 0;
}

/* ------------------------- */
/* Links                     */
/* ------------------------- */

a {
    color: #005bbb;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

/* ------------------------- */
/* Images                    */
/* ------------------------- */

img {
    display: block;
    max-width: 100%;
    height: auto;

    margin: 1.5em auto;
}

/* ------------------------- */
/* Blockquotes               */
/* ------------------------- */

blockquote {
    margin: 1.5em 0;
    padding: .75em 1.2em;

    border-left: 4px solid #4a90e2;
    background: #f7f7f7;

    color: #555;
}

/* ------------------------- */
/* Code                      */
/* ------------------------- */

code {
    font-family:
        Consolas,
        "Courier New",
        monospace;

    font-size: .92em;

    background: #f2f2f2;
    padding: .15em .35em;
    border-radius: 4px;
}

pre {
    background: #272822;
    color: #f8f8f2;

    padding: 1rem;

    border-radius: 8px;

    overflow-x: auto;

    page-break-inside: avoid;
}

pre code {
    background: transparent;
    color: inherit;
    padding: 0;
}

/* ------------------------- */
/* Tables                    */
/* ------------------------- */

table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.5em 0;
}

th,
td {
    border: 1px solid #d8d8d8;
    padding: .6em;
}

th {
    background: #f3f3f3;
    text-align: left;
}

/* ------------------------- */
/* Horizontal Rule           */
/* ------------------------- */

hr {
    border: none;
    border-top: 1px solid #ddd;
    margin: 2em 0;
}

/* ------------------------- */
/* Print                     */
/* ------------------------- */

pre,
table,
blockquote,
img {
    page-break-inside: avoid;
}

h1,
h2,
h3 {
    page-break-after: avoid;
}

</style>

</head>

<body>

${body}

</body>

</html>
`;
}