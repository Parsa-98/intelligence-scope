// Prepares every table in a page's text for the article table style
// (src/styles/article-text.css), without touching the words in it:
//
//  - wraps the table in <div class="tw"> (the rounded frame), or adds the class
//    to a <div> that already holds only the table
//  - makes the first cell of each body row its row heading (<th scope="row">)
//  - copies each column heading onto its cells as data-label, so on a phone
//    each row can show as a card: "Column: value"
//
// Tables that already carry data-label (written by hand) keep their own.
// Used by the article, news, guide and Best Picks layouts on their rendered text.

const plain = (html) =>
  html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function prepareTable(table) {
  const head = table.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i);
  if (!head) return table;
  const labels = [...head[1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => plain(m[1]));

  return table.replace(/<tbody\b[^>]*>[\s\S]*?<\/tbody>/i, (tbody) =>
    tbody.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi, (row, trAttrs, cells) => {
      if (/data-label=/.test(cells)) return row;
      let i = 0;
      const out = cells.replace(/<(td|th)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (cell, tag, attrs, inner) => {
        const n = i++;
        let t = tag.toLowerCase();
        let a = attrs;
        if (n === 0 && t === "td") {
          t = "th";
          if (!/\bscope=/.test(a)) a += ' scope="row"';
        }
        if (labels[n]) a += ` data-label="${attr(labels[n])}"`;
        return `<${t}${a}>${inner}</${t}>`;
      });
      return `<tr${trAttrs}>${out}</tr>`;
    })
  );
}

export function prepareTables(html) {
  if (!html || !/<table\b/i.test(html)) return html;

  // a <div> wrapper that holds only the table becomes the frame
  html = html.replace(
    /<div\b([^>]*)>(\s*<table\b[\s\S]*?<\/table>\s*)<\/div>/gi,
    (whole, attrs, inner) => {
      if (/class="[^"]*\btw\b/.test(attrs)) return whole;
      const a = /class="/.test(attrs)
        ? attrs.replace(/class="([^"]*)"/, 'class="$1 tw"')
        : `${attrs} class="tw"`;
      return `<div${a}>${inner}</div>`;
    }
  );

  // every table: labels and row headings; bare tables get a frame
  const parts = html.split(/(<table\b[\s\S]*?<\/table>)/i);
  return parts
    .map((part, i) => {
      if (i % 2 === 0) return part;
      const before = parts[i - 1];
      const framed = /<div\b[^>]*class="[^"]*\btw\b[^"]*"[^>]*>\s*$/.test(before);
      const t = prepareTable(part);
      return framed ? t : `<div class="tw">${t}</div>`;
    })
    .join("");
}
