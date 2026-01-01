import { codeBlock } from "./types";

export function code(
  strings: TemplateStringsArray,
  ...values: unknown[]
): (title?: string) => ReturnType<typeof codeBlock> {
  const code = strings.reduce((acc, str, i) => {
    return acc + str + (values[i] ?? "");
  }, "");

  let trimmed = code.replace(/^\n+|\n+$/g, "");

  const lines = trimmed.split("\n");
  if (lines.length > 0) {
    const nonEmptyLines = lines.filter((line) => line.trim().length > 0);
    if (nonEmptyLines.length > 0) {
      const minIndent = Math.min(
        ...nonEmptyLines.map((line) => {
          const match = line.match(/^[ \t]*/);
          return match ? match[0].length : 0;
        })
      );

      if (minIndent > 0) {
        trimmed = lines.map((line) => line.slice(minIndent)).join("\n");
      }
    }
  }

  return (title?: string) => codeBlock(trimmed, title);
}
