import fs from "fs";

// Fastest Nested JSON Flattener to Dotted CSV (make.fun program/v1)
// Reads a JSON array of objects from /input/<id>.in (or stdin when no
// /input file exists, matching the public sample), writes CSV to
// /output/<id>.out (or stdout). Nested plain objects flatten with '.'
// keys, arrays stay compact JSON strings, null/missing become empty,
// columns are sorted lexicographically, fields are RFC 4180 quoted.

let input: string;
let outPath: string | null = null;
try {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  if (!name) throw new Error("no input file");
  input = fs.readFileSync("/input/" + name, "utf8");
  outPath = "/output/" + name.slice(0, -2) + "out";
} catch {
  input = fs.readFileSync(0, "utf8");
}

const data = JSON.parse(input);
const rowsIn: any[] = Array.isArray(data) ? data : [data];

const colSet = new Set<string>();
const rows: Map<string, string>[] = new Array(rowsIn.length);

for (let i = 0; i < rowsIn.length; i++) {
  const flat = new Map<string, string>();
  // Iterative flatten with an explicit stack: [prefix, value] pairs.
  const stack: [string, any][] = [["", rowsIn[i]]];
  while (stack.length) {
    const [prefix, value] = stack.pop()!;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      for (const k in value) {
        stack.push([prefix ? prefix + "." + k : k, value[k]]);
      }
    } else if (prefix) {
      flat.set(
        prefix,
        value === null || value === undefined
          ? ""
          : Array.isArray(value)
            ? JSON.stringify(value)
            : String(value),
      );
      colSet.add(prefix);
    }
  }
  rows[i] = flat;
}

const cols = [...colSet].sort();
const esc = (s: string) =>
  s.includes(",") || s.includes('"') || s.includes("\n") || s.includes("\r")
    ? '"' + s.replaceAll('"', '""') + '"'
    : s;

const lines: string[] = [cols.map(esc).join(",")];
for (const flat of rows) {
  const cells: string[] = new Array(cols.length);
  for (let j = 0; j < cols.length; j++) {
    const v = flat.get(cols[j]);
    cells[j] = v === undefined ? "" : esc(v);
  }
  lines.push(cells.join(","));
}
const out = lines.join("\n") + "\n";
if (outPath) fs.writeFileSync(outPath, out);
else process.stdout.write(out);
