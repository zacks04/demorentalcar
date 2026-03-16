type ClassValue = string | number | null | undefined | false | ClassValue[] | Record<string, boolean>;

const flatten = (input: ClassValue[], acc: ClassValue[] = []) => {
  for (const item of input) {
    if (Array.isArray(item)) {
      flatten(item, acc);
    } else {
      acc.push(item);
    }
  }
  return acc;
};

export function cn(...inputs: ClassValue[]) {
  const flat = flatten(inputs);
  return flat
    .filter((item): item is string | number | Record<string, boolean> => Boolean(item))
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") return String(item);
      if (typeof item === "object") {
        return Object.keys(item).filter((key) => item[key]).join(" ");
      }
      return "";
    })
    .filter(Boolean)
    .join(" ");
}
