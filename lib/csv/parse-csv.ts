/** Minimal RFC 4180-style parser (commas, quotes, newlines). */

export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  const s = input.replace(/^\uFEFF/, "");

  function pushField() {
    row.push(field);
    field = "";
  }

  function pushRow() {
    pushField();
    rows.push(row);
    row = [];
  }

  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;

    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') {
          field += '"';
          i++;
          continue;
        }
        inQuotes = false;
        continue;
      }
      field += c;
      continue;
    }

    if (c === '"') {
      inQuotes = true;
      continue;
    }
    if (c === ",") {
      pushField();
      continue;
    }
    if (c === "\n") {
      pushRow();
      continue;
    }
    if (c === "\r") continue;
    field += c;
  }

  pushField();
  if (row.length > 1 || (row.length === 1 && row[0] !== "")) {
    rows.push(row);
  }

  return rows;
}
