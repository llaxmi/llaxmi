// Prayer-flag colours in their traditional order, warmed to sit with the browns.
export const FLAGS = {
  blue: "#2F6690",
  white: "#FBF7F0",
  red: "#B8402A",
  green: "#4B7340",
  yellow: "#DE9A26",
};

// The same colours for text, icons and dots; the yellow is deepened to stay readable.
export const ACCENTS = [FLAGS.blue, FLAGS.red, FLAGS.green, "#A06408"];

export const accentAt = (index: number) => ACCENTS[index % ACCENTS.length];
