const STORAGE_KEY = "cursed-speech-custom-replacements";

const presetSettings = {
  soft: {
    intensity: 0.5,
    decoration: "none",
    replacementMode: "soft",
  },
  example: {
    intensity: 1,
    decoration: "none",
    replacementMode: "example",
  },
  hard: {
    intensity: 1,
    decoration: "random",
    replacementMode: "hard",
  },
  cursed: {
    intensity: 1,
    decoration: "random",
    replacementMode: "cursed",
  },
};

const replacementPresets = {
  А: {
    soft: ["А", "Λ"],
    example: ["Δ", "Λ", "А"],
    hard: ["Δ", "Λ", "Ɐ"],
    cursed: ["Δ", "Λ", "Ɐ", "∀"],
  },
  Б: {
    soft: ["Б", "Ƃ"],
    example: ["Б", "Ƃ", "Ь"],
    hard: ["Ƃ", "Ь", "ß"],
    cursed: ["Ƃ", "Ь", "ß", "ᙖ"],
  },
  В: {
    soft: ["В", "B"],
    example: ["В", "B", "ᗺ"],
    hard: ["B", "ᗺ", "β"],
    cursed: ["ᗺ", "β", "฿", "ß"],
  },
  Г: {
    soft: ["Г", "Γ"],
    example: ["Γ", "Г", "ᒥ"],
    hard: ["Γ", "ᒥ", "┌"],
    cursed: ["Γ", "ᒥ", "┌", "ᛚ"],
  },
  Д: {
    soft: ["Д", "Δ"],
    example: ["Δ", "Д", "ᗪ"],
    hard: ["Δ", "ᗪ", "Ð"],
    cursed: ["Δ", "ᗪ", "Ð", "∂"],
  },
  Е: {
    soft: ["Е", "Σ"],
    example: ["Σ", "Е", "Ɛ"],
    hard: ["Σ", "Ɛ", "Ξ"],
    cursed: ["Σ", "Ɛ", "Ξ", "∑"],
  },
  Ё: {
    soft: ["Ё", "Ё"],
    example: ["Ё", "Ё", "Σ̈"],
    hard: ["Σ̈", "Ё", "Ξ̈"],
    cursed: ["Σ̈", "Ξ̈", "∑̈"],
  },
  Ж: {
    soft: ["Ж", "X"],
    example: ["Ж", "Ӝ", "X"],
    hard: ["Ӝ", "Ж", "X"],
    cursed: ["Ӝ", "Ж", "Ж̵", "Ж̷"],
  },
  З: {
    soft: ["З", "Ʒ"],
    example: ["З", "Ʒ", "Σ"],
    hard: ["Ʒ", "Σ", "Ɛ"],
    cursed: ["Ʒ", "Σ", "Ɛ", "З̷"],
  },
  И: {
    soft: ["И", "N"],
    example: ["И", "N", "Ͷ"],
    hard: ["N", "Ͷ", "И"],
    cursed: ["N", "Ͷ", "И̵", "И̷"],
  },
  Й: {
    soft: ["Й", "Й"],
    example: ["Й", "Й", "N̆"],
    hard: ["N̆", "Ͷ̆", "Й"],
    cursed: ["N̆", "Ͷ̆", "Й̷"],
  },
  К: {
    soft: ["К", "K"],
    example: ["К", "K", "Қ"],
    hard: ["K", "Қ", "Ҝ"],
    cursed: ["K", "Қ", "Ҝ", "Ҡ"],
  },
  Л: {
    soft: ["Л", "Λ"],
    example: ["Λ", "Л", "ᒪ"],
    hard: ["Λ", "ᒪ", "∧"],
    cursed: ["Λ", "ᒪ", "∧", "ᛚ"],
  },
  М: {
    soft: ["М", "M"],
    example: ["М", "M", "Ϻ"],
    hard: ["M", "Ϻ", "Μ"],
    cursed: ["M", "Ϻ", "Μ", "ᛗ"],
  },
  Н: {
    soft: ["Н", "H"],
    example: ["Н", "H", "Ͷ"],
    hard: ["H", "Ͷ", "Ħ"],
    cursed: ["H", "Ͷ", "Ħ", "Ƕ"],
  },
  О: {
    soft: ["О", "Ω"],
    example: ["Ω", "О", "Θ"],
    hard: ["Ω", "Θ", "Ø"],
    cursed: ["Ω", "Θ", "Ø", "◉"],
  },
  П: {
    soft: ["П", "Π"],
    example: ["П", "Π", "∏"],
    hard: ["Π", "∏", "П"],
    cursed: ["Π", "∏", "╥", "П̷"],
  },
  Р: {
    soft: ["Р", "P"],
    example: ["Р", "P", "Ƥ"],
    hard: ["P", "Ƥ", "Ρ"],
    cursed: ["P", "Ƥ", "Ρ", "ᚱ"],
  },
  С: {
    soft: ["С", "Ϲ"],
    example: ["Σ", "С", "Ϲ"],
    hard: ["Σ", "Ϲ", "C"],
    cursed: ["Σ", "Ϲ", "C", "Ϛ"],
  },
  Т: {
    soft: ["Т", "T"],
    example: ["†", "Т", "T"],
    hard: ["†", "T", "Ŧ"],
    cursed: ["†", "Ŧ", "╫", "₸"],
  },
  У: {
    soft: ["У", "Y"],
    example: ["У", "Y", "Ұ"],
    hard: ["Y", "Ұ", "¥"],
    cursed: ["Y", "Ұ", "¥", "ϒ"],
  },
  Ф: {
    soft: ["Ф", "Φ"],
    example: ["Φ", "Ф", "Ѳ"],
    hard: ["Φ", "Ѳ", "Ø"],
    cursed: ["Φ", "Ѳ", "Ø", "◉"],
  },
  Х: {
    soft: ["Х", "X"],
    example: ["Χ", "Х", "X"],
    hard: ["Χ", "X", "Ж"],
    cursed: ["Χ", "X", "Ж", "╳"],
  },
  Ц: {
    soft: ["Ц", "U"],
    example: ["Ц", "Ų", "U"],
    hard: ["Ų", "U", "Ц"],
    cursed: ["Ų", "U", "Ц̷"],
  },
  Ч: {
    soft: ["Ч", "4"],
    example: ["Ч", "Ҹ", "4"],
    hard: ["Ҹ", "4", "Ч"],
    cursed: ["Ҹ", "4", "Ч̷"],
  },
  Ш: {
    soft: ["Ш", "W"],
    example: ["Ш", "W", "Щ"],
    hard: ["W", "Ш", "Ѡ"],
    cursed: ["W", "Ѡ", "Ш̷"],
  },
  Щ: {
    soft: ["Щ", "Ш"],
    example: ["Щ", "Ш", "W"],
    hard: ["W", "Щ", "Ѡ"],
    cursed: ["W", "Ѡ", "Щ̷"],
  },
  Ъ: {
    soft: ["Ъ", "Ь"],
    example: ["Ъ", "Ь", "Ƃ"],
    hard: ["Ь", "Ƃ", "Ъ"],
    cursed: ["Ь", "Ƃ", "Ъ̷"],
  },
  Ы: {
    soft: ["Ы", "ЬI"],
    example: ["Ы", "ЬI", "bl"],
    hard: ["ЬI", "bl", "Ы"],
    cursed: ["ЬI", "bl", "Ы̷"],
  },
  Ь: {
    soft: ["Ь", "b"],
    example: ["Ь", "Ƅ", "b"],
    hard: ["Ƅ", "b", "Ь"],
    cursed: ["Ƅ", "b", "Ь̷"],
  },
  Э: {
    soft: ["Э", "Ɛ"],
    example: ["Э", "Ɛ", "Σ"],
    hard: ["Ɛ", "Σ", "Э"],
    cursed: ["Ɛ", "Σ", "Э̷"],
  },
  Ю: {
    soft: ["Ю", "IO"],
    example: ["Ю", "IO", "Ω"],
    hard: ["IO", "Ω", "Ю"],
    cursed: ["IO", "Ω", "Ю̷"],
  },
  Я: {
    soft: ["Я", "R"],
    example: ["Я", "R", "Ʀ"],
    hard: ["R", "Ʀ", "Я"],
    cursed: ["R", "Ʀ", "Я̷"],
  },
  A: {
    soft: ["A", "Λ"],
    example: ["Δ", "Λ", "A"],
    hard: ["Δ", "Λ", "Ɐ"],
    cursed: ["Δ", "Λ", "Ɐ", "∀"],
  },
  B: {
    soft: ["B", "ᗺ"],
    example: ["B", "ᗺ", "ß"],
    hard: ["ᗺ", "ß", "฿"],
    cursed: ["ᗺ", "ß", "฿", "ᙖ"],
  },
  C: {
    soft: ["C", "Ϲ"],
    example: ["Ϲ", "C", "Σ"],
    hard: ["Ϲ", "Σ", "¢"],
    cursed: ["Ϲ", "Σ", "¢", "Ϛ"],
  },
  D: {
    soft: ["D", "ᗪ"],
    example: ["D", "ᗪ", "Ð"],
    hard: ["ᗪ", "Ð", "D"],
    cursed: ["ᗪ", "Ð", "∂"],
  },
  E: {
    soft: ["E", "Σ"],
    example: ["Σ", "E", "Ɛ"],
    hard: ["Σ", "Ɛ", "Ξ"],
    cursed: ["Σ", "Ɛ", "Ξ", "∑"],
  },
  F: {
    soft: ["F", "Ғ"],
    example: ["F", "Ғ", "Ϝ"],
    hard: ["Ғ", "Ϝ", "F"],
    cursed: ["Ғ", "Ϝ", "Ƒ"],
  },
  G: {
    soft: ["G", "Ɠ"],
    example: ["G", "Ɠ", "Ϭ"],
    hard: ["Ɠ", "Ϭ", "G"],
    cursed: ["Ɠ", "Ϭ", "Ꮹ"],
  },
  H: {
    soft: ["H", "Н"],
    example: ["H", "Н", "Ħ"],
    hard: ["Н", "Ħ", "H"],
    cursed: ["Н", "Ħ", "Ƕ"],
  },
  I: {
    soft: ["I", "Ι"],
    example: ["I", "Ι", "Ɨ"],
    hard: ["Ι", "Ɨ", "I"],
    cursed: ["Ι", "Ɨ", "Ɨ̷"],
  },
  J: {
    soft: ["J", "Ј"],
    example: ["J", "Ј", "ʝ"],
    hard: ["Ј", "ʝ", "J"],
    cursed: ["Ј", "ʝ", "ᒍ"],
  },
  K: {
    soft: ["K", "К"],
    example: ["K", "К", "Қ"],
    hard: ["К", "Қ", "K"],
    cursed: ["К", "Қ", "Ҝ"],
  },
  L: {
    soft: ["L", "ᒪ"],
    example: ["L", "ᒪ", "Λ"],
    hard: ["ᒪ", "Λ", "L"],
    cursed: ["ᒪ", "Λ", "ᛚ"],
  },
  M: {
    soft: ["M", "М"],
    example: ["M", "М", "Ϻ"],
    hard: ["М", "Ϻ", "M"],
    cursed: ["М", "Ϻ", "ᛗ"],
  },
  N: {
    soft: ["N", "И"],
    example: ["N", "И", "Ͷ"],
    hard: ["И", "Ͷ", "N"],
    cursed: ["И", "Ͷ", "N̷"],
  },
  O: {
    soft: ["O", "Ω"],
    example: ["Ω", "O", "Θ"],
    hard: ["Ω", "Θ", "Ø"],
    cursed: ["Ω", "Θ", "Ø", "◉"],
  },
  P: {
    soft: ["P", "Р"],
    example: ["P", "Р", "Ƥ"],
    hard: ["Р", "Ƥ", "P"],
    cursed: ["Р", "Ƥ", "ᚱ"],
  },
  Q: {
    soft: ["Q", "Ω"],
    example: ["Q", "Ω", "Ϙ"],
    hard: ["Ω", "Ϙ", "Q"],
    cursed: ["Ω", "Ϙ", "Ҩ"],
  },
  R: {
    soft: ["R", "Я"],
    example: ["R", "Я", "Ʀ"],
    hard: ["Я", "Ʀ", "R"],
    cursed: ["Я", "Ʀ", "ᚱ"],
  },
  S: {
    soft: ["S", "Σ"],
    example: ["S", "Σ", "ϟ"],
    hard: ["Σ", "ϟ", "S"],
    cursed: ["Σ", "ϟ", "§"],
  },
  T: {
    soft: ["T", "Т"],
    example: ["†", "T", "Т"],
    hard: ["†", "Ŧ", "T"],
    cursed: ["†", "Ŧ", "╫"],
  },
  U: {
    soft: ["U", "Ц"],
    example: ["U", "Ц", "∪"],
    hard: ["Ц", "∪", "U"],
    cursed: ["Ц", "∪", "Ų"],
  },
  V: {
    soft: ["V", "∨"],
    example: ["V", "∨", "ᐯ"],
    hard: ["∨", "ᐯ", "V"],
    cursed: ["∨", "ᐯ", "√"],
  },
  W: {
    soft: ["W", "Ш"],
    example: ["W", "Ш", "Ѡ"],
    hard: ["Ш", "Ѡ", "W"],
    cursed: ["Ш", "Ѡ", "Ш̷"],
  },
  X: {
    soft: ["X", "Χ"],
    example: ["X", "Χ", "Ж"],
    hard: ["Χ", "Ж", "X"],
    cursed: ["Χ", "Ж", "╳"],
  },
  Y: {
    soft: ["Y", "У"],
    example: ["Y", "У", "¥"],
    hard: ["У", "¥", "Y"],
    cursed: ["У", "¥", "ϒ"],
  },
  Z: {
    soft: ["Z", "Ʒ"],
    example: ["Z", "Ʒ", "Ζ"],
    hard: ["Ʒ", "Ζ", "Z"],
    cursed: ["Ʒ", "Ζ", "Ƶ"],
  },
};

const decorations = {
  blocks: "▣†▣▣☾▣†▣▣",
  moons: "☾ † ☽ † ☾ † ☽",
  crosses: "✧ † ✧ † ✧ † ✧",
  runes: "ᛝ † ᚱ ᛟ ☾ ᛟ ᚱ † ᛝ",
  none: "",
};

const editableLetters = Object.keys(replacementPresets).sort((left, right) =>
  left.localeCompare(right, "ru-RU"),
);

const sourceText = document.querySelector("#sourceText");
const resultText = document.querySelector("#resultText");
const previewText = document.querySelector("#previewText");
const previewBlock = document.querySelector("#previewBlock");
const preset = document.querySelector("#preset");
const intensity = document.querySelector("#intensity");
const intensityValue = document.querySelector("#intensityValue");
const decoration = document.querySelector("#decoration");
const convertButton = document.querySelector("#convertButton");
const copyButton = document.querySelector("#copyButton");
const downloadButton = document.querySelector("#downloadButton");
const downloadPngButton = document.querySelector("#downloadPngButton");
const clearButton = document.querySelector("#clearButton");
const statusLine = document.querySelector("#status");
const textColor = document.querySelector("#textColor");
const backgroundColor = document.querySelector("#backgroundColor");
const fontSize = document.querySelector("#fontSize");
const fontSizeValue = document.querySelector("#fontSizeValue");
const blockWidth = document.querySelector("#blockWidth");
const blockWidthValue = document.querySelector("#blockWidthValue");
const lineHeight = document.querySelector("#lineHeight");
const lineHeightValue = document.querySelector("#lineHeightValue");
const letterSelect = document.querySelector("#letterSelect");
const replacementInput = document.querySelector("#replacementInput");
const saveLetterButton = document.querySelector("#saveLetterButton");
const resetLetterButton = document.querySelector("#resetLetterButton");
const resetAllButton = document.querySelector("#resetAllButton");

let customReplacements = loadCustomReplacements();

function loadCustomReplacements() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return typeof stored === "object" && stored !== null ? stored : {};
  } catch {
    return {};
  }
}

function saveCustomReplacements() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customReplacements));
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function isLetter(char) {
  return char.toLocaleUpperCase("ru-RU") !== char.toLocaleLowerCase("ru-RU");
}

function getPresetMode() {
  return presetSettings[preset.value]?.replacementMode ?? "example";
}

function getDefaultVariants(letter) {
  const modes = replacementPresets[letter];

  if (!modes) {
    return [];
  }

  return modes[getPresetMode()] ?? modes.example ?? [];
}

function getVariants(letter) {
  return customReplacements[letter] ?? getDefaultVariants(letter);
}

function stylizeChar(char, stylingIntensity) {
  const source = char.toLocaleUpperCase("ru-RU");

  if (!isLetter(source)) {
    return source;
  }

  const variants = getVariants(source);

  if (variants.length === 0 || Math.random() > stylingIntensity) {
    return source;
  }

  return randomChoice(variants);
}

function stylizeText(text) {
  const stylingIntensity = Number(intensity.value);

  return Array.from(text, (char) => stylizeChar(char, stylingIntensity)).join("");
}

function chooseDecoration() {
  if (decoration.value === "random") {
    const available = Object.keys(decorations).filter((key) => key !== "none");
    return decorations[randomChoice(available)];
  }

  return decorations[decoration.value] ?? "";
}

function decorateText(text) {
  const selectedDecoration = chooseDecoration();

  if (!selectedDecoration) {
    return text;
  }

  const separator = text.endsWith("\n") || text.length === 0 ? "" : "\n\n";

  return `${text}${separator}${selectedDecoration}`;
}

function convert() {
  const result = decorateText(stylizeText(sourceText.value));
  resultText.value = result;
  previewText.textContent = result;
  setStatus("");
}

function updateIntensityLabel() {
  intensityValue.value = `${Math.round(Number(intensity.value) * 100)}%`;
}

function updateAppearanceLabels() {
  fontSizeValue.value = `${fontSize.value}px`;
  blockWidthValue.value = `${blockWidth.value}px`;
  lineHeightValue.value = lineHeight.value;
}

function updatePreviewAppearance() {
  previewBlock.style.backgroundColor = backgroundColor.value;
  previewBlock.style.color = textColor.value;
  previewBlock.style.width = `${blockWidth.value}px`;
  previewText.style.fontSize = `${fontSize.value}px`;
  previewText.style.lineHeight = lineHeight.value;
  updateAppearanceLabels();
}

function setStatus(message, isError = false) {
  statusLine.textContent = message;
  statusLine.classList.toggle("error", isError);
}

function applyPreset() {
  const settings = presetSettings[preset.value] ?? presetSettings.example;
  intensity.value = settings.intensity;
  decoration.value = settings.decoration;
  updateIntensityLabel();
  syncReplacementEditor();
  convert();
}

async function copyResult() {
  if (!resultText.value) {
    setStatus("Нечего копировать.", true);
    return;
  }

  try {
    await navigator.clipboard.writeText(resultText.value);
    setStatus("Результат скопирован.");
  } catch {
    resultText.focus();
    resultText.select();
    const copied = document.execCommand("copy");
    setStatus(copied ? "Результат скопирован." : "Не удалось скопировать.", !copied);
  }
}

function downloadTextResult() {
  if (!resultText.value) {
    setStatus("Нечего скачивать.", true);
    return;
  }

  downloadBlob(
    new Blob([resultText.value], { type: "text/plain;charset=utf-8" }),
    "cursed-output.txt",
  );
  setStatus("TXT-файл подготовлен.");
}

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  const sourceLines = text.split("\n");

  for (const sourceLine of sourceLines) {
    if (sourceLine.trim() === "") {
      lines.push("");
      continue;
    }

    let currentLine = "";

    for (const char of Array.from(sourceLine)) {
      const nextLine = `${currentLine}${char}`;

      if (context.measureText(nextLine).width > maxWidth && currentLine !== "") {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = nextLine;
      }
    }

    lines.push(currentLine);
  }

  return lines;
}

function downloadPngResult() {
  if (!resultText.value) {
    setStatus("Нечего скачивать.", true);
    return;
  }

  const scale = window.devicePixelRatio || 1;
  const padding = 32;
  const width = Number(blockWidth.value);
  const fontPx = Number(fontSize.value);
  const linePx = fontPx * Number(lineHeight.value);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  context.font = `${fontPx}px "Segoe UI", Arial, sans-serif`;
  const lines = wrapCanvasText(context, resultText.value, width - padding * 2);
  const height = Math.ceil(padding * 2 + Math.max(lines.length, 1) * linePx);

  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  context.scale(scale, scale);
  context.fillStyle = backgroundColor.value;
  context.fillRect(0, 0, width, height);
  context.fillStyle = textColor.value;
  context.font = `${fontPx}px "Segoe UI", Arial, sans-serif`;
  context.textBaseline = "top";

  lines.forEach((line, index) => {
    context.fillText(line, padding, padding + index * linePx);
  });

  canvas.toBlob((blob) => {
    if (!blob) {
      setStatus("Не удалось подготовить PNG.", true);
      return;
    }

    downloadBlob(blob, "cursed-output.png");
    setStatus("PNG-файл подготовлен.");
  }, "image/png");
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

function clearText() {
  sourceText.value = "";
  resultText.value = "";
  previewText.textContent = "";
  setStatus("");
  sourceText.focus();
}

function fillLetterSelect() {
  letterSelect.replaceChildren(
    ...editableLetters.map((letter) => {
      const option = document.createElement("option");
      option.value = letter;
      option.textContent = letter;
      return option;
    }),
  );
}

function parseReplacementInput(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function syncReplacementEditor() {
  const letter = letterSelect.value;
  replacementInput.value = getVariants(letter).join(", ");
}

function saveCurrentLetter() {
  const letter = letterSelect.value;
  const variants = parseReplacementInput(replacementInput.value);

  if (variants.length === 0) {
    setStatus("Нужен хотя бы один вариант замены.", true);
    return;
  }

  customReplacements[letter] = variants;
  saveCustomReplacements();
  convert();
  setStatus(`Замены для ${letter} сохранены.`);
}

function resetCurrentLetter() {
  delete customReplacements[letterSelect.value];
  saveCustomReplacements();
  syncReplacementEditor();
  convert();
  setStatus("Буква сброшена к пресету.");
}

function resetAllLetters() {
  customReplacements = {};
  saveCustomReplacements();
  syncReplacementEditor();
  convert();
  setStatus("Все пользовательские замены сброшены.");
}

sourceText.addEventListener("input", convert);
preset.addEventListener("change", applyPreset);
intensity.addEventListener("input", () => {
  updateIntensityLabel();
  convert();
});
decoration.addEventListener("change", convert);
convertButton.addEventListener("click", convert);
copyButton.addEventListener("click", copyResult);
downloadButton.addEventListener("click", downloadTextResult);
downloadPngButton.addEventListener("click", downloadPngResult);
clearButton.addEventListener("click", clearText);
letterSelect.addEventListener("change", syncReplacementEditor);
saveLetterButton.addEventListener("click", saveCurrentLetter);
resetLetterButton.addEventListener("click", resetCurrentLetter);
resetAllButton.addEventListener("click", resetAllLetters);

[textColor, backgroundColor, fontSize, blockWidth, lineHeight].forEach((control) => {
  control.addEventListener("input", updatePreviewAppearance);
});

fillLetterSelect();
sourceText.value = "Съешь же ещё этих мягких французских булок, да выпей чаю.";
updateIntensityLabel();
updatePreviewAppearance();
syncReplacementEditor();
convert();
