// Built by `npm run build` from hooks/ - never edit this file. Edit the source and run the build again.

// hooks/rec/samples.ts
var whole = (text, token) => ({ text, masked: token });
var key = (text) => whole(text, "\u2039key\u203A");
var KEYS = [
  key("sk-ant-api03-" + "Ab3d".repeat(10)),
  key("sk-proj-" + "Qx7z".repeat(10)),
  key("ghp_" + "aB3".repeat(12)),
  key("github_pat_11" + "AbC4".repeat(15)),
  key("xoxb-1234567890-0987654321-" + "aBcD".repeat(6)),
  // AWS's own documented example key id
  key("AKIAIOSFODNN7EXAMPLE"),
  key("AIzaSy" + "B".repeat(33)),
  key("sk_live_" + "Ab12".repeat(6)),
  key("eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0In0.abcDEF123_-xyzXYZ789"),
  key("-----BEGIN OPENSSH PRIVATE KEY-----\nb3BlbnNzaC1rZXktdjEAAAAABG5vbmU=\n-----END OPENSSH PRIVATE KEY-----"),
  { text: "Authorization: Bearer abcdefghijklmnop1234", masked: "Authorization: Bearer \u2039key\u203A" },
  { text: "API_KEY=hunter2hunter2", masked: "API_KEY=\u2039key\u203A" },
  { text: '"password": "correct-horse"', masked: '"password": "\u2039key\u203A"' },
  // The short named form, a secret flag, an Authorization header of any scheme, and credentials in a URL
  { text: "password=hunter2", masked: "password=\u2039key\u203A" },
  { text: "--password hunter2", masked: "--password \u2039key\u203A" },
  { text: "--token=abcd1234", masked: "--token=\u2039key\u203A" },
  { text: "Authorization: Basic dXNlcjpwYXNz", masked: "Authorization: Basic \u2039key\u203A" },
  { text: "authorization=Token abcd", masked: "authorization=Token \u2039key\u203A" },
  { text: "postgres://admin:hunter2@localhost", masked: "postgres://admin:\u2039key\u203A@localhost" }
];
var EMAILS = ["jane.doe@example.com", "a+b@sub.example.co.uk", "ops@example.io"].map((address) => whole(address, "\u2039email\u203A"));
var PHONES = [
  "+1 415 555 0132",
  "+44 20 7946 0958",
  "(415) 555-0132",
  "415-555-0132",
  "+380 44 123 4567",
  "+4915123456789"
].map((number) => whole(number, "\u2039phone\u203A"));
var LEFT_ALONE = [
  "c50c7aa",
  "c50c7aa0123456789abcdef0123456789abcdef0",
  "14:05",
  "2026-10-28",
  "(28.10 16:15)",
  "2.1.312",
  "180k cached",
  "1,234,567 tokens",
  "localhost:8080",
  "src/auth/refresh.ts",
  "https://example.com/a?b=1",
  "123e4567-e89b-12d3-a456-426614174000",
  "12345678901",
  "10.100.200.150",
  // Near misses of the key forms
  "Basic usage",
  "$ pwd",
  "key: id",
  "password: null",
  "secret: true",
  "--token-file ./t",
  "https://example.com/a:b@c",
  "$3.12"
];
var AMOUNTS = [
  { text: "$3.12", masked: "$\u2022.\u2022\u2022" },
  { text: "\u2248 $1.44", masked: "\u2248 $\u2022.\u2022\u2022" },
  { text: "$1,204.50", masked: "$\u2022,\u2022\u2022\u2022.\u2022\u2022" }
];
function strictSamples(home) {
  const name = home.split(/[\\/]/).filter((segment) => segment !== "").pop() ?? "";
  return [
    { text: `${home.replace(/\\/g, "/")}/src`, masked: "~/src" },
    { text: `${home.replace(/\//g, "\\")}\\src`, masked: "~\\src" },
    ...name.length >= 3 ? [{ text: `by ${name} today`, masked: "by \u2039user\u203A today" }] : []
  ];
}

// hooks/band/constants.ts
var ROW_LABEL = 9;
var ORG_LABEL = "org";
var ORG_JOIN = " | ";
var ORG_MAX_CELLS = 40;
var ORG_UNKNOWN = "unknown";
var ROW_JOIN = " \u2502 ";
var REC_TEXT = "\u25CF REC";
var REC_MARK = { text: REC_TEXT, tone: "fail", bold: true };
var MARK_SEP = { text: ROW_JOIN, tone: "dim" };
var DIM_JOIN = { text: ORG_JOIN, tone: "dim" };
var WINDOW_LABEL = { five_hour: "5h", seven_day: "7d" };
var CC_LABEL = "CC";
var TIMES_JOIN = " \xB7 ";
var TRANSCRIPT_NOTE = { unread: "transcript unread", "not-found": "transcript not found" };
var MODE_WORDS = { autoRun: "auto-run", autoCompact: "auto-compact", scoring: "scoring" };
var MODES_JOIN = " \xB7 ";
var SOURCE_LABELS = { alfredCode: "alfred-code:", kit: "claude-kit:" };
var SOURCE_LABEL_CELLS = Math.max(SOURCE_LABELS.alfredCode.length, SOURCE_LABELS.kit.length) + 1;
var MODELS_JOIN = " | ";
var TURN_ROOM_MIN = 24;
var FAILURES_RESERVE_COUNT = 99;

// hooks/rec/constants.ts
var WORDS_KEY = "rec:words";
var WORD_MIN_CHARS = 3;
var WORD_MAX_CHARS = 64;
var WORDS_MAX = 100;
var TOKEN_KINDS = ["key", "email", "phone", "private", "user"];
var NOTE_OFF = "Screen recording is off (alfred-mods REC): the limit the REC note set on replies no longer applies. Every other instruction about secret values still applies.";

// hooks/rec/rec.ts
var whole2 = (token) => (match) => ({ start: match.index, end: match.index + match[0].length, text: token });
var TOKENS = { re: new RegExp(String.raw`‹(?:${TOKEN_KINDS.join("|")})(?: \d+)?›`, "g"), hit: (match) => whole2(match[0])(match) };
var either = (word) => [...word].map((char) => `[${char.toUpperCase()}${char.toLowerCase()}]`).join("");
var NAMES = ["key", "token", "secret", "passwd", "password", "pwd"].map(either).join("|");
var VALUE = String.raw`[^\s"'` + "`]{8,}";
var SHORT_NAMES = ["secret", "passwd", "password", "pwd"].map(either).join("|");
var NOT_SECRET = ["null", "true", "false", "none"].map(either).join("|");
var SHORT_VALUE = String.raw`(?!(?:${NOT_SECRET})(?![^\s"'` + "`" + String.raw`]))[^\s"'` + "`" + String.raw`]{4,7}(?![^\s"'` + "`])";
var VALUE4 = String.raw`[^\s"'` + "`]{4,}";
var FLAGS = ["password", "passwd", "token", "secret", "api-key", "apikey", "auth-token"].join("|");
var VALUE1 = String.raw`[^\s"'` + "`]{1,}";
var KEY = new RegExp([
  String.raw`(?<![\w-])(?:sk-[\w-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|xox[abposr]-[A-Za-z0-9-]{10,}|(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{10,}|AIza[\w-]{35,}|eyJ[\w-]{4,}\.[\w-]{4,}\.[\w-]{4,})`,
  String.raw`(?<![A-Z0-9])(?:AKIA|ASIA)[A-Z0-9]{16}(?![A-Z0-9])`,
  // A block with no end hides to the end of the text, as its body would show otherwise
  String.raw`-----BEGIN[A-Z ]{0,40}PRIVATE KEY-----(?:[\s\S]*?-----END[A-Z ]{0,40}PRIVATE KEY-----|[\s\S]*)`,
  String.raw`\b[Bb]earer +(?<bearer>${VALUE})`,
  String.raw`(?<![\w.-])(?=[\w.-]{0,64}?(?:${NAMES}))[\w.-]{1,64}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?<named>${VALUE})`,
  String.raw`(?<![\w.-])(?=[\w.-]{0,64}?(?:${SHORT_NAMES}))[\w.-]{1,64}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?<short>${SHORT_VALUE})`,
  String.raw`(?<![\w-])--(?:${FLAGS})(?:[ \t]{1,4}|=)["']?(?!-)(?<flag>${VALUE4})`,
  // A scheme is one word of letters (Basic, Bearer, Bot, ApiKey, SSWS); its credential hides at any length, and a value
  // with no scheme from 4 characters
  String.raw`(?<![\w-])(?:${either("proxy")}-)?${either("authorization")}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?:[A-Za-z][A-Za-z-]{1,30}[ \t]{1,4}(?<auth>${VALUE1})|(?<authBare>${VALUE4}))`,
  // From the ':' alone, so a token as the user still matches as a token; the user may be empty (redis://:pw@host), and
  // the password runs to the last '@' before the host, so one holding '@' hides whole
  String.raw`:(?<=[A-Za-z][A-Za-z0-9+.-]{1,20}:\/\/[^\s:@\/]{0,64}:)(?<url>[^\s\/?#]{1,128})(?=@)`
].join("|"), "g");
var keyHit = (match) => {
  const groups = match.groups ?? {};
  const end = match.index + match[0].length;
  if (groups["url"] !== void 0) return { start: match.index, end, text: ":\u2039key\u203A" };
  const value = groups["bearer"] ?? groups["named"] ?? groups["short"] ?? groups["flag"] ?? groups["auth"] ?? groups["authBare"];
  return { start: value === void 0 ? match.index : end - value.length, end, text: "\u2039key\u203A" };
};
var EMAIL = /(?<![\w.%+-])[\w.%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}(?![A-Za-z0-9-])/g;
var PHONE = new RegExp(String.raw`(?<![\w+.-])(?:(?<intl>\+\d(?:[ .()-]{0,2}\d){7,14})|(?<national>(?:\(\d{1,4}\) ?\d{1,4}[ .-]|\d{1,4}[ .-]\d{1,4}[ .-]\d{1,4}[ .-]|\d{1,7}[ .-]\d{1,7}[ .-]|\d{6,7}[ .-])\d{4}))(?!\w|[.-]\d)`, "g");
var phoneHit = (match) => {
  const national = match.groups?.["national"];
  if (national !== void 0 && ![10, 11].includes(national.replace(/\D/g, "").length)) return null;
  return whole2("\u2039phone\u203A")(match);
};
var AMOUNT = {
  re: /\$\d[\d,]{0,20}(?:\.\d{1,6})?/g,
  hit: (match) => ({ start: match.index, end: match.index + match[0].length, text: match[0].replace(/\d/g, "\u2022") })
};
var escape = (text) => text.replace(/[\\^$.*+?()[\]{}|\/]/g, "\\$&");
var WORD_EDGE = String.raw`[\p{L}\p{N}_]`;
function homeForms(home) {
  const bash = /^\/([A-Za-z])(\/.+)$/.exec(home);
  if (bash !== null) return [home, `${bash[1]}:${bash[2]}`];
  const drive = /^([A-Za-z]):([\\/].+)$/.exec(home);
  if (drive !== null) return [home, `/${drive[1].toLowerCase()}${drive[2].replace(/\\/g, "/")}`];
  return [home];
}
function homeClasses(home) {
  const forms = homeForms(home);
  const isWindows = forms.length > 1 || /^[A-Za-z]:/.test(home) || home.includes("\\");
  const out = [];
  let name = "";
  for (const form of forms) {
    const parts = form.split(/[\\/]+/);
    while (parts.length > 0 && parts[parts.length - 1] === "") parts.pop();
    if (parts.filter((part) => part !== "").length === 0) continue;
    out.push({ re: new RegExp(`${parts.map(escape).join("[\\\\/]")}(?![\\p{L}\\p{N}_.-])`, isWindows ? "giu" : "gu"), hit: whole2("~") });
    name = parts[parts.length - 1];
  }
  if (name.length >= 3) out.push({ re: new RegExp(`(?<!${WORD_EDGE})${escape(name)}(?!${WORD_EDGE})`, "giu"), hit: whole2("\u2039user\u203A") });
  return out;
}
function compile(level2, words, home) {
  if (level2 === "off") return { level: level2, classes: [] };
  const classes = [TOKENS, { re: KEY, hit: keyHit }, { re: EMAIL, hit: whole2("\u2039email\u203A") }, { re: PHONE, hit: phoneHit }];
  const sorted = [...words].sort((left, right) => right.length - left.length).map(escape);
  if (sorted.length > 0) classes.push({ re: new RegExp(sorted.join("|"), "giu"), hit: whole2("\u2039private\u203A") });
  if (level2 === "strict") {
    if (home !== null) classes.push(...homeClasses(home));
    classes.push(AMOUNT);
  }
  return { level: level2, classes };
}
function maskText(compiled2, text) {
  const hits = maskHits(compiled2, text);
  if (hits.length === 0) return text;
  let out = "";
  let at = 0;
  for (const hit of hits) {
    out += text.slice(at, hit.start) + hit.text;
    at = hit.end;
  }
  return out + text.slice(at);
}
function maskHits(compiled2, text) {
  if (compiled2.classes.length === 0 || text === "") return [];
  const hits = [];
  for (const matcher of compiled2.classes) {
    matcher.re.lastIndex = 0;
    for (let found = matcher.re.exec(text); found !== null; found = matcher.re.exec(text)) {
      const hit = matcher.hit(found);
      if (hit !== null) hits.push(hit);
      if (hit === null || found[0] === "") matcher.re.lastIndex = found.index + 1;
    }
  }
  hits.sort((left, right) => left.start - right.start || right.end - right.start - (left.end - left.start));
  const kept = [];
  let at = 0;
  for (const hit of hits) {
    if (hit.start < at) continue;
    kept.push(hit);
    at = hit.end;
  }
  return kept;
}
var LEVELS = ["off", "on", "strict"];
function parseWords(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
var countText = (wordCount) => `${wordCount} private ${wordCount === 1 ? "word" : "words"}`;
function recStatus(level2, count2) {
  if (level2 === "off") return "REC off";
  const parts = ["keys", "emails", "phones", ...count2 > 0 ? [countText(count2)] : []];
  if (level2 === "strict") parts.push("account", "home paths", "$ amounts");
  return `${REC_TEXT} ${level2} \xB7 hiding ${parts.join(" \xB7 ")}`;
}
var REC_USAGE = "Usage: /rec [on|strict|off|test|words [close]]";
var NOTE_ON = 'Screen recording is on (alfred-mods REC). Until told it is off, do not write secret values, API keys, tokens, passwords, email addresses or phone numbers in replies; refer to them by name, such as "the token in .env". Work on the task as usual.';
var NOTE_STRICT = "Also leave out account names, home folder paths and dollar amounts.";
function recNote(level2) {
  return level2 === "off" ? NOTE_OFF : level2 === "strict" ? `${NOTE_ON} ${NOTE_STRICT}` : NOTE_ON;
}
var recHelp = (userFile) => [
  REC_USAGE,
  `The level is the "rec" field of "alfred-mods" in a settings file: "off", "on" or "strict". /rec on, strict and off set it in ${userFile}, /rec test checks it, /rec words opens the private-words pane and /rec words close closes it.`,
  "REC cannot hide:",
  "- what you type in the prompt box",
  "- a prompt the mod fills into the prompt box",
  "- Claude Code's own screens and dialogs: the permission dialog, /context, /usage, /config, the status line and the welcome header",
  "- other plugins' bands and panes",
  "- the option labels of a question Claude asks: Claude Code draws them as asked",
  "- a private key's middle lines in a diff that does not show its BEGIN line",
  "- other open sessions, for up to 30 seconds after a change: run /rec in each one on screen",
  "- rows drawn before REC went on: turn it on before recording, then clear the terminal or start a new session",
  "- files on disk and the transcript: HANDOFF.md gets only its key, email and phone masking",
  "- anything the model reads"
].join("\n");
function addWord(words, raw) {
  const word = raw.trim();
  if (word.length < WORD_MIN_CHARS || word.length > WORD_MAX_CHARS) return { reason: `A word needs ${WORD_MIN_CHARS} to ${WORD_MAX_CHARS} characters.` };
  if (words.some((listed) => listed.toLowerCase() === word.toLowerCase())) return { reason: "That word is already in the list." };
  if (words.length >= WORDS_MAX) return { reason: `The list holds ${WORDS_MAX} words at most.` };
  return { words: [...words, word] };
}
function recPaneLines(level2, words) {
  if (level2 !== "off") return [[{ text: "Private words", bold: true }], [{ text: `${countText(words.length)} \xB7 turn REC off to see or remove them` }]];
  const out = [[{ text: "Private words", bold: true }, { text: `  ${words.length} of ${WORDS_MAX}`, tone: "dim" }]];
  if (words.length === 0) out.push([{ text: "No private words yet.", tone: "dim" }]);
  words.forEach((listed, i) => out.push([{ text: `${listed}  ` }, { button: { key: `remove-${i}`, label: "remove" } }]));
  out.push([{ text: "The field shows what you type: add words before recording starts.", tone: "dim" }]);
  return out;
}
var row = (ok, label, hidden, total, tail) => `${ok ? "\u2713" : "\u2717"} ${label.padEnd(14)} ${`${hidden}/${total}`.padStart(5)} ${tail}`;
function recTest(level2, words, home) {
  const compiled2 = compile(level2, words, home);
  const out = [`/rec test \xB7 level ${level2}`];
  const failed = [];
  const check = (label, samples) => {
    const bad = samples.filter((sample) => maskText(compiled2, sample.text) !== sample.masked);
    out.push(row(bad.length === 0, label, samples.length - bad.length, samples.length, "hidden"));
    for (const sample of bad) failed.push(`  \u2717 ${label}: ${sample.text}`);
  };
  check("keys", KEYS);
  check("emails", EMAILS);
  check("phones", PHONES);
  if (words.length > 0) {
    const bad = words.flatMap((listed, i) => maskText(compiled2, listed) === listed ? [i + 1] : []);
    out.push(row(bad.length === 0, "private words", words.length - bad.length, words.length, "hidden (not shown)"));
    for (const i of bad) failed.push(`  \u2717 private word ${i} shown`);
  }
  const alone = LEFT_ALONE.filter((sample) => level2 !== "strict" || !sample.startsWith("$"));
  const moved = alone.filter((sample) => maskText(compiled2, sample) !== sample);
  out.push(row(moved.length === 0, "left alone", alone.length - moved.length, alone.length, "shown (SHA, time, date, version, token count, port, path, URL, UUID, digits, IP, key near misses, $ off strict)"));
  for (const sample of moved) failed.push(`  \u2717 left alone: ${sample}`);
  const strict = compile("strict", words, home);
  const part = (label, samples) => {
    const ok = samples.filter((sample) => maskText(strict, sample.text) === sample.masked).length;
    return `${ok === samples.length ? "\u2713" : "\u2717"} ${label} ${ok}/${samples.length}`;
  };
  const homeSamples = home === null ? [] : strictSamples(home);
  const homes = homeSamples.filter((sample) => sample.masked !== "by \u2039user\u203A today");
  const account = homeSamples.filter((sample) => sample.masked === "by \u2039user\u203A today");
  out.push(`strict: ${[
    home === null ? "home path skipped (no home folder)" : part("home path", homes),
    home === null ? "account skipped" : account.length === 0 ? "account skipped (name under 3 characters)" : part("account", account),
    part("$ amounts", AMOUNTS)
  ].join(" \xB7 ")}`);
  return [...out, ...failed].join("\n");
}
var recSummary = (rec) => ({ level: rec.level, words: rec.wordCount });

// hooks/core/constants.ts
var FAMILIES = ["opus", "sonnet", "haiku", "fable"];
var MODEL_ID = new RegExp(`(${FAMILIES.join("|")})(?:-(\\d+)(?:-(\\d+))?)?`);
var DIGIT_HOTKEY = /^\d$/;
var EFFORT_GUESS_MARK = "\u2248";
var PRESS_FAILED = "A button failed:";
var PRESS_MESSAGE_CELLS = 120;

// hooks/core/format.ts
function barText(percent) {
  const filled = Math.max(0, Math.min(5, Math.floor(percent / 20)));
  return ["\u25B0".repeat(filled), "\u25B1".repeat(5 - filled)];
}
function toneOf(percent) {
  return percent < 60 ? "ok" : percent <= 85 ? "warn" : "fail";
}
function tokensText(tokens) {
  if (tokens < 100) return String(tokens);
  if (tokens < 1e4) return `${(tokens / 1e3).toFixed(1).replace(/\.0$/, "")}k`;
  if (tokens < 999500) return `${Math.round(tokens / 1e3)}k`;
  return `${(tokens / 1e6).toFixed(1)}M`;
}
function durationText(ms) {
  const s = Math.round(ms / 1e3);
  if (s < 60) return `${s}s`;
  if (s < 3600) return s % 60 === 0 ? `${s / 60}m` : `${Math.floor(s / 60)}m ${s % 60}s`;
  const m = Math.floor(s % 3600 / 60);
  return m === 0 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 3600)}h ${m}m`;
}
function minutesText(ms) {
  const m = Math.round(ms / 6e4);
  if (ms < 6e4 || m < 1) return "<1m";
  if (m < 60) return `${m}m`;
  return m % 60 === 0 ? `${m / 60}h` : `${Math.floor(m / 60)}h ${m % 60}m`;
}
function elapsedText(ms) {
  const s = Math.max(0, Math.floor(ms / 1e3));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function clockText(ms) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function whenText(resetsAt) {
  const d = new Date(resetsAt);
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")} ${clockText(resetsAt)}`;
}
function usdText(amount) {
  return `$${amount.toFixed(2)}`;
}
function printable(text) {
  return text.replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, "").replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "").replace(/\x1b[@-_]/g, "").replace(/\r\n?/g, "\n").replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, "");
}
function fingerprint(text) {
  let h2 = 2166136261;
  for (let i = 0; i < text.length; i++) h2 = Math.imul(h2 ^ text.charCodeAt(i), 16777619) >>> 0;
  return `${h2.toString(16)}:${text.length}`;
}
var masker = (text) => text;
function setMasker(fn) {
  masker = fn;
}
var firstLine = (text) => text.split(/\r?\n/).map((l) => l.trim()).find((l) => l !== "") ?? "";
function oneLine(text, max) {
  const line = firstLine(text);
  return line.length > max ? `${line.slice(0, max - 1)}\u2026` : line;
}
function fitLine(text, max) {
  return cutMasked(masker(firstLine(text)), max);
}
function cutMasked(line, max) {
  if (line.length <= max) return line;
  let at = max - 1;
  for (const match of line.matchAll(/‹[^›\n]*›/g)) {
    if (match.index >= at) break;
    if (match.index + match[0].length > at) at = match.index;
  }
  return `${line.slice(0, at).trimEnd()}\u2026`;
}
function maskedText(text) {
  return masker(text);
}
function widthOf(line) {
  return line.reduce((width, s) => width + ("text" in s && typeof s.text === "string" ? maskedText(s.text).length : 0), 0);
}
function isPlainButton(button2) {
  return button2.plain === true || DIGIT_HOTKEY.test(button2.hotkey ?? "");
}
function buttonCells(labelCells, hotkey, isPlain) {
  return isPlain ? (hotkey === void 0 ? 0 : hotkey.length + 2) + labelCells : labelCells + 4;
}
function effortText(shown) {
  if (shown.effort === null) return null;
  return shown.effortFrom === "guess" ? `${EFFORT_GUESS_MARK}${shown.effort}` : shown.effort;
}
function modelParts(model) {
  const match = MODEL_ID.exec(model);
  const family = FAMILIES.find((name) => name === match?.[1]);
  if (match === null || family === void 0) return null;
  const version = match[2] === void 0 ? null : match[3] === void 0 ? match[2] : `${match[2]}.${match[3]}`;
  return { family, version };
}
function modelText(model, title = false) {
  const parts = modelParts(model);
  if (parts === null) return model;
  const name = title ? `${parts.family[0]?.toUpperCase()}${parts.family.slice(1)}` : parts.family;
  return parts.version === null ? name : `${name} ${parts.version}`;
}

// hooks/rec/mask.ts
var level = "off";
var compiled = compile("off", [], null);
var CACHE_ENTRIES = 256;
var CACHE_CHARS = 4 * 1024 * 1024;
var cache = /* @__PURE__ */ new Map();
var cached = 0;
var passes = 0;
var FILE = compile("on", [], null);
function setRec(next, words, home) {
  level = next;
  compiled = compile(next, words, home);
  cache.clear();
  cached = 0;
}
function recLevel() {
  return level;
}
function mask(text) {
  if (level === "off" || text === "") return text;
  const hit = cache.get(text);
  if (hit !== void 0) return hit;
  passes++;
  const out = maskText(compiled, text);
  const size = text.length + out.length;
  if (size <= CACHE_CHARS) {
    cache.set(text, out);
    cached += size;
    for (const [cachedText, maskedText2] of cache) {
      if (cache.size <= CACHE_ENTRIES && cached <= CACHE_CHARS) break;
      cache.delete(cachedText);
      cached -= cachedText.length + maskedText2.length;
    }
  }
  return out;
}
function maskSpans(text) {
  return level === "off" ? [] : maskHits(compiled, text);
}
function maskForFile(text) {
  return maskText(FILE, text);
}
setMasker(mask);

// hooks/tools/constants.ts
var DEFAULT_COLUMNS = 120;
var EDIT_TOOLS = ["Edit", "Write", "NotebookEdit"];
var RUNNING_STATUS = "running\u2026";
var WAITING_STATUS = "waiting\u2026";
var OWN_PLUGIN = "alfred-mods";
var SKILL_KEY_PREFIX = "Skill: ";

// hooks/agents/agents.ts
function promptLines(prompt) {
  const value = (name) => {
    const match = new RegExp(`^[ \\t]*${name}:[ \\t]*(\\S+)`, "m").exec(prompt.replace(/\r\n?/g, "\n"));
    return match?.[1] === void 0 ? null : oneLine(match[1], 60);
  };
  return { plan: value("plan"), task: value("task") };
}
function newRow(spawned, now) {
  return {
    id: spawned.id,
    parentId: spawned.parentId,
    type: spawned.type,
    description: oneLine(spawned.description, 60),
    ...promptLines(spawned.prompt),
    isTeammate: spawned.isTeammate,
    model: spawned.model,
    effort: null,
    status: "running",
    isListed: false,
    startedAt: now,
    endedAt: null,
    action: null,
    report: null,
    contextTokens: null,
    tools: {},
    lastStop: null
  };
}
function upsertSpawn(rows, row2, isResume) {
  const known = isResume && rows.some((knownRow) => knownRow.id === row2.id);
  const out = known ? rows.map((knownRow) => knownRow.id === row2.id ? { ...knownRow, status: "running", startedAt: row2.startedAt, endedAt: null, isListed: false } : knownRow) : [...rows, row2];
  return keepRows(out);
}
function isLive(status2) {
  return status2 === "pending" || status2 === "running" || status2 === "waiting";
}
function keepRows(rows, limit = 50) {
  const over = rows.length - limit;
  if (over <= 0) return rows;
  const drop = new Set(rows.filter((agentRow) => !isLive(agentRow.status)).sort((left, right) => left.startedAt - right.startedAt).slice(0, over));
  return rows.filter((row2) => !drop.has(row2));
}
function refreshAgents(rows, listed, now) {
  return rows.map((row2) => {
    if (!isLive(row2.status)) return row2;
    const listedRow = listed.find((candidate) => candidate.id === row2.id);
    if (listedRow === void 0) return row2.isListed ? { ...row2, status: "completed", endedAt: now } : row2;
    return {
      ...row2,
      isListed: true,
      status: listedRow.status,
      endedAt: isLive(listedRow.status) ? null : now,
      parentId: row2.parentId ?? listedRow.parentId ?? null
    };
  });
}
function agentTime(row2, now) {
  const took = durationText((row2.endedAt ?? now) - row2.startedAt);
  switch (row2.status) {
    case "running":
      return took;
    case "waiting":
      return `waiting \xB7 ${took}`;
    case "pending":
      return "pending";
    case "completed":
      return `done in ${took}`;
    case "failed":
      return `failed after ${took}`;
    case "killed":
      return `stopped after ${took}`;
    case "idle":
      return "idle";
  }
}
function statusGlyph(status2) {
  if (isLive(status2)) return { text: "\u27F3", bold: true };
  if (status2 === "completed") return { text: "\u2713", tone: "ok" };
  return status2 === "idle" ? { text: "\xB7", tone: "dim" } : { text: "\u2717", tone: "fail" };
}
function lanesOf(rows, now) {
  return rows.filter((agentRow) => agentRow.startedAt > 0).sort((left, right) => left.startedAt - right.startedAt).slice(-8).map((row2) => ({
    label: laneLabel(row2),
    startAt: row2.startedAt,
    endAt: isLive(row2.status) ? null : row2.endedAt ?? now,
    status: row2.status,
    time: agentTime(row2, now)
  }));
}
function laneLabel(row2) {
  const asked = oneLine(row2.description, 200);
  const what = asked === "" ? row2.type : asked;
  return row2.task === null ? what : `task ${row2.task} \xB7 ${what}`;
}
var LANE_MAX = 40;
function laneFit(lanes, columns) {
  const time2 = Math.max(0, ...lanes.map((lane) => [...lane.time].length));
  const room = columns - 4 - time2;
  const longest = Math.min(LANE_MAX, Math.max(6, ...lanes.map((lane) => [...lane.label].length)));
  const label = Math.min(longest, room - 10);
  return label < 6 ? null : { label, bar: Math.min(LANE_MAX, room - label), time: time2 };
}
function reportLine(report) {
  const lines = report.split("\n").map((line) => line.trim()).filter((line) => line !== "" && !/^([-*_=]\s*){3,}$/.test(line) && !line.startsWith("```"));
  const isHeading = (line) => /^#{1,6}\s/.test(line);
  return (lines.find((line) => !isHeading(line)) ?? lines[0] ?? "").replace(/^#{1,6}\s+/, "");
}
function addLoopStep(loops, id, output, now) {
  const known = loops.find((loop) => loop.id === id);
  if (known !== void 0) return loops.map((loop) => loop === known ? { ...loop, steps: loop.steps + 1, outputTokens: loop.outputTokens + output, lastAt: now } : loop);
  return [...loops, { id, steps: 1, outputTokens: output, firstAt: now, lastAt: now, isDone: false }].slice(-60);
}
var LOOPS_NOTE = "(no spawn: compactions, forks)";
function loopsLine(loops, now, note) {
  if (loops.length === 0) return [];
  const active = loops.filter((loop) => !loop.isDone && now - loop.lastAt < 15e3).length;
  const output = loops.reduce((sum, loop) => sum + loop.outputTokens, 0);
  return [[{ text: `Other loops ${loops.length} \xB7 ${active} active \xB7 out ${tokensText(output)}` }], [{ text: note, tone: "dim" }]];
}
function statusAt(reason, isTeammate) {
  if (isTeammate) return "idle";
  return reason === "answer" ? "completed" : reason === "aborted" ? "killed" : "failed";
}
function actionOf(tool, target) {
  return target === "" ? tool : `${tool} ${target}`;
}
function contextTokensOf(usage) {
  return usage.input_tokens + usage.cache_read_input_tokens + usage.cache_creation_input_tokens + usage.output_tokens;
}
function agentTree(rows) {
  const byId = new Map(rows.map((agentRow) => [agentRow.id, agentRow]));
  const parentOf2 = (agentRow) => {
    if (agentRow.parentId === null || !byId.has(agentRow.parentId)) return null;
    const seen = /* @__PURE__ */ new Set();
    for (let parentId = agentRow.parentId; parentId !== null && !seen.has(parentId); parentId = byId.get(parentId)?.parentId ?? null) {
      if (parentId === agentRow.id) return null;
      seen.add(parentId);
    }
    return agentRow.parentId;
  };
  const kids = /* @__PURE__ */ new Map();
  for (const agentRow of [...rows].sort((left, right) => left.startedAt - right.startedAt)) {
    const parent = parentOf2(agentRow);
    kids.set(parent, [...kids.get(parent) ?? [], agentRow]);
  }
  const out = [];
  const walk = (parent, depth, lead) => {
    const list = kids.get(parent) ?? [];
    list.forEach((agentRow, i) => {
      const isLast = i === list.length - 1;
      out.push({ row: agentRow, depth, isLast, prefix: `${lead}${isLast ? "\u2514 " : "\u251C "}` });
      walk(agentRow.id, depth + 1, `${lead}${isLast ? "  " : "\u2502 "}`);
    });
  };
  walk(null, 1, "");
  return out;
}
function toolSummary(tools) {
  const out = { tools: [], skills: [] };
  for (const [key2, stat] of Object.entries(tools)) {
    const count2 = (glyph, markCount) => markCount === 0 ? "" : markCount === stat.calls ? ` ${glyph}` : ` ${glyph}${markCount}`;
    const marks = stat.failed === 0 && stat.stopped === 0 ? " \u2713" : `${count2("\u2717", stat.failed)}${count2("\u2298", stat.stopped)}`;
    if (key2.startsWith(SKILL_KEY_PREFIX)) out.skills.push(`${key2.slice(SKILL_KEY_PREFIX.length)} \xD7${stat.calls}`);
    else out.tools.push(`${key2} \xD7${stat.calls}${marks}`);
  }
  return out;
}
var stepMarkOf = (row2) => row2.plan !== null && row2.task !== null ? `${row2.plan}:${row2.task}` : null;

// hooks/core/forecast.ts
var BLOCKS = "\u2581\u2582\u2583\u2584\u2585\u2586\u2587";
function turnsLeft(percents, threshold = 80) {
  const last = percents[percents.length - 1];
  if (percents.length < 3 || last === void 0 || last >= threshold) return null;
  const recent = percents.slice(-6);
  const deltas = recent.slice(1).map((p, i) => p - (recent[i] ?? p));
  const mean = deltas.reduce((sum, d) => sum + d, 0) / deltas.length;
  return mean > 0 ? Math.ceil((threshold - last) / mean) : null;
}
var LENGTH = { five_hour: 5 * 36e5, seven_day: 7 * 864e5 };
function paceForecast(kind, points, resetsAt, now) {
  const first = points[0];
  const last = points[points.length - 1];
  const length = LENGTH[kind];
  if (length === void 0 || points.length < 3 || first === void 0 || last === void 0) return null;
  if (last.at - first.at < length * 0.05 || now < last.at) return null;
  const rise = last.percent - first.percent;
  if (rise <= 0) return "on-pace";
  const limitAt = last.at + (100 - last.percent) * (last.at - first.at) / rise;
  return resetsAt === null || limitAt < resetsAt ? { limitAt } : "on-pace";
}
function spark(values) {
  return values.map((v) => BLOCKS[Math.max(0, Math.min(6, Math.floor(v * 7 / 100)))]).join("");
}
function localDate(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// hooks/core/draw.tsx
var show = (text) => mask(printable(text));
var COLOR = {
  ok: "success",
  warn: "warning",
  fail: "error",
  usage: "#60a5fa",
  skill: "#65a30d",
  agents: "#f472b6",
  cache: "#22d3ee",
  opus: "#ff8c1a",
  sonnet: "#3d9bff",
  haiku: "#19c3a6",
  fable: "#d16bff",
  plan: "#ca8a04",
  handoff: "#a78bfa",
  // The project row's git:( ) and branch, and the usage row's counts (the user, 2026-11-11)
  git: "#c084fc",
  branch: "#eab308",
  counts: "#66d9e8"
};
function style(seg, noColor) {
  const out = {};
  if (seg.bold === true) out.bold = true;
  if (noColor || seg.tone === void 0) return out;
  if (seg.tone === "dim") out.dimColor = true;
  else out.color = COLOR[seg.tone];
  return out;
}
function polyline(values, noColor) {
  const step = values.length > 1 ? 120 / (values.length - 1) : 0;
  const points = values.map((v, i) => `${(values.length > 1 ? i * step : 60).toFixed(1)},${(24 - Math.max(0, Math.min(100, v)) * 0.24).toFixed(1)}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 24"><polyline fill="none" stroke="${noColor ? "currentColor" : COLOR.usage}" stroke-width="1.5" points="${points.join(" ")}"/></svg>`;
}
var drawsSvg = (e) => e.surface === "desktop" || e.surface === "vscode";
function spans(lanes, now, width) {
  const start = Math.min(...lanes.map((l) => l.startAt));
  const end = lanes.some((l) => l.endAt === null) ? now : Math.max(...lanes.map((l) => l.endAt ?? now));
  const span = Math.max(1, end - start);
  return lanes.map((lane) => {
    const from = Math.min(width - 1, Math.max(0, Math.floor((lane.startAt - start) / span * width)));
    const to = Math.min(width, Math.max(from + 1, Math.ceil(((lane.endAt ?? end) - start) / span * width)));
    return { before: from, bar: to - from, after: width - to };
  });
}
function laneLine(lane, s, w) {
  const glyph = statusGlyph(lane.status);
  return [
    { ...glyph, text: `${glyph.text} ` },
    { text: lane.label, width: w.label },
    { text: " " },
    ...s.before > 0 ? [{ text: "\xB7".repeat(s.before), tone: "dim" }] : [],
    { text: "\u2501".repeat(s.bar), ...glyph.tone === void 0 ? { bold: true } : { tone: glyph.tone } },
    ...s.after > 0 ? [{ text: "\xB7".repeat(s.after), tone: "dim" }] : [],
    { text: " " },
    { text: lane.time, tone: "dim", width: w.time }
  ];
}
var LANE_HEX = { running: "#3b82f6", done: "#16a34a", failed: "#dc2626", other: "#8b5cf6", label: "#6b7280" };
var laneHex = (s) => s === "running" ? LANE_HEX.running : s === "completed" ? LANE_HEX.done : s === "failed" || s === "killed" ? LANE_HEX.failed : LANE_HEX.other;
var xml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function lanesSvg(lanes, now, noColor) {
  const ROW = 18;
  const W = 520;
  const at = spans(lanes, now, 100);
  const body = lanes.map((lane, i) => {
    const s = at[i] ?? { before: 0, bar: 1, after: 99 };
    const left = 150 + s.before / 100 * (W - 160);
    const w = Math.max(3, s.bar / 100 * (W - 160));
    const chars = [...show(lane.label)];
    const label = xml(chars.length > 22 ? `${chars.slice(0, 21).join("")}\u2026` : chars.join(""));
    const fill = noColor ? "currentColor" : laneHex(lane.status);
    return `<text x="4" y="${i * ROW + 13}" font-size="11" fill="${noColor ? "currentColor" : LANE_HEX.label}">${label}</text><rect x="${left.toFixed(1)}" y="${i * ROW + 4}" width="${w.toFixed(1)}" height="10" rx="3" fill="${fill}"/>`;
  }).join("");
  const h2 = lanes.length * ROW + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h2}" viewBox="0 0 ${W} ${h2}">${body}</svg>`;
}
function chart(ui, e, values, noColor) {
  const alt = show(spark(values));
  if (drawsSvg(e) && "Svg" in ui) {
    const { Svg } = ui;
    return /* @__PURE__ */ h(Svg, { source: polyline(values, noColor), alt, width: 120, height: 24 });
  }
  const { Text } = ui;
  return /* @__PURE__ */ h(Text, { ...style({ tone: "usage" }, noColor) }, alt);
}
var cellsOf = (text) => [...text].length;
var CHART_MAX = 20;
function textPieces(seg, text) {
  let start = 0;
  while (text[start] === " ") start++;
  if (text.length > 0 && start === text.length) return [{ kind: "gap", width: text.length }];
  let end = text.length;
  while (end > start && text[end - 1] === " ") end--;
  const out = [];
  let ml = start;
  let from = start;
  let i = start;
  while (i < end) {
    if (text[i] !== " " || text[i + 1] !== " ") {
      i++;
      continue;
    }
    let j = i;
    while (text[j] === " ") j++;
    out.push({ kind: "text", text: text.slice(from, i), ml, mr: j - i, seg });
    ml = 0;
    from = j;
    i = j;
  }
  out.push({ kind: "text", text: text.slice(from, end), ml, mr: text.length - end, seg });
  return out;
}
function piecesOf(line, isSvg) {
  return line.flatMap((seg) => {
    if ("text" in seg) return seg.width === void 0 ? textPieces(seg, show(seg.text)) : [{ kind: "cell", text: show(seg.text), width: seg.width, seg }];
    if ("code" in seg) return [{ kind: "code", source: show(seg.code) }];
    if ("lanes" in seg) return [];
    if ("chart" in seg) {
      const values = seg.chart.slice(-CHART_MAX);
      return [{ kind: "chart", values, cells: isSvg ? CHART_MAX : values.length }];
    }
    const isPlain = seg.button.isText === true || isPlainButton(seg.button);
    return [{ kind: "button", button: seg.button, label: show(seg.button.label), isPlain }];
  });
}
function pieceCells(p) {
  switch (p.kind) {
    case "text":
      return p.ml + cellsOf(p.text) + p.mr;
    case "gap":
    case "cell":
      return p.width;
    case "button":
      return buttonCells(cellsOf(p.label), p.button.hotkey, p.isPlain);
    case "chart":
      return p.cells;
    case "code":
      return 0;
  }
}
function fitFromStart(pieces, columns) {
  const out = [];
  let used = 0;
  let isFirst = true;
  for (const p of pieces) {
    if (p.kind === "code") {
      out.push({ piece: p });
      continue;
    }
    const width = pieceCells(p);
    if (used + width <= columns) {
      out.push({ piece: p });
      used += width;
      isFirst = false;
      continue;
    }
    const room = columns - used;
    if (p.kind === "text" && (room - p.ml >= 4 || isFirst)) out.push({ piece: p, cut: Math.max(1, room - p.ml) });
    else if (isFirst && (p.kind === "cell" || p.kind === "gap")) out.push({ piece: { ...p, width: Math.max(1, columns) } });
    else if (isFirst) out.push({ piece: p });
    break;
  }
  return out;
}
function fit(pieces, columns) {
  const whole3 = fitFromStart(pieces, columns);
  let k = pieces.length;
  while (k > 0 && (pieces[k - 1]?.kind === "button" || pieces[k - 1]?.kind === "gap")) k--;
  const tail = pieces.slice(k);
  if (k === 0 || !tail.some((p) => p.kind === "button") || whole3.length === pieces.length && whole3.every((f) => f.cut === void 0)) return whole3;
  const room = columns - tail.reduce((sum, p) => sum + pieceCells(p), 0);
  const head = fitFromStart(pieces.slice(0, k), room);
  const last = head[head.length - 1];
  if (room <= 0 || last?.piece.kind !== "text" || last.cut === void 0 || last.cut < 4) return whole3;
  return [...head, ...tail.map((piece) => ({ piece }))];
}
function drawLines(ui, e, lines, o) {
  const { Box, Button, Code, Text } = ui;
  const draw = (face) => ({ piece: p, cut: cut2 }) => {
    switch (p.kind) {
      case "gap":
        return /* @__PURE__ */ h(Box, { width: p.width, flexShrink: 0 });
      case "cell": {
        const end = p.seg.align === "end" ? { justifyContent: "flex-end" } : {};
        return /* @__PURE__ */ h(Box, { width: p.width, flexShrink: 0, ...end }, /* @__PURE__ */ h(Text, { ...style(p.seg, o.noColor), ...face, wrap: "truncate-end" }, p.text));
      }
      case "text": {
        const margins = { ...p.ml > 0 ? { marginLeft: p.ml } : {}, ...cut2 === void 0 && p.mr > 0 ? { marginRight: p.mr } : {} };
        if (cut2 !== void 0) return /* @__PURE__ */ h(Box, { width: cut2, flexShrink: 0, ...margins }, /* @__PURE__ */ h(Text, { ...style(p.seg, o.noColor), ...face, wrap: "truncate-end" }, p.text));
        return /* @__PURE__ */ h(Box, { flexShrink: 0, ...margins }, /* @__PURE__ */ h(Text, { ...style(p.seg, o.noColor), ...face }, p.text));
      }
      case "chart":
        return /* @__PURE__ */ h(Box, { width: p.cells, flexShrink: 0 }, chart(ui, e, p.values, o.noColor));
      case "code":
        return /* @__PURE__ */ h(Code, { source: p.source });
      case "button": {
        if (p.button.isText === true) return /* @__PURE__ */ h(Box, { flexShrink: 0 }, /* @__PURE__ */ h(Text, { ...style({ tone: "dim" }, o.noColor), ...face }, p.label));
        const { key: key2, hotkey, tone } = p.button;
        const press = () => {
          void o.press[key2]?.();
        };
        const props = { key: key2, label: p.label, onPress: press, ...hotkey === void 0 ? {} : { hotkey }, ...p.isPlain ? { plain: true } : {} };
        if (tone === void 0) return /* @__PURE__ */ h(Button, { ...props });
        return /* @__PURE__ */ h(Button, { ...props }, /* @__PURE__ */ h(Text, { ...style({ tone, bold: true }, o.noColor) }, p.label));
      }
    }
  };
  const width = o.fill === true ? {} : { width: o.columns };
  const isSvg = drawsSvg(e);
  const plain2 = draw({});
  const row2 = (line, key2, face = plain2) => /* @__PURE__ */ h(Box, { key: key2, flexDirection: "row", ...width, minHeight: 1, overflow: "hidden" }, fit(piecesOf(line, isSvg), o.columns).map(face));
  const laneRows = (seg, n) => {
    if (drawsSvg(e) && "Svg" in ui) {
      const { Svg } = ui;
      const alt = show(`${seg.lanes.length} agents on a time axis`);
      return [/* @__PURE__ */ h(Box, { key: `line-${n}`, flexDirection: "column", ...width, overflow: "hidden" }, /* @__PURE__ */ h(Svg, { source: lanesSvg(seg.lanes, seg.now, o.noColor), alt }))];
    }
    const w = laneFit(seg.lanes, o.columns) ?? { label: 6, time: Math.max(0, ...seg.lanes.map((l) => [...l.time].length)), bar: 1 };
    const at = spans(seg.lanes, seg.now, w.bar);
    const face = e.surface === "mobile" ? draw({ mono: true }) : plain2;
    return seg.lanes.map((l, k) => row2(laneLine(l, at[k] ?? { before: 0, bar: w.bar, after: 0 }, w), `line-${n}-${k}`, face));
  };
  const rows = (line, index) => {
    const only = line.length === 1 ? line[0] : void 0;
    if (only !== void 0 && "lanes" in only) return laneRows(only, index);
    return [row2(line, `line-${index}`)];
  };
  return /* @__PURE__ */ h(Box, { flexDirection: "column" }, lines.flatMap(rows));
}
function drawUnder(ui, e, beneath, lines, o) {
  const { Box } = ui;
  return /* @__PURE__ */ h(Box, { flexDirection: "column" }, beneath, drawLines(ui, e, lines, o));
}
function drawUnderNote(ui, beneath, text) {
  const { Box, Text } = ui;
  return /* @__PURE__ */ h(Box, { flexDirection: "column" }, beneath, /* @__PURE__ */ h(Text, { dimColor: true, wrap: "truncate-end" }, text));
}
function drawNote(ui, text) {
  const { Box, Text } = ui;
  return /* @__PURE__ */ h(Box, { flexDirection: "column" }, /* @__PURE__ */ h(Text, { dimColor: true, wrap: "truncate-end" }, text));
}
function drawWithInput(ui, e, top, input, bottom, o) {
  if (!("Input" in ui)) return drawLines(ui, e, [...top, ...bottom], o);
  const { Box, Input } = ui;
  return /* @__PURE__ */ h(Box, { flexDirection: "column" }, drawLines(ui, e, top, o), /* @__PURE__ */ h(Input, { key: input.key, label: show(input.label), submitLabel: show(input.submitLabel), autoFocus: true, onSubmit: (value) => input.onSubmit(value) }), drawLines(ui, e, bottom, o));
}

// hooks/core/failsafe.ts
var REC_HIDDEN = "\u2039row hidden: REC could not mask it\u203A";
var SPINNER_WORD = "Working";
function bandFailed(kind) {
  return `alfred-mods: the band failed to draw (${kind})`;
}
function paneFailed(kind, message, isRec) {
  const head = `alfred-mods: the pane failed to draw (${kind})`;
  const text = Array.from(printable(message ?? "").replace(/\s+/g, " ").trim()).slice(0, 120).join("");
  return isRec || text === "" ? head : `${head}: ${text}`;
}
function commandFailed(command, kind) {
  return `alfred-mods: ${command} failed (${kind})`;
}

// hooks/rec/sites.ts
var REFUSED = [];
var isRecord = (value) => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};
var OPAQUE = /* @__PURE__ */ new Set(["base64"]);
var PEM_BEGIN = /-----BEGIN[A-Z ]{0,40}PRIVATE KEY-----/;
var PEM_END = /-----END[A-Z ]{0,40}PRIVATE KEY-----/;
function keyLines(lines, fn) {
  const out = /* @__PURE__ */ new Set();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (typeof line !== "string" || !PEM_BEGIN.test(line) || PEM_END.test(line) || fn(line) === line) continue;
    while (++i < lines.length && typeof lines[i] === "string") {
      out.add(i);
      if (PEM_END.test(lines[i])) break;
    }
  }
  return out;
}
function maskDeep(value, fn) {
  if (typeof value === "string") return fn(value);
  if (Array.isArray(value)) {
    const keyed = keyLines(value, fn);
    const out = value.map((item, i) => keyed.has(i) ? `${/^[ +-]/.exec(item)?.[0] ?? ""}\u2039key\u203A` : maskDeep(item, fn));
    return out.some((item, i) => item !== value[i]) ? out : value;
  }
  if (isRecord(value)) {
    const out = Object.entries(value).map(([key2, entryValue]) => [key2, OPAQUE.has(key2) ? entryValue : maskDeep(entryValue, fn)]);
    return out.some(([key2, entryValue]) => entryValue !== value[key2]) ? Object.fromEntries(out) : value;
  }
  return value;
}
function stringsOf(value) {
  if (typeof value === "string") return value === "" ? [] : [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (isRecord(value)) return Object.entries(value).flatMap(([key2, entryValue]) => OPAQUE.has(key2) ? [] : stringsOf(entryValue));
  return [];
}
var HIDDEN_ERROR = "Error \xB7 text hidden while REC is on";
function maskResult(result, fn, refused = REFUSED) {
  if (result.isErrored) {
    const error = result.error ?? (typeof result.output === "string" ? result.output : null);
    if (error === null) return { kind: "tree", text: HIDDEN_ERROR };
    const masked = fn(error);
    return masked === error ? { kind: "same" } : { kind: "tree", text: masked };
  }
  const output = maskDeep(result.output, fn);
  if (output === result.output) return { kind: "same" };
  if (refused.includes(result.tool)) return { kind: "tree", text: stringsOf(output).join("\n") };
  return { kind: "output", output };
}
function resultLines(text, opts) {
  const all = printable(text).split("\n");
  const shown = all.slice(0, opts.isExpanded ? 500 : 5);
  const lead = (i) => opts.gutter ? i === 0 ? "  \u23BF  " : "     " : "";
  const lines = shown.map((line, i) => [opts.isErrored ? { text: lead(i) + line, tone: "fail" } : { text: lead(i) + line }]);
  if (all.length > shown.length) lines.push([{ text: `${lead(1)}\u2026 +${all.length - shown.length} lines`, tone: "dim" }]);
  return lines;
}
var BARE = new RegExp(String.raw`^(:?)‹(${TOKEN_KINDS.join("|")})›$`);
var HEADER_MAX = 12;
function maskDialog(questions, spans2) {
  const values = /* @__PURE__ */ new Map();
  const valueOf2 = (text, hit) => {
    const match = BARE.exec(hit.text);
    const lead = match?.[1] ?? "";
    const kind = match?.[2];
    const value = text.slice(hit.start + lead.length, hit.end);
    return kind === void 0 || value === hit.text.slice(lead.length) ? null : { kind, value: value.toLowerCase(), lead };
  };
  questions.forEach((question) => maskQuestion(question, (text) => {
    for (const hit of spans2(text)) {
      const found = valueOf2(text, hit);
      const list = found === null ? null : values.get(found.kind) ?? [];
      if (found !== null && list !== null && !list.includes(found.value)) values.set(found.kind, [...list, found.value]);
    }
    return text;
  }));
  const masked = questions.map((question) => maskQuestion(question, (text) => {
    const hits = spans2(text);
    if (hits.length === 0) return text;
    let out = "";
    let at = 0;
    for (const hit of hits) {
      const found = valueOf2(text, hit);
      const list = found === null ? [] : values.get(found.kind) ?? [];
      out += text.slice(at, hit.start) + (found !== null && list.length > 1 ? `${found.lead}\u2039${found.kind} ${list.indexOf(found.value) + 1}\u203A` : hit.text);
      at = hit.end;
    }
    return out + text.slice(at);
  }));
  if (masked.every((question, i) => question === questions[i])) return questions;
  return masked.map((question, i) => {
    const before = questions[i];
    if (!isRecord(question) || !isRecord(before) || typeof question.header !== "string") return question;
    if (question.header === before.header || question.header.length <= HEADER_MAX) return question;
    return { ...question, header: cutMasked(question.header, HEADER_MAX) };
  });
}
function neutralDialog(questions) {
  return questions.map((question, i) => {
    const out = maskQuestion(question, () => "\u2039hidden\u203A");
    return questions.length > 1 && isRecord(out) && typeof out.question === "string" ? { ...out, question: `\u2039hidden ${i + 1}\u203A` } : out;
  });
}
function maskQuestion(question, fn) {
  if (!isRecord(question) || !Array.isArray(question.options)) return maskDeep(question, fn);
  const { options, ...rest } = question;
  const outRest = maskDeep(rest, fn);
  const outOptions = options.map((option) => {
    if (!isRecord(option) || !("label" in option)) return maskDeep(option, fn);
    const { label, ...others } = option;
    const out = maskDeep(others, fn);
    return out === others ? option : { label, ...out };
  });
  const isSame = outRest === rest && outOptions.every((option, i) => option === options[i]);
  return isSame ? question : { ...outRest, options: outOptions };
}

// hooks/tools/effects.ts
import { atom as atom8, read as read8, update as update8 } from "claude-code";

// hooks/session/effects.ts
import { atom, read, update } from "claude-code";

// hooks/core/folders.ts
var withoutTrailingSeparators = (folder) => folder.replace(/[\\/]+$/, "");
var folderKey = (folder) => withoutTrailingSeparators(folder.replace(/\\/g, "/"));
function isFolderOf(folder, root) {
  const key2 = folderKey(folder);
  const at = folderKey(root);
  return key2 === at || key2 !== "" && at.startsWith(`${key2}/`);
}

// hooks/place/place.ts
function headBranch(text) {
  const trimmed = text.trim();
  const ref = /^ref: refs\/heads\/(.+)$/.exec(trimmed);
  if (ref !== null) return ref[1] ?? null;
  return /^[0-9a-f]{40}([0-9a-f]{24})?$/.test(trimmed) ? trimmed.slice(0, 7) : null;
}
function gitDirOf(text, dir) {
  const match = /^gitdir:\s*(.+)$/m.exec(text);
  const to = match?.[1]?.trim();
  if (to === void 0 || to === "") return null;
  return /^([A-Za-z]:)?[\\/]/.test(to) ? to : `${dir}/${to}`;
}
var baseName = (path) => withoutTrailingSeparators(path).split(/[\\/]/).pop() ?? "";
function folderOf(cwd, root) {
  const cwdPath = folderKey(cwd);
  const rootPath = folderKey(root);
  const fold = (path) => /^[A-Za-z]:/.test(cwdPath) ? path.toLowerCase() : path;
  if (fold(cwdPath) === fold(rootPath)) return null;
  if (fold(cwdPath).startsWith(`${fold(rootPath)}/`)) return cwdPath.slice(rootPath.length + 1);
  return `\u2026/${baseName(cwd)}`;
}
function parentOf(path) {
  const trimmed = withoutTrailingSeparators(path);
  const cut2 = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
  if (cut2 < 0 || trimmed === "" || /^[A-Za-z]:$/.test(trimmed)) return null;
  return cut2 === 0 ? "/" : trimmed.slice(0, cut2);
}
var joinPath = (dir, name) => /[\\/]$/.test(dir) ? `${dir}${name}` : `${dir}/${name}`;
var withPlace = (place) => (session) => session.place?.project === place.project && session.place.folder === place.folder && session.place.branch === place.branch ? session : { ...session, place: { ...place, ...session.place?.changes === void 0 ? {} : { changes: session.place.changes }, ...session.place?.sync === void 0 ? {} : { sync: session.place.sync } } };

// hooks/session/cost.ts
var DAY = 864e5;
var lastOf = (entries, sessionId) => entries[`cost-last:${sessionId}`];
function baseWrites(entries, sessionId, usd, now) {
  return lastOf(entries, sessionId) === void 0 ? { [`cost-last:${sessionId}`]: { micros: Math.round(usd * 1e6), at: now } } : {};
}
function recordWrites(entries, sessionId, usd, now) {
  const micros = Math.round(usd * 1e6);
  const before = lastOf(entries, sessionId)?.micros ?? 0;
  const day = `cost:${localDate(now)}:${sessionId}`;
  return {
    [day]: Number(entries[day] ?? 0) + (micros >= before ? micros - before : micros),
    [`cost-last:${sessionId}`]: { micros, at: now }
  };
}
function dayUsd(entries, now) {
  const prefix = `cost:${localDate(now)}:`;
  return Object.entries(entries).reduce((sum, [key2, value]) => key2.startsWith(prefix) ? sum + Number(value ?? 0) : sum, 0) / 1e6;
}
function staleKeys(entries, now) {
  const oldest = localDate(now - 7 * DAY);
  return Object.entries(entries).filter(([key2, value]) => key2.startsWith("cost:") ? (key2.split(":")[1] ?? "") < oldest : key2.startsWith("cost-last:") && (value?.at ?? 0) < now - 7 * DAY).map(([key2]) => key2);
}

// hooks/session/windows.ts
function storedWindows(value, now) {
  if (typeof value !== "object" || value === null) return null;
  const stored = value;
  if (typeof stored.at !== "number" || !Array.isArray(stored.windows)) return null;
  const windows = [];
  for (const rawWindow of stored.windows) {
    if (typeof rawWindow !== "object" || rawWindow === null) return null;
    const windowFields = rawWindow;
    const resetsAt = windowFields.resetsAt;
    if (typeof windowFields.kind !== "string" || typeof windowFields.percentUsed !== "number" || typeof resetsAt !== "string") return null;
    const reset = Date.parse(resetsAt);
    if (!Number.isNaN(reset) && reset > now) windows.push({ kind: windowFields.kind, percentUsed: windowFields.percentUsed, resetsAt });
  }
  return windows.length === 0 ? null : { at: stored.at, windows };
}
function nextWindows(usage, fresh, isRead) {
  if (fresh.length > 0 || isRead || usage.rateWindowsAt === void 0) return { rateWindows: fresh };
  return { rateWindows: usage.rateWindows, rateWindowsAt: usage.rateWindowsAt };
}
function dropPassed(usage, now) {
  if (usage.rateWindowsAt === void 0) return null;
  const left = usage.rateWindows.filter((rateWindow) => rateWindow.resetsAt === null || !(Date.parse(rateWindow.resetsAt) <= now));
  if (left.length === usage.rateWindows.length) return null;
  const { rateWindowsAt, ...rest } = usage;
  return left.length === 0 ? { ...rest, rateWindows: [] } : { ...rest, rateWindows: left, rateWindowsAt };
}
var storedMark = (windowsAt) => windowsAt === void 0 || windowsAt === null ? "" : "\u2248";
var rateWindowsOf = (limits) => limits.map((limit) => ({ kind: limit.kind, percentUsed: limit.percentUsed, resetsAt: limit.resetsAt ?? null }));

// hooks/band/gauges.ts
var ORDER = ["five_hour", "seven_day"];
function windowLabel(kind) {
  return WINDOW_LABEL[kind] ?? kind;
}
function resetAtOf(rateWindow) {
  const reset = rateWindow.resetsAt === null ? NaN : Date.parse(rateWindow.resetsAt);
  return Number.isNaN(reset) ? null : reset;
}
var percentText = (percent) => `${Math.round(percent)}%`;
var percentSeg = (percent, mark = "") => ({ text: ` ${mark}${percentText(percent)}`, tone: toneOf(percent) });
function barSegs(percent) {
  const [filled, empty] = barText(percent);
  return [{ text: filled, tone: toneOf(percent) }, { text: empty, tone: "dim" }];
}
function windowsInOrder(windows) {
  const rank = (rateWindow) => ORDER.includes(rateWindow.kind) ? ORDER.indexOf(rateWindow.kind) : ORDER.length;
  return [...windows].sort((left, right) => rank(left) - rank(right));
}
function fiveHourPace(input) {
  const fiveHour = input.usage.rateWindows.find((rateWindow) => rateWindow.kind === "five_hour");
  if (fiveHour === void 0) return null;
  return paceForecast("five_hour", input.pace.five_hour?.points ?? [], resetAtOf(fiveHour), input.now);
}
function resetSegs(rateWindow) {
  const reset = resetAtOf(rateWindow);
  return reset === null ? [] : [{ text: ` (${whenText(reset)})`, tone: "dim" }];
}
function gauges(input) {
  const usage = input.usage;
  const out = [];
  const sep = () => {
    if (out.length > 0) out.push({ text: ROW_JOIN, tone: "dim" });
  };
  out.push(...contextSegs(usage, input.runway));
  if (usage.contextPercent !== null || (input.runway ?? null) !== null) {
    const left = turnsLeft(input.turns.flatMap((turn) => turn.contextPercent === null ? [] : [turn.contextPercent]), input.forecast?.at);
    if (left !== null) out.push({ text: ` \u2248${left} turns`, tone: "dim" });
  }
  const mark = storedMark(usage.rateWindowsAt);
  for (const rateWindow of windowsInOrder(usage.rateWindows)) {
    sep();
    const label = windowLabel(rateWindow.kind);
    if (rateWindow.kind === "five_hour") {
      out.push({ text: `${label} `, tone: "usage" }, ...barSegs(rateWindow.percentUsed), percentSeg(rateWindow.percentUsed, mark), ...resetSegs(rateWindow));
      const pace = fiveHourPace(input);
      if (pace === "on-pace") out.push({ text: " on pace", tone: "ok" });
      else if (pace !== null) out.push({ text: ` full \u2248${clockText(pace.limitAt)}`, tone: "warn" });
    } else out.push({ text: `${label} `, tone: "usage" }, { text: `${mark}${percentText(rateWindow.percentUsed)}`, tone: toneOf(rateWindow.percentUsed) }, ...resetSegs(rateWindow));
  }
  if (usage.costUsd !== null) {
    sep();
    out.push({ text: usdText(usage.costUsd) });
  }
  return out;
}
function contextSegs(usage, runway) {
  if (runway !== void 0 && runway !== null) {
    return [{ text: "ctx ", tone: "usage" }, ...barSegs(runway.percent), percentSeg(runway.percent), { text: ` of ${tokensText(runway.resumeAt)}`, tone: "usage" }];
  }
  return usage.contextPercent === null ? [{ text: "ctx \u2014", tone: "usage" }] : [{ text: "ctx ", tone: "usage" }, ...barSegs(usage.contextPercent), percentSeg(usage.contextPercent)];
}
function narrowGauges(usage, runway) {
  const out = [];
  const sep = () => {
    if (out.length > 0) out.push({ text: " \xB7 ", tone: "dim" });
  };
  out.push(...contextSegs(usage, runway));
  for (const rateWindow of windowsInOrder(usage.rateWindows)) {
    sep();
    out.push({ text: `${windowLabel(rateWindow.kind)} `, tone: "usage" }, ...barSegs(rateWindow.percentUsed), percentSeg(rateWindow.percentUsed, storedMark(usage.rateWindowsAt)), ...resetSegs(rateWindow));
  }
  return out;
}
function timesOf(input, isLive2 = false) {
  const you = (isLive2 ? input.live.promptAt : null) ?? input.turns[input.turns.length - 1]?.promptAt ?? input.session.lastPromptAt;
  return { you: you === null ? null : `you ${clockText(you)}`, claude: input.session.lastReplyAt === null ? null : `Claude ${clockText(input.session.lastReplyAt)}` };
}
function timeParts(input, upTo = 2, isLive2 = false) {
  const { you, claude } = timesOf(input, isLive2);
  return [you, claude].filter((part) => part !== null).slice(0, upTo);
}
function times(input, upTo = 2) {
  const parts = timeParts(input, upTo);
  return parts.length === 0 ? [] : [{ text: `${ROW_JOIN}${parts.join(" \xB7 ")}`, tone: "dim" }];
}

// hooks/core/press.ts
function pressFailedText(error) {
  const message = error instanceof Error ? error.message : String(error);
  return `${PRESS_FAILED} ${oneLine(message, PRESS_MESSAGE_CELLS)}`;
}

// hooks/core/effects.ts
async function readTextFile($, path) {
  try {
    return await $.fs.read(path);
  } catch {
    return null;
  }
}
function readRootOrCwd($) {
  return $.session.root().catch(() => $.session.cwd());
}
async function closePane($, id, name) {
  const panes = await $.ui.panes().catch(() => []);
  if (!panes.some((p) => p.id === id)) return `The ${name} is not open.`;
  await $.ui.close({ id });
  return `Closed the ${name}.`;
}
async function isNoColor($) {
  return (await $.env.get("NO_COLOR") ?? "") !== "";
}
function toast($, text, timeoutMs) {
  const shown = mask(printable(text));
  if (timeoutMs === void 0) $.ui.toast(shown);
  else $.ui.toast(shown, { timeoutMs });
}
function settlePress($, work) {
  return async () => {
    try {
      await work();
    } catch (error) {
      try {
        toast($, pressFailedText(error));
      } catch {
      }
    }
  };
}
function settlePresses($, press) {
  return Object.fromEntries(Object.entries(press).map(([key2, work]) => [key2, settlePress($, work)]));
}

// hooks/session/constants.ts
var WINDOW_TOAST_MARKS = [75, 90];
var PACE_POINTS_KEPT = 20;
var TURNS_KEPT = 50;
var WAITING_PROMPTS_KEPT = 5;
var MIN_TURN_SPEND_USD = 5e-3;
var AGENT_REPORT_MAX = 4e3;
var MID_TURN_READ_MS = 5e3;

// hooks/session/effects.ts
var INITIAL_TURNS = [];
var turnsAtom = atom({ plugin: "alfred-mods", key: "turns" }, INITIAL_TURNS, { shape: "turns-2" });
function readTurns($) {
  return read($, turnsAtom);
}
function updateTurns($, change) {
  return update($, turnsAtom, change);
}
function resetTurns($) {
  return update($, turnsAtom, () => INITIAL_TURNS);
}
var INITIAL_LIVE = { turnId: null, startedAt: null, toolCalls: 0, toolFailures: 0, runningCalls: [], promptAt: null };
var liveAtom = atom({ plugin: "alfred-mods", key: "live" }, INITIAL_LIVE, { shape: "live-4" });
function readLive($) {
  return read($, liveAtom);
}
function updateLive($, change) {
  return update($, liveAtom, change);
}
function resetLive($) {
  return update($, liveAtom, () => INITIAL_LIVE);
}
var INITIAL_USAGE = {
  contextTokens: null,
  contextWindow: null,
  contextPercent: null,
  startedAt: null,
  rateWindows: [],
  costUsd: null,
  todayUsd: null,
  readingAt: 0
};
var usageAtom = atom({ plugin: "alfred-mods", key: "usage" }, INITIAL_USAGE, { shape: "usage-2" });
function readUsage($) {
  return read($, usageAtom);
}
function updateUsage($, change) {
  return update($, usageAtom, change);
}
function resetUsage($) {
  return update($, usageAtom, () => INITIAL_USAGE);
}
var INITIAL_TOTALS = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, stepOutput: 0, stepMs: 0 };
var totalsAtom = atom({ plugin: "alfred-mods", key: "totals" }, INITIAL_TOTALS, { shape: "totals-1" });
function readTotals($) {
  return read($, totalsAtom);
}
function updateTotals($, change) {
  return update($, totalsAtom, change);
}
function resetTotals($) {
  return update($, totalsAtom, () => INITIAL_TOTALS);
}
var INITIAL_SESSION = {
  model: null,
  effort: null,
  compactions: 0,
  lastCompactAt: null,
  lastPromptAt: null,
  lastReplyAt: null,
  turnCount: 0,
  waitingPrompts: [],
  mainToolCalls: 0
};
var sessionAtom = atom({ plugin: "alfred-mods", key: "session" }, INITIAL_SESSION, { shape: "session-2" });
function readSession($) {
  return read($, sessionAtom);
}
function updateSession($, change) {
  return update($, sessionAtom, change);
}
function resetSession($) {
  return update($, sessionAtom, () => INITIAL_SESSION);
}
var INITIAL_PACE = {};
var paceAtom = atom({ plugin: "alfred-mods", key: "pace" }, INITIAL_PACE, { shape: "pace-2" });
function readPace($) {
  return read($, paceAtom);
}
function updatePace($, change) {
  return update($, paceAtom, change);
}
function resetPace($) {
  return update($, paceAtom, () => INITIAL_PACE);
}
var tickAtom = atom({ plugin: "alfred-mods", key: "tick" }, 0);
function readTick($) {
  return read($, tickAtom);
}
function updateTick($, change) {
  return update($, tickAtom, change);
}
var storedWindowsMemory = { stored: null };
var midTurnMemory = { at: -Infinity };
var turnSpendMemory = /* @__PURE__ */ new Map();
async function countAgentType($, type) {
  await updateSession($, (session) => ({ ...session, agentTypes: { ...session.agentTypes, [type]: (session.agentTypes?.[type] ?? 0) + 1 } }));
}
async function showPlace($, place) {
  await updateSession($, withPlace(place));
}
async function showPlaceCounts($, changes, sync) {
  await updateSession($, (session) => {
    if (session.place === void 0) return session;
    const sessionPlace = session.place;
    const isSame = JSON.stringify(sessionPlace.changes ?? null) === JSON.stringify(changes) && JSON.stringify(sessionPlace.sync ?? null) === JSON.stringify(sync);
    if (isSame) return session;
    return {
      ...session,
      place: {
        project: sessionPlace.project,
        ...sessionPlace.folder === void 0 ? {} : { folder: sessionPlace.folder },
        branch: sessionPlace.branch,
        ...changes === null ? {} : { changes },
        ...sync === null ? {} : { sync }
      }
    };
  });
}
async function addPathRules($, entries) {
  await updateSession($, (session) => {
    const known = session.pathRuleKeys ?? [];
    const added = entries.filter((entry, index) => !known.some((rule) => rule.key === entry.key) && entries.findIndex((other) => other.key === entry.key) === index);
    return added.length === 0 ? session : { ...session, pathRuleKeys: [...known, ...added] };
  });
}
async function noteCompaction($, at) {
  await updateSession($, (session) => ({ ...session, compactions: session.compactions + 1, lastCompactAt: at }));
}
async function setModel($, model) {
  await updateSession($, (session) => {
    if (session.model === model) return session;
    const { effortFrom: _dropped, ...kept } = session;
    return { ...kept, model, effort: null };
  });
}
async function releaseEffort($) {
  await updateSession($, (session) => session.effortFrom === "step" ? { ...session, effortFrom: "guess" } : session);
}
async function setEffortGuess($, model, effort, isCurrent = () => true) {
  const isKept = (session) => !isCurrent() || session.model !== model || session.effortFrom === "step" || session.effort === effort;
  if (isKept(await readSession($))) return;
  await updateSession($, (session) => isKept(session) ? session : { ...session, effort, effortFrom: "guess" });
}
async function addLoadedSkill($, name) {
  await updateSession($, (session) => ({ ...session, loadedSkills: { ...session.loadedSkills, [name]: (session.loadedSkills?.[name] ?? 0) + 1 } }));
}
async function settleRunningCall($, callId, counts) {
  await updateLive($, (live) => ({
    ...live,
    toolCalls: counts.isMain && live.turnId !== null && counts.isFirstSettle ? live.toolCalls + 1 : live.toolCalls,
    toolFailures: counts.isMain && live.turnId !== null ? live.toolFailures + counts.failuresDelta : live.toolFailures,
    runningCalls: live.runningCalls.filter((runningCall) => runningCall.id !== callId)
  }));
}
async function countMainCall($) {
  await updateSession($, (session) => ({ ...session, mainToolCalls: session.mainToolCalls + 1 }));
}
async function addRunningCall($, call) {
  await updateLive($, (live) => ({ ...live, runningCalls: [...live.runningCalls, call] }));
}
async function readCostEntries($, keep) {
  const entries = {};
  for (const key2 of await $.store.keys()) {
    if (keep(key2)) entries[key2] = await $.store.get(key2);
  }
  return entries;
}
async function writeCostEntries($, writes) {
  for (const [key2, value] of Object.entries(writes)) await $.store.set(key2, value);
}
async function baseCost($, sessionId, usd, now) {
  const last = `cost-last:${sessionId}`;
  await writeCostEntries($, baseWrites(await readCostEntries($, (key2) => key2 === last), sessionId, usd, now));
}
async function recordCost($, sessionId, usd, now) {
  const last = `cost-last:${sessionId}`;
  const day = `cost:${localDate(now)}:${sessionId}`;
  await writeCostEntries($, recordWrites(await readCostEntries($, (key2) => key2 === last || key2 === day), sessionId, usd, now));
}
async function readTodayUsd($, now) {
  const prefix = `cost:${localDate(now)}:`;
  return dayUsd(await readCostEntries($, (key2) => key2.startsWith(prefix)), now);
}
async function pruneCost($, now) {
  const entries = {};
  for (const key2 of await $.store.keys()) {
    if (key2.startsWith("cost:")) entries[key2] = null;
    else if (key2.startsWith("cost-last:")) entries[key2] = await $.store.get(key2);
  }
  for (const key2 of staleKeys(entries, now)) await $.store.delete(key2);
}
async function refreshUsage($, today) {
  const reading = await $.session.usage();
  await writeUsageReading($, reading, today);
  return reading;
}
var todayCostMemory = null;
async function writeUsageReading($, reading, today) {
  const at = await $.clock.now();
  if (typeof today === "number") todayCostMemory = reading.cost === void 0 ? null : { cost: reading.cost.usd, today, date: localDate(at) };
  const fresh = rateWindowsOf(reading.rateLimits);
  await updateUsage($, (usage) => ({
    contextTokens: reading.context.tokens ?? null,
    contextWindow: reading.context.window,
    contextPercent: reading.context.percent ?? null,
    startedAt: reading.startedAt,
    ...nextWindows(usage, fresh, reading.context.tokens !== void 0),
    costUsd: reading.cost?.usd ?? null,
    todayUsd: today === void 0 ? usage.todayUsd : today,
    readingAt: at
  }));
}
async function storeRateWindows($, windows, at) {
  const json2 = JSON.stringify(windows.map((rateWindow) => [rateWindow.kind, Math.round(rateWindow.percentUsed), rateWindow.resetsAt]));
  if (windows.length === 0 || json2 === storedWindowsMemory.stored) return;
  storedWindowsMemory.stored = json2;
  await $.store.set("usage:windows", { at, windows });
}
async function seedRateWindows($) {
  if ((await readUsage($)).rateWindows.length > 0) return;
  const stored = storedWindows(await $.store.get("usage:windows"), await $.clock.now());
  if (stored !== null) await updateUsage($, (storedUsage) => ({ ...storedUsage, rateWindows: stored.windows, rateWindowsAt: stored.at }));
}
async function refreshUsageMidTurn($) {
  midTurnMemory.at = await $.clock.now();
  const reading = await $.session.usage();
  const todayCost = todayCostMemory;
  const isToday = todayCost !== null && todayCost.date === localDate(midTurnMemory.at);
  const today = isToday && reading.cost !== void 0 ? todayCost.today + Math.max(0, reading.cost.usd - todayCost.cost) : void 0;
  await writeUsageReading($, reading, today);
}
async function setCostBaseline($, reading) {
  if (reading.cost !== void 0) await baseCost($, await $.session.id(), reading.cost.usd, await $.clock.now());
}
async function trackPace($, windows, now) {
  let due = [];
  await updatePace($, (pace) => {
    due = [];
    const out = { ...pace };
    for (const rateWindow of windows) {
      const resetsAt = rateWindow.resetsAt;
      const prev = pace[rateWindow.kind];
      const same = prev !== void 0 && prev.resetsAt === resetsAt;
      const points = same ? prev.points : [];
      const toasted = same ? prev.toastedMarks : [];
      const last = points[points.length - 1];
      const marks = WINDOW_LABEL[rateWindow.kind] !== void 0 && last !== void 0 ? WINDOW_TOAST_MARKS.filter((mark) => last.percent < mark && rateWindow.percentUsed >= mark && !toasted.includes(mark)) : [];
      if (marks.length > 0) {
        const reset = resetAtOf(rateWindow);
        due.push(`${WINDOW_LABEL[rateWindow.kind]} limit at ${Math.max(...marks)}%, resets ${reset === null ? "later" : whenText(reset)}`);
      }
      out[rateWindow.kind] = { resetsAt, points: [...points, { at: now, percent: rateWindow.percentUsed }].slice(-PACE_POINTS_KEPT), toastedMarks: [...toasted, ...marks] };
    }
    return out;
  });
  return due;
}
async function endMainTurn($, turnId, durationMs, endReason, used) {
  const reading = await $.session.usage();
  const now = await $.clock.now();
  const before = await readSession($);
  const counts = await readLive($);
  const start = turnSpendMemory.get(turnId);
  turnSpendMemory.delete(turnId);
  const spend = start === void 0 || reading.cost === void 0 ? null : reading.cost.usd - start;
  await updateTurns($, (list) => {
    const turn = {
      turnNumber: before.turnCount + 1,
      turnId,
      promptAt: counts.promptAt,
      replyAt: now,
      durationMs,
      ...used,
      toolCalls: counts.toolCalls,
      toolFailures: counts.toolFailures,
      contextPercent: reading.context.percent ?? null,
      endReason,
      spendUsd: spend !== null && spend >= MIN_TURN_SPEND_USD ? spend : null
    };
    return [...list, turn].slice(-TURNS_KEPT);
  });
  await updateSession($, (session) => ({ ...session, lastReplyAt: now, turnCount: session.turnCount + 1 }));
  await resetLive($);
  if (reading.cost !== void 0) await recordCost($, await $.session.id(), reading.cost.usd, now);
  await refreshUsage($, reading.cost !== void 0 ? await readTodayUsd($, now) : void 0);
}
async function takeWaitingPrompt($, text) {
  const key2 = fingerprint(text);
  const waiting = (await readSession($)).waitingPrompts;
  const promptAt = waiting.find((prompt) => prompt.fingerprint === key2)?.at ?? null;
  if (promptAt !== null) {
    await updateSession($, (session) => {
      const i = session.waitingPrompts.findIndex((prompt) => prompt.fingerprint === key2);
      return { ...session, lastPromptAt: promptAt, waitingPrompts: i < 0 ? session.waitingPrompts : session.waitingPrompts.slice(i + 1) };
    });
  }
  return promptAt;
}
async function startMainTurn($, turnId, startedAt, promptAt) {
  await updateLive($, () => ({ turnId, startedAt, toolCalls: 0, toolFailures: 0, runningCalls: [], promptAt }));
  turnSpendMemory.clear();
  try {
    const cost = (await $.session.usage()).cost;
    if (cost !== void 0) turnSpendMemory.set(turnId, cost.usd);
  } catch {
  }
}
async function setStepModel($, model, effort) {
  await updateSession($, (session) => ({ ...session, model, effort, effortFrom: "step" }));
}
async function addStepTotals($, output, ms) {
  await updateTotals($, (totals) => ({ ...totals, stepOutput: totals.stepOutput + output, stepMs: totals.stepMs + ms }));
}
async function addTurnTotals($, turnUsage) {
  await updateTotals($, (totals) => ({
    ...totals,
    input: totals.input + turnUsage.input_tokens + turnUsage.cache_read_input_tokens + turnUsage.cache_creation_input_tokens,
    output: totals.output + turnUsage.output_tokens,
    cacheRead: totals.cacheRead + turnUsage.cache_read_input_tokens,
    cacheWrite: totals.cacheWrite + turnUsage.cache_creation_input_tokens
  }));
}
async function addWaitingPrompt($, at, key2) {
  await updateSession($, (current) => ({ ...current, waitingPrompts: [...current.waitingPrompts, { at, fingerprint: key2 }].slice(-WAITING_PROMPTS_KEPT) }));
}
async function settleWaitingPrompt($, at, key2, settled) {
  await updateSession($, (session) => ({
    ...session,
    waitingPrompts: settled === null ? session.waitingPrompts.filter((prompt) => prompt.at !== at || prompt.fingerprint !== key2) : session.waitingPrompts.map((prompt) => prompt.at === at && prompt.fingerprint === key2 ? { at, fingerprint: settled } : prompt)
  }));
}
async function recordMeasure($, e, at) {
  const fresh = rateWindowsOf(e.rateLimits);
  await updateUsage($, (usage) => {
    const { rateWindowsAt: _stored, ...rest } = usage;
    return {
      ...rest,
      contextTokens: e.context.tokens ?? null,
      contextWindow: e.context.window,
      contextPercent: e.context.percent ?? null,
      ...nextWindows(usage, fresh, e.context.tokens !== void 0),
      costUsd: e.cost?.usd ?? usage.costUsd,
      readingAt: at
    };
  });
  await storeRateWindows($, fresh, at);
  for (const text of await trackPace($, fresh, at)) toast($, text);
}
async function readModelAndVersion($) {
  try {
    const model = await $.session.model();
    await updateSession($, (current) => current.model === null ? { ...current, model } : current);
  } catch {
  }
  try {
    const engine = await $.session.version();
    await updateSession($, (session) => ({ ...session, version: engine.version }));
  } catch {
  }
}
async function dropPassedWindows($, now) {
  const storedUsage = await readUsage($);
  if (dropPassed(storedUsage, now) !== null) await updateUsage($, (usage) => dropPassed(usage, now) ?? usage);
}
function isTodayStale(now) {
  return todayCostMemory !== null && todayCostMemory.date !== localDate(now);
}
function isMidTurnReadDue(now) {
  return now - midTurnMemory.at >= MID_TURN_READ_MS;
}
function forgetMidTurnRead() {
  midTurnMemory.at = -Infinity;
}
async function bumpTick($) {
  await updateTick($, (tick) => tick + 1);
}
async function resetTick($) {
  await updateTick($, () => 0);
}
function forgetStoredWindows() {
  storedWindowsMemory.stored = null;
}
function forgetTurnSpend() {
  turnSpendMemory.clear();
}
async function markResumed($) {
  await updateSession($, (session) => ({ ...session, isResumed: true }));
}

// hooks/tools/outcome.ts
function classifyCall(facts) {
  const text = (facts.result?.text ?? "").replace(/<\/?tool_use_error>/g, "");
  const plain2 = (outcome, reason, isNew) => ({ outcome, reason, isNew, by: null });
  if (facts.result?.deny) return plain2("blocked", `blocked: ${facts.result.deny}`, false);
  if (facts.checked === "deny") return facts.checkReason === null ? plain2("blocked", "blocked by a rule", false) : hookBlock(facts.checkReason, hookReason(facts.checkReason));
  if (facts.classifierReason) return plain2("blocked", `auto mode: ${facts.classifierReason}`, false);
  if (facts.hookDeny !== null) return hookBlock(facts.hookDeny, facts.hookDeny.trim() === "" ? "blocked by a hook" : `hook: ${oneLine(facts.hookDeny, 80)}`);
  if (!facts.result?.isError) return plain2("ok", "", false);
  if (facts.failedInTool && facts.interrupted) return plain2("error", "interrupted", false);
  if (facts.failedInTool) return plain2("error", oneLine(text, 80) || "failed", true);
  if (facts.checked === "ask" && facts.asked) return plain2("denied", "denied by you", true);
  if (facts.aborted) return plain2("error", "interrupted", false);
  if (facts.checked === "ask" && !facts.autoMode) return plain2("refused", oneLine(text, 80) || "refused", false);
  return plain2("error", oneLine(text, 80) || "failed", true);
}
function hookBlock(text, unnamed) {
  const by = blockerOf(text);
  if (by === null) return { outcome: "blocked", reason: unnamed, isNew: false, by: null };
  const message = oneLine(/hook error: \[[^\n]*?\]:(?:\s|$)\s*([\s\S]*)$/.exec(text)?.[1] ?? "", 200).replace(/^Blocked:\s*/i, "");
  return { outcome: "blocked", reason: oneLine(message === "" ? `blocked by ${by}` : `blocked by ${by}: ${message}`, 80), isNew: false, by };
}
function hookReason(reason) {
  return oneLine(reason.replace(/^([^[\n]*hook error: )\[[^\n]*?\]:(?:\s+|$)/, "$1"), 80);
}
var SCRIPT = /\.(?:js|mjs|cjs|ts|sh|py|ps1|rb)$/;
function blockerOf(text) {
  const command = /hook error: \[([^\n]*?)\]:(?:\s|$)/.exec(text)?.[1];
  if (command === void 0) return null;
  const scripts = command.split(/\s+/).map((token) => token.replace(/["']/g, "")).filter((token) => SCRIPT.test(token));
  const name = scripts[scripts.length - 1]?.split(/[\\/]/).pop() ?? "";
  return name !== "" && [...name].length <= 40 && !/\p{C}/u.test(name) ? name : null;
}
function toolKey(tool, input) {
  if (tool === "Skill") return `${SKILL_KEY_PREFIX}${String(input.skill ?? "")}`;
  const mcp = /^mcp__(.+?)__(.+)$/.exec(tool);
  return mcp ? `${(mcp[1] ?? "").replace(/^(claude_ai|plugin)_/, "")}:${mcp[2] ?? ""}` : tool;
}
function relative(path, cwd) {
  return cwd !== "" && path.startsWith(cwd) && (path[cwd.length] === "/" || path[cwd.length] === "\\") ? path.slice(cwd.length + 1) : path;
}
function targetOf(tool, input, cwd) {
  const str3 = (value) => typeof value === "string" ? value : "";
  let target = "";
  if (tool === "Bash") target = str3(input.description) || str3(input.command);
  else if (["Read", "Edit", "Write", "NotebookEdit"].includes(tool)) target = relative(str3(input.file_path) || str3(input.notebook_path), cwd);
  else if (tool === "Grep" || tool === "Glob") target = str3(input.pattern);
  else if (tool === "Skill") target = str3(input.skill);
  else if (tool === "Agent") target = str3(input.description);
  return oneLine(target, 60);
}
function foldFailure(list, next, limit = 10) {
  const prev = list[list.length - 1];
  if (prev && prev.tool === next.tool && prev.target === next.target && prev.outcome === next.outcome && prev.reason === next.reason) {
    return [...list.slice(0, -1), { ...prev, at: next.at, detail: next.detail, count: prev.count + 1, isNew: prev.isNew || next.isNew }];
  }
  const failureNumber = next.failureNumber ?? Math.max(0, ...list.map(failureNumberOf)) + 1;
  return [...list, { ...next, failureNumber }].slice(-limit);
}
function failureNumberOf(failure, i) {
  return failure.failureNumber ?? i + 1;
}
function tallyOutcome(stat, outcome, by) {
  const toolStat = stat ?? { calls: 0, ok: 0, failed: 0, stopped: 0 };
  return {
    calls: toolStat.calls + by,
    ok: toolStat.ok + (outcome === "ok" ? by : 0),
    failed: toolStat.failed + (outcome === "error" ? by : 0),
    stopped: toolStat.stopped + (outcome === "ok" || outcome === "error" ? 0 : by)
  };
}

// hooks/view/effects.ts
import { atom as atom2, read as read2, update as update2 } from "claude-code";
var INITIAL_VIEW = { tab: "now", expandedIds: [], pinnedPlan: null };
var viewAtom = atom2({ plugin: "alfred-mods", key: "view" }, INITIAL_VIEW, { shape: "view-4" });
function readView($) {
  return read2($, viewAtom);
}
function updateView($, change) {
  return update2($, viewAtom, change);
}
function resetView($) {
  return update2($, viewAtom, () => INITIAL_VIEW);
}
async function isInspectDrawn($) {
  return (await $.ui.panes()).some((pane) => pane.id === "inspect" && pane.isShown && pane.isPlaced);
}

// hooks/agents/effects.ts
import { atom as atom3, read as read3, update as update3 } from "claude-code";
var INITIAL_AGENTS = [];
var agentsAtom = atom3({ plugin: "alfred-mods", key: "agents" }, INITIAL_AGENTS, { shape: "agents-2" });
function readAgents($) {
  return read3($, agentsAtom);
}
function updateAgents($, change) {
  return update3($, agentsAtom, change);
}
function resetAgents($) {
  return update3($, agentsAtom, () => INITIAL_AGENTS);
}
var INITIAL_LOOPS = [];
var loopsAtom = atom3({ plugin: "alfred-mods", key: "loops" }, INITIAL_LOOPS, { shape: "loops-2" });
function readLoops($) {
  return read3($, loopsAtom);
}
function updateLoops($, change) {
  return update3($, loopsAtom, change);
}
function resetLoops($) {
  return update3($, loopsAtom, () => INITIAL_LOOPS);
}
async function isTrackedLoop($, agentId) {
  return agentId === void 0 || (await readAgents($)).some((row2) => row2.id === agentId);
}
async function updateAgentRow($, id, fn) {
  if (!(await readAgents($)).some((agentRow) => agentRow.id === id)) return;
  await updateAgents($, (rows) => rows.map((row2) => row2.id === id ? fn(row2) : row2));
}
async function trackAgentStep($, e, step) {
  const stepUsage = step.usage;
  const id = e.agentId ?? "";
  if (!(await readAgents($)).some((agentRow) => agentRow.id === id)) {
    const now = await $.clock.now();
    await updateLoops($, (list) => addLoopStep(list, id, stepUsage?.output_tokens ?? 0, now));
    return;
  }
  await updateAgentRow($, id, (row2) => ({
    ...row2,
    model: e.model,
    effort: e.effort === void 0 ? row2.effort : String(e.effort),
    contextTokens: stepUsage === null ? row2.contextTokens : contextTokensOf(stepUsage),
    lastStop: step.stopReason ?? null
  }));
}
async function recordSpawn($, e, spawned) {
  const id = e.resume?.agentId ?? spawned.agentId;
  if (id === void 0) return null;
  const now = await $.clock.now();
  const row2 = newRow({
    id,
    parentId: e.parentAgentId ?? null,
    type: e.subagentType,
    description: e.description,
    prompt: e.prompt,
    isTeammate: e.isTeammate === true,
    model: spawned.model
  }, now);
  const isKnown = e.resume !== void 0 && (await readAgents($)).some((agentRow) => agentRow.id === id);
  if (!isKnown) await countAgentType($, row2.type);
  await updateAgents($, (rows) => upsertSpawn(rows, row2, e.resume !== void 0));
  return row2;
}
async function claimLoop($, id) {
  if ((await readLoops($)).some((loop) => loop.id === id)) await updateLoops($, (list) => list.filter((loop) => loop.id !== id));
}
async function finishLoop($, id) {
  await updateLoops($, (list) => list.map((loop) => loop.id === id ? { ...loop, isDone: true } : loop));
}
async function refreshLiveAgents($, rows, now) {
  const listed = await $.agent.list();
  if (JSON.stringify(refreshAgents(rows, listed, now)) !== JSON.stringify(rows)) {
    await updateAgents($, (current) => refreshAgents(current, listed, now));
  }
}

// hooks/core/collections.ts
function keepNewest(items, limit = 500) {
  for (const k of items.keys()) {
    if (items.size <= limit) return;
    items.delete(k);
  }
}

// hooks/core/guards.ts
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

// hooks/handoff/handoff.ts
var MODES = ["ask", "auto", "off"];
function isThreshold(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 10 && value <= 95;
}
function stepsOf(threshold) {
  const steps = [];
  for (let step = threshold; step <= 95; step += 5) steps.push(step);
  return steps;
}
function percentOf(tokens, point) {
  return point > 0 ? Math.floor(tokens * 100 / point) : 0;
}
function windowThreshold(threshold, point, window) {
  return window > 0 ? Math.round(threshold * point / window) : threshold;
}
function nextStep(handled, percent, steps) {
  const reached = steps.filter((step) => step <= percent && (handled === null || step > handled));
  return reached.length === 0 ? null : Math.max(...reached);
}
function stepUnder(percent, steps) {
  return nextStep(null, percent, steps);
}
function parseStatus(text, session) {
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    return { state: "ignored", reason: "not JSON" };
  }
  if (!isRecord2(value)) return { state: "ignored", reason: "not JSON" };
  if (value.schema === void 0) return { state: "ignored", reason: "no schema" };
  if (value.schema !== 1) return { state: "ignored", reason: `schema ${typeof value.schema === "number" ? value.schema : "not 1"}` };
  if (value.session !== session) return { state: "ignored", reason: "another session" };
  return value.fullContext === "fresh-session" || value.fullContext === "compact" ? { state: "stood-down", reason: null } : { state: "runs", reason: null };
}
var HANDOFF_PATH = ".claude/session-inspector/HANDOFF.md";
var handoffUsage = (userFile) => `Usage: /auto-handoff [ask|auto|off|at <percent>|now|compact|later]. The mode is the "handoff" field of "alfred-mods" in a settings file ("ask", "auto" or "off"), the first ask "handoffAt" (10 to 95); ask, auto, off and at <percent> set them in ${userFile}. now saves a handoff, compact saves one then compacts, later puts the ask off until the next step.`;
var STATUS_DIR = ".alfred/state/sessions/status";
var OLD_STATUS_DIR = ".claude/session-inspector/status";
function statusPath(id) {
  return /^[\w-]+$/.test(id) ? `${OLD_STATUS_DIR}/${id}.json` : null;
}
function statusPaths(id, roots) {
  const relative2 = statusPath(id);
  if (relative2 === null) return [];
  const { root, startRoot } = roots;
  const paths = [];
  if (root !== null) paths.push(joinPath(root, `${STATUS_DIR}/${id}.json`));
  if (startRoot !== null && startRoot !== root) paths.push(joinPath(startRoot, `${STATUS_DIR}/${id}.json`));
  if (root !== null) paths.push(joinPath(root, relative2));
  paths.push(relative2);
  return paths;
}
var MARKER = "<!-- session-inspector handoff v1 -->";
var FOREIGN = "HANDOFF.md exists and is not the mod's";
var RESUME_PROMPT = "Read .claude/session-inspector/HANDOFF.md, check that the branch it names is checked out, and continue from its Next section.";
var TOASTS = {
  ask: (step) => `Context past ${step}%: press 4 or run /auto-handoff now to save a handoff`,
  autoFirst: (percent) => `Handoff saved at ${percent}% to ${HANDOFF_PATH} - /clear fills a resume prompt`,
  saved: () => `Handoff saved to ${HANDOFF_PATH} - /clear fills a resume prompt`,
  // While the stack stands F8 down, a save arms no resume prompt
  savedOnly: () => `Handoff saved to ${HANDOFF_PATH}`,
  compacting: () => `Handoff saved to ${HANDOFF_PATH} - compacting`,
  filled: (at) => `Resume prompt filled from the handoff saved ${clockText(at)} - press Enter to send`,
  fallback: (at) => `Handoff saved ${clockText(at)}: ask Claude to read ${HANDOFF_PATH}`,
  failed: (reason) => `Handoff not saved: ${reason}`
};
var MAX_PATHS = 50;
var INDENT = "    ";
function gitPart(result) {
  const unavailable = (reason) => [`Git: not available (${reason})`];
  if (result instanceof Error) {
    if (/timed? ?out/i.test(result.message)) return unavailable("timed out");
    if (/ENOENT|not found|cannot start|spawn/i.test(result.message)) return unavailable("git not found");
    return unavailable(result.message.split("\n")[0] ?? "failed");
  }
  if (result.exitCode !== 0) return unavailable(/not a git repository/i.test(result.stderr) ? "not a repository" : `exit ${result.exitCode}`);
  const lines = result.stdout.split("\n").map((line) => line.trimEnd()).filter((line) => line !== "");
  const [branch, ...paths] = lines;
  const shown = paths.slice(0, MAX_PATHS).map((path) => INDENT + path);
  const more = paths.length > MAX_PATHS ? [`${INDENT}+${paths.length - MAX_PATHS} more`] : [];
  return [...branch === void 0 ? [] : [INDENT + branch], ...shown, ...more];
}
function branchOf(git) {
  const line = git[0]?.trimStart() ?? "";
  if (!line.startsWith("## ")) return null;
  return line.slice(3).replace(/^No commits yet on /, "").split("...")[0]?.split(" ")[0] || null;
}
var pad = (value) => String(value).padStart(2, "0");
var plural = (count2, word) => `${count2} ${word}${count2 === 1 ? "" : "s"}`;
function nextLine(plan) {
  if (plan === null) return "No plan file this session; see Git below.";
  if (plan === "tasks") return "Task list in use; its items are not written to this file.";
  const running = plan.steps.find((step) => step.status === "in_progress");
  if (running !== void 0) {
    const of = running.forecastMs === null ? "" : ` of \u2248${minutesText(running.forecastMs)}`;
    return `${running.id} ${running.title} - in progress, ${minutesText(running.actualMs)}${of}.`;
  }
  const next = plan.steps.find((step) => step.status === "pending");
  return next === void 0 ? "Plan finished." : `${next.id} ${next.title} - next.`;
}
function stepLine(step) {
  const isDone = step.status === "done" || step.status === "skipped";
  const state = step.status === "done" ? `done in ${minutesText(step.actualMs)}` : step.status === "in_progress" ? "in progress" : step.status;
  const notes = step.notes > 0 ? ` - \u270E ${plural(step.notes, "note")}` : "";
  return `- [${isDone ? "x" : " "}] ${step.id} ${step.title} - ${state}${notes}`;
}
function handoffText(save) {
  const date = new Date(save.at);
  const branch = branchOf(save.git);
  const about = [
    save.percent === null ? `Saved before a context reading (asks at ${save.threshold}%) by alfred-mods` : `Saved at ${save.percent}% context (asks at ${save.threshold}%) by alfred-mods`,
    `session ${save.session.slice(0, 8)}`,
    ...save.model === null ? [] : [modelText(save.model, true)],
    ...branch === null ? [] : [`branch ${branch}`]
  ];
  const out = [
    MARKER,
    `# Handoff - ${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${clockText(save.at)}`,
    "",
    `${about.join(" \xB7 ")}.`,
    `To continue in a new session, ask Claude to read ${HANDOFF_PATH} and resume from Next.`,
    "",
    "## Next",
    "",
    nextLine(save.plan)
  ];
  if (save.plan !== null && save.plan !== "tasks") {
    out.push("", `## Plan - ${save.plan.title}, ${save.plan.finished}/${save.plan.total}`, "", `From ${save.plan.file}.`, "", ...save.plan.steps.map(stepLine));
    if (save.scores !== null) {
      const totals = save.scores.totals.map((total) => `R${total.round} ${total.total}`).join(" \u2192 ");
      const open = save.scores.open.map((finding) => `${finding.id === null ? "" : `${finding.id} `}${finding.text}${finding.severity === null ? "" : ` (${finding.severity})`}`);
      out.push("", `Scores (${save.scores.name}): ${totals}${open.length > 0 ? ` \xB7 open: ${open.join("; ")}` : ""}`);
    }
  }
  out.push("", "## Git", "", ...save.git);
  const counts = save.counts;
  const session = [
    `Turn ${counts.turn}`,
    ...counts.durationMs === null ? [] : [durationText(counts.durationMs)],
    `${plural(counts.calls, "tool call")}${counts.failed > 0 ? `, ${counts.failed} failed` : ""}`,
    ...counts.agents > 0 ? [plural(counts.agents, "agent")] : [],
    ...counts.costUsd === null ? [] : [`${usdText(counts.costUsd)}${counts.isEstimate ? " est." : ""}`]
  ];
  out.push("", "## Session", "", session.join(" \xB7 "), "");
  return out.join("\n");
}
var button = (key2, hotkey, label) => ({ button: { key: key2, label, hotkey, tone: "handoff", plain: true } });
var SEP = { text: " \xB7 " };
function handoffLines(view, _columns) {
  if (view.mode === "off") return [];
  const of = view.compactPoint !== null && view.window !== null && view.compactPoint !== view.window ? ` of ${tokensText(view.compactPoint)}` : "";
  const plain2 = view.percent === null ? "ctx \u2013" : `ctx ${view.percent}%${of}`;
  const gauge = (percent) => [{ text: "ctx " }, ...barSegs(percent), percentSeg(percent), { text: of }];
  const steps = stepsOf(view.threshold);
  const after = (step) => steps.find((known) => step === null || known > step) ?? null;
  let row2;
  if (view.stackStatus.state === "stood-down") {
    const ctx = view.runway === null ? plain2 : `ctx ${view.runway.percent}% of ${tokensText(view.runway.resumeAt)}`;
    row2 = [{ text: `${ctx} \xB7 handoff by Alfred Code` }];
  } else if (view.mode === "auto") {
    const next = after(view.handledStep);
    const saved = view.lastSave?.isOk === true ? ` \xB7 saved${view.handledStep === null ? "" : ` at ${view.handledStep}%`} (${clockText(view.lastSave.at)})${next === null ? "" : ` \xB7 next save at ${next}%`}` : ` \xB7 saves at ${view.threshold}%`;
    row2 = [{ text: plain2 + saved }];
  } else if (view.percent === null) row2 = [{ text: `ctx \u2013 \xB7 asks at ${view.threshold}%` }];
  else if (!view.isAskUp) {
    const next = after(view.handledStep);
    row2 = [...gauge(view.percent), { text: next === null ? " \xB7 " : ` \xB7 asks at ${next}% \xB7 ` }, button("handoff-save", "h", "save now")];
  } else {
    const next = after(view.handledStep);
    row2 = [
      { text: "\u26A0 ", tone: "warn" },
      ...gauge(view.percent),
      { text: ` \xB7 past ${view.handledStep ?? view.threshold}% \xB7 ` },
      button("handoff-save", "h", "save handoff"),
      ...view.isWorking ? [] : [SEP, button("handoff-compact", "c", "compact")],
      SEP,
      button("handoff-dismiss", "r", next === null ? "dismiss" : `remind at ${next}%`)
    ];
  }
  const out = [[{ text: "HANDOFF", bold: true, tone: "handoff" }], row2];
  const last = view.lastSave;
  if (last !== null && !last.isOk) out.push([{ text: `\u2717 save failed ${clockText(last.at)}: ${last.reason ?? "unknown"}`, tone: "fail" }]);
  else if (last !== null) out.push([{ text: `last save ${clockText(last.at)} \xB7 ${HANDOFF_PATH}`, tone: "dim" }]);
  return out;
}
var RESUME_WINDOW_MS = 2 * 60 * 6e4;
function handoffPercent(handoff, usage) {
  const point = handoff.compactPoint ?? usage.contextWindow;
  return usage.contextTokens === null || point === null ? null : percentOf(usage.contextTokens, point);
}
function handoffViewOf(handoff, usage, isWorking, runway) {
  return { ...handoff, percent: handoffPercent(handoff, usage), window: usage.contextWindow, isWorking, runway };
}
function forecastTargetOf(handoff, usage, runway) {
  if (runway !== null && runway.at !== null) return { at: runway.at, label: tokensText(runway.resumeAt) };
  return { at: handoff.compactPoint !== null && usage.contextWindow !== null ? windowThreshold(handoff.threshold, handoff.compactPoint, usage.contextWindow) : handoff.threshold, label: `${handoff.threshold}%` };
}

// hooks/plan/constants.ts
var PLANS_FOLDERS = [".alfred-mods", "default", ".alfred"];
var PLANS_ROOTS = {
  default: ".claude/session-inspector",
  ".alfred": ".alfred/alfred-mods",
  ".alfred-mods": ".alfred-mods"
};
var UNSET_PLANS_FOLDER = ".alfred-mods";
var FILE_PLANS_FOLDER = ".alfred-mods";
var NO_PLAN_FILES_READ = 'plansFolder "default" reads no plan file.';
var PLANS_SUBFOLDER = "plans";
var SCORES_SUBFOLDER = "scores";
var ALFRED_PLANS_DIR = ".alfred/docs/work/plans";
var ALFRED_STATUS_FILE = "status.json";
var ALFRED_SCORING_FILE = "scoring.json";
var ALFRED_PLANS_READ = 20;
var MAX_PLAN_BYTES = 4 * 1024 * 1024;
var SEVERITIES = ["BLOCKER", "MATERIAL", "MINOR"];
var MINUTE_MS = 6e4;

// hooks/settings/constants.ts
var USER_FILE = "~/.claude/settings.json";
var USER_FILE_IN_CONFIG_DIR = "$CLAUDE_CONFIG_DIR/settings.json";

// hooks/settings/settings.ts
var FIELDS = ["band", "bandPlace", "bandRows", "quiet", "rec", "handoff", "handoffAt", "plansFolder"];
var SOURCES = ["policy", "flag", "local", "project", "user"];
var DEFAULTS = { band: "full", bandPlace: "above", bandRows: true, quiet: true, rec: "off", handoff: "ask", handoffAt: 80, plansFolder: UNSET_PLANS_FOLDER };
var BAND_MODES = ["full", "calm", "off"];
var isBool = (value) => typeof value === "boolean";
var RULES = {
  band: { isValid: (value) => BAND_MODES.some((mode) => mode === value), takes: '"full", "calm" or "off"' },
  bandPlace: { isValid: (value) => value === "above" || value === "under", takes: '"above" or "under"' },
  bandRows: { isValid: isBool, takes: "true or false" },
  quiet: { isValid: isBool, takes: "true or false" },
  rec: { isValid: (value) => LEVELS.some((level2) => level2 === value), takes: '"off", "on" or "strict"' },
  handoff: { isValid: (value) => MODES.some((mode) => mode === value), takes: '"ask", "auto" or "off"' },
  handoffAt: { isValid: isThreshold, takes: "a whole number from 10 to 95" },
  plansFolder: { isValid: (value) => PLANS_FOLDERS.some((folder) => folder === value), takes: '"default", ".alfred" or ".alfred-mods"' }
};
var NAMES2 = {
  user: USER_FILE,
  project: ".claude/settings.json",
  local: ".claude/settings.local.json",
  flag: "--settings",
  policy: "managed settings",
  legacy: "an earlier command",
  default: "the default"
};
function sourceFileName(from, isConfigDirSet2 = false) {
  return from === "user" && isConfigDirSet2 ? USER_FILE_IN_CONFIG_DIR : NAMES2[from];
}
function resolveSettings(layers, legacy) {
  const values = { ...DEFAULTS };
  const from = {};
  const skipped = [];
  const userFields = [];
  for (const field of FIELDS) {
    const rule = RULES[field];
    from[field] = "default";
    let isSet = false;
    for (const source of SOURCES) {
      const layer = layers[source];
      if (!isRecord2(layer) || !Object.prototype.hasOwnProperty.call(layer, field)) continue;
      const value = layer[field];
      if (!rule.isValid(value)) {
        if (!isSet) skipped.push({ field, source });
        continue;
      }
      if (source === "user") userFields.push(field);
      if (isSet) continue;
      values[field] = value;
      from[field] = source;
      isSet = true;
    }
    if (!isSet && legacy[field] !== void 0 && rule.isValid(legacy[field])) {
      values[field] = legacy[field];
      from[field] = "legacy";
    }
  }
  return { values, from, skipped, userFields };
}
function skippedToast(skip, resolved, isConfigDirSet2 = false) {
  const using = JSON.stringify(resolved.values[skip.field]);
  return `"${skip.field}" in ${sourceFileName(skip.source, isConfigDirSet2)} takes ${RULES[skip.field].takes} - using ${using} from ${sourceFileName(resolved.from[skip.field], isConfigDirSet2)}`;
}
function legacyOf(raw) {
  const out = {};
  if (raw.band === "calm" || raw.band === "full") out.band = raw.band;
  if (raw.place === "under") out.bandPlace = "under";
  if (raw.tools === "open" || raw.tools === "closed") out.bandRows = raw.tools === "open";
  if (isBool(raw.quiet)) out.quiet = raw.quiet;
  const level2 = LEVELS.find((known) => known === raw.rec);
  if (level2 !== void 0) out.rec = level2;
  if (isRecord2(raw.handoff)) {
    const mode = MODES.find((known) => known === raw.handoff.mode);
    if (mode !== void 0) out.handoff = mode;
    if (isThreshold(raw.handoff.threshold)) out.handoffAt = raw.handoff.threshold;
  }
  return out;
}
var ORDER2 = ["policy", "flag", "local", "project", "user", "legacy", "default"];
function holdRec(inForce, next) {
  if (inForce === null || LEVELS.indexOf(next.level) >= LEVELS.indexOf(inForce.level) || ORDER2.indexOf(next.from) <= ORDER2.indexOf(inForce.from)) {
    return { ...next, isHeld: false };
  }
  return { ...inForce, isHeld: true };
}
function holdToast(level2, from, isConfigDirSet2 = false) {
  return `REC stays ${level2}: ${sourceFileName(from, isConfigDirSet2)} no longer gives "rec" - fix the file, or set "rec": "off" in it`;
}
function movedToast(kept, isConfigDirSet2 = false) {
  const fields = FIELDS.filter((name) => kept[name] !== void 0).map((field) => `"${field}": ${JSON.stringify(kept[field])}`).join(", ");
  return `Add "alfred-mods": { ${fields} } to ${sourceFileName("user", isConfigDirSet2)} - the choices your earlier commands made`;
}
function writeField(text, field, value) {
  const isBlank = text === null || text.trim() === "";
  let parsed = {};
  if (!isBlank) {
    try {
      parsed = JSON.parse(text);
    } catch {
      return { why: "parse" };
    }
  }
  if (!isRecord2(parsed)) return { why: "parse" };
  const block = parsed["alfred-mods"];
  if (block !== void 0 && !isRecord2(block)) return { why: "key" };
  const indent = isBlank ? "  " : /\n([ \t]+)\S/.exec(text)?.[1] ?? "  ";
  const out = JSON.stringify({ ...parsed, "alfred-mods": { ...block, [field]: value } }, null, indent);
  const isCrlf = !isBlank && text.includes("\r\n");
  const last = isBlank || /\n$/.test(text) ? "\n" : "";
  return { text: (out + last).replace(/\n/g, isCrlf ? "\r\n" : "\n") };
}
var LEGACY_KEYS = {
  band: "settings:band",
  bandPlace: "settings:band-place",
  bandRows: "settings:band-tools",
  quiet: "settings:quiet",
  rec: "settings:rec"
};
var sourceLabel = (from, command, isConfigDirSet2 = false) => from === "legacy" ? `an earlier ${command}` : sourceFileName(from, isConfigDirSet2);

// hooks/account/effects.ts
import { atom as atom4, read as read4, update as update4 } from "claude-code";

// hooks/account/constants.ts
var CONFIG_FILE_NAME = ".claude.json";
var READ_EVERY_MS = 3e5;
var WINDOWS_PLATFORM = "windows";
var PERSONAL = "Personal";
var PERSONAL_ORG_TYPES = ["claude_free", "claude_pro", "claude_max"];
var TEAM_TYPES = { claude_team: "Team", claude_enterprise: "Enterprise" };
var ORG_STRICT = "\u2039org\u203A";

// hooks/account/account.ts
function configPathOf(location) {
  const folder = location.configDir === "" ? location.home : location.configDir;
  return folder === "" ? null : `${withoutTrailingSeparators(folder)}/${CONFIG_FILE_NAME}`;
}
function homeFolderOf(platform, profile, posixHome) {
  const isPosix = platform !== void 0 && platform !== WINDOWS_PLATFORM;
  const [first, second] = isPosix ? [posixHome, profile] : [profile, posixHome];
  return first === "" ? second : first;
}
function oauthAccountOf(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  return isRecord2(parsed) && isRecord2(parsed.oauthAccount) ? parsed.oauthAccount : null;
}
function orgOf(text) {
  const account = oauthAccountOf(text);
  if (account === null) return null;
  const { organizationType, organizationName } = account;
  if (typeof organizationType === "string" && PERSONAL_ORG_TYPES.includes(organizationType)) return PERSONAL;
  if (typeof organizationName !== "string") return null;
  const clean = printable(organizationName).replace(/[\t\n]+/g, " ").trim();
  return clean === "" ? null : clean;
}
function kindOf(text) {
  const type = oauthAccountOf(text)?.organizationType;
  if (typeof type !== "string") return null;
  if (PERSONAL_ORG_TYPES.includes(type)) return PERSONAL;
  return Object.hasOwn(TEAM_TYPES, type) ? TEAM_TYPES[type] ?? null : null;
}

// hooks/account/effects.ts
var INITIAL_ACCOUNT = { org: null, kind: null };
var accountAtom = atom4({ plugin: "alfred-mods", key: "account" }, INITIAL_ACCOUNT, { shape: "account-2" });
var accountMemory = { lastReadAt: null, cached: null };
function readAccount($) {
  return read4($, accountAtom);
}
async function readConfigLocation($) {
  const configDir = await $.env.get("CLAUDE_CONFIG_DIR").catch(() => void 0) ?? "";
  const profile = await $.env.get("USERPROFILE").catch(() => void 0) ?? "";
  const posixHome = await $.env.get("HOME").catch(() => void 0) ?? "";
  return { configDir, home: homeFolderOf(await platformOf($), profile, posixHome) };
}
async function platformOf($) {
  try {
    return (await $.session.info()).platform;
  } catch {
    return void 0;
  }
}
async function readAndKeep($, path, mtimeMs) {
  const text = await $.fs.read(path).catch(() => null);
  accountMemory.cached = text === null || mtimeMs === null ? null : { path, mtimeMs, text };
  return text;
}
async function configText($) {
  const path = configPathOf(await readConfigLocation($));
  if (path === null) return null;
  const stat = await $.fs.stat(path).catch(() => null);
  return readAndKeep($, path, stat?.mtimeMs ?? null);
}
async function readConfigTextCached($) {
  const path = configPathOf(await readConfigLocation($));
  if (path === null) return null;
  const stat = await $.fs.stat(path).catch(() => null);
  if (stat === null) return null;
  const cached2 = accountMemory.cached;
  if (cached2 !== null && cached2.path === path && cached2.mtimeMs === stat.mtimeMs) return cached2.text;
  return readAndKeep($, path, stat.mtimeMs);
}
async function refreshAccount($, isForced) {
  const now = await $.clock.now().catch(() => null);
  if (now === null) return;
  if (!isForced && accountMemory.lastReadAt !== null && now - accountMemory.lastReadAt < READ_EVERY_MS) return;
  accountMemory.lastReadAt = now;
  const text = await configText($);
  const org = text === null ? null : orgOf(text);
  const kind = text === null ? null : kindOf(text);
  await update4($, accountAtom, (account) => account.org === org && account.kind === kind ? account : { org, kind }).catch(() => void 0);
}

// hooks/settings/effects.ts
var settingsMemory = {
  resolved: null,
  rec: null,
  skippedKey: "",
  isHoldTold: false,
  reading: Promise.resolve(),
  isConfigDirSet: false,
  held: null
};
var isConfigDirSet = () => settingsMemory.isConfigDirSet;
var settingsInForce = () => settingsMemory.resolved?.values ?? DEFAULTS;
function plansFolderInForce() {
  if (settingsMemory.held !== null) return { folder: settingsMemory.held.folder, from: "project" };
  const resolved = settingsMemory.resolved;
  return resolved === null ? { folder: UNSET_PLANS_FOLDER, from: "default" } : { folder: resolved.values.plansFolder, from: resolved.from.plansFolder };
}
function recInForce() {
  return settingsMemory.rec;
}
function loadSettings($, isStart = false, after) {
  const next = settingsMemory.reading.then(async () => {
    await readSettingsNow($, isStart);
    if (after !== void 0) await after();
  });
  settingsMemory.reading = next.catch(() => void 0);
  return next;
}
async function readSettingsNow($, isStart) {
  if (isStart) {
    settingsMemory.rec = null;
    settingsMemory.skippedKey = "";
    settingsMemory.isHoldTold = false;
  }
  settingsMemory.isConfigDirSet = (await readConfigLocation($)).configDir !== "";
  const layers = {};
  for (const source of SOURCES) layers[source] = await $.settings.read({ key: "alfred-mods", source }).catch(() => void 0);
  const rawHandoff = await $.store.get("settings:handoff").catch(() => null);
  const legacy = legacyOf({
    band: await $.store.get("settings:band").catch(() => null),
    place: await $.store.get("settings:band-place").catch(() => null),
    tools: await $.store.get("settings:band-tools").catch(() => null),
    quiet: await $.store.get("settings:quiet").catch(() => null),
    rec: await $.store.get("settings:rec").catch(() => null),
    handoff: rawHandoff
  });
  const resolved = resolveSettings(layers, legacy);
  settingsMemory.resolved = resolved;
  const stale = settingsMemory.held?.stale;
  if (stale !== void 0 && (resolved.values.plansFolder !== stale.folder || resolved.from.plansFolder !== stale.from)) settingsMemory.held = null;
  await retireLegacyKeys($, resolved, legacy, rawHandoff);
  if (isStart) await toastMovedOnce($, resolved);
  const before = settingsMemory.rec;
  const pending = holdRec(before, { level: resolved.values.rec, from: resolved.from.rec });
  const skips = resolved.skipped.filter((k) => !(pending.isHeld && k.field === "rec"));
  const skippedKey = skips.map((k) => `${k.field}@${k.source}`).sort().join(",");
  if (skippedKey !== settingsMemory.skippedKey) {
    const told = new Set(settingsMemory.skippedKey.split(","));
    for (const skip of skips) if (!told.has(`${skip.field}@${skip.source}`)) toast($, skippedToast(skip, resolved, settingsMemory.isConfigDirSet));
    settingsMemory.skippedKey = skippedKey;
  }
  settingsMemory.rec = { level: pending.level, from: pending.from };
  if (!pending.isHeld) settingsMemory.isHoldTold = false;
  else if (!settingsMemory.isHoldTold) {
    settingsMemory.isHoldTold = true;
    toast($, holdToast(pending.level, pending.from, settingsMemory.isConfigDirSet));
  }
}
async function retireLegacyKeys($, resolved, legacy, rawHandoff) {
  for (const field of resolved.userFields) {
    const key2 = LEGACY_KEYS[field];
    if (key2 !== void 0 && legacy[field] !== void 0) await $.store.delete(key2).catch(() => void 0);
  }
  const isMode = resolved.userFields.includes("handoff") && legacy.handoff !== void 0;
  const isAt = resolved.userFields.includes("handoffAt") && legacy.handoffAt !== void 0;
  if (!isMode && !isAt || typeof rawHandoff !== "object" || rawHandoff === null || Array.isArray(rawHandoff)) return;
  const left = { ...rawHandoff };
  if (isMode) delete left.mode;
  if (isAt) delete left.threshold;
  if ("mode" in left || "threshold" in left) await $.store.set("settings:handoff", left).catch(() => void 0);
  else await $.store.delete("settings:handoff").catch(() => void 0);
}
async function toastMovedOnce($, resolved) {
  const kept = {};
  for (const field of FIELDS) if (resolved.from[field] === "legacy" && resolved.values[field] !== DEFAULTS[field]) kept[field] = resolved.values[field];
  if (Object.keys(kept).length === 0 || await $.store.get("settings:moved").catch(() => true) === true) return;
  toast($, movedToast(kept, settingsMemory.isConfigDirSet), 3e4);
  await $.store.set("settings:moved", true).catch(() => void 0);
}
async function userSettingsPath($) {
  const { configDir, home } = await readConfigLocation($);
  settingsMemory.isConfigDirSet = configDir !== "";
  if (configDir !== "") return `${withoutTrailingSeparators(configDir)}/settings.json`;
  return home === "" ? null : `${withoutTrailingSeparators(home)}/.claude/settings.json`;
}
async function writeUserFieldResult($, field, value) {
  const shown = `"${field}": ${JSON.stringify(value)}`;
  await loadSettings($);
  const path = await userSettingsPath($);
  const user = sourceFileName("user", settingsMemory.isConfigDirSet);
  const byHand = (why) => ({ ok: false, text: `Nothing was written: ${why}. Set ${shown} under "alfred-mods" in ${user} by hand.` });
  if (path === null) return byHand("no home folder was found");
  const isThere = await $.fs.exists(path).catch(() => void 0);
  const text = isThere === false ? null : isThere === true ? await $.fs.read(path).catch(() => void 0) : void 0;
  if (text === void 0) return byHand(`${user} could not be read`);
  const next = writeField(text, field, value);
  if ("why" in next) return byHand(next.why === "parse" ? `${user} does not parse as JSON` : `"alfred-mods" in ${user} is not an object`);
  const isWritten = await $.fs.write(path, next.text).then(() => true, () => false);
  if (!isWritten) return byHand(`${user} refused the write`);
  const resolved = settingsMemory.resolved;
  const from = resolved?.from[field];
  const isFirst = resolved !== null && resolved !== void 0 && (from === "policy" || from === "flag" || from === "local" || from === "project");
  return { ok: true, text: `Set ${shown} in ${user}.${isFirst ? ` ${sourceFileName(from)} gives ${JSON.stringify(resolved.values[field])}, which comes first.` : ""}` };
}
async function writeUserField($, field, value) {
  return (await writeUserFieldResult($, field, value)).text;
}
var SHADOWING_SOURCES = ["policy", "flag", "local"];
async function writeProjectField($, field, value) {
  const name = sourceFileName("project");
  await loadSettings($);
  const from = settingsMemory.resolved?.from[field] ?? "default";
  const shadow = SHADOWING_SOURCES.includes(from) ? from : null;
  const isThere = await $.fs.exists(name).catch(() => void 0);
  const text = isThere === false ? null : isThere === true ? await $.fs.read(name).catch(() => void 0) : void 0;
  if (text === void 0) return { ok: false, why: `${name} could not be read - ${field} not written` };
  const next = writeField(text, field, value);
  if ("why" in next) return { ok: false, why: next.why === "parse" ? `${name} does not parse - ${field} not written` : `"alfred-mods" in ${name} is not an object - ${field} not written` };
  const isWritten = await $.fs.write(name, next.text).then(() => true, () => false);
  if (!isWritten) return { ok: false, why: `${name} refused the write - ${field} not written` };
  if (field === "plansFolder") {
    const folder = PLANS_FOLDERS.find((known) => known === value);
    settingsMemory.held = shadow === null && folder !== void 0 ? { folder, stale: { folder: settingsMemory.resolved?.values.plansFolder ?? UNSET_PLANS_FOLDER, from } } : null;
  }
  return { ok: true, shadow };
}
async function readSettingsLayers($) {
  const layers = {};
  for (const source of SOURCES) layers[source] = await $.settings.read({ source }).catch(() => void 0);
  return layers;
}
function resolvedSettings() {
  return settingsMemory.resolved;
}

// hooks/plan/plan.ts
var STATUSES = ["pending", "in_progress", "done", "failed", "blocked", "skipped"];
var KINDS = ["created", "step_added", "step_changed", "step_removed", "integrated"];
var SOURCES2 = ["user", "claude"];
var SUBJECTS = ["plan", "diagnosis", "reply"];
var FINDING_STATUSES = ["open", "fixed", "improved", "wontfix"];
var NOTE_MAX = 200;
var str = (value) => typeof value === "string" ? value : null;
var time = (value) => {
  const parsed = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
};
var num = (value) => typeof value === "number" && Number.isFinite(value);
var isSeverity = (value) => typeof value === "string" && SEVERITIES.includes(value);
function json(text) {
  try {
    const value = JSON.parse(text.replace(/^﻿/, ""));
    return isRecord2(value) ? value : null;
  } catch {
    return null;
  }
}
function stepOf(value) {
  if (!isRecord2(value)) return null;
  const id = str(value.id);
  const title = str(value.title);
  if (id === null || id === "" || title === null || typeof value.status !== "string" || !STATUSES.includes(value.status)) return null;
  const estimate = num(value.estimateMin) && value.estimateMin >= 0 ? value.estimateMin : null;
  return { id, title, status: value.status, estimateMin: estimate, startedAt: time(value.startedAt), doneAt: time(value.doneAt) };
}
function changeOf(value) {
  if (!isRecord2(value) || typeof value.kind !== "string" || !KINDS.includes(value.kind) || typeof value.source !== "string" || !SOURCES2.includes(value.source)) return null;
  const note = str(value.note);
  return {
    at: time(value.at),
    kind: value.kind,
    source: value.source,
    step: str(value.step),
    note: note === null ? null : note.slice(0, NOTE_MAX)
  };
}
function parsePlan(text) {
  const value = json(text);
  if (value === null || value.version !== 1 || str(value.title) === null || !Array.isArray(value.steps) || value.steps.length === 0) return null;
  const steps = value.steps.map(stepOf);
  if (steps.some((step) => step === null)) return null;
  const changes = Array.isArray(value.changes) ? value.changes.map(changeOf).filter((change) => change !== null) : [];
  return { title: value.title, updatedAt: time(value.updatedAt), steps, changes };
}
function findingOf(value) {
  if (!isRecord2(value)) return null;
  const text = str(value.text);
  if (text === null) return null;
  return {
    id: str(value.id),
    text,
    severity: isSeverity(value.severity) ? value.severity : null,
    status: typeof value.status === "string" && FINDING_STATUSES.includes(value.status) ? value.status : null,
    by: str(value.by)
  };
}
function roundOf(value) {
  if (!isRecord2(value) || !num(value.round) || !Number.isInteger(value.round) || !num(value.total)) return null;
  const criteria = {};
  if (isRecord2(value.criteria)) {
    for (const [name, score] of Object.entries(value.criteria)) if (num(score)) criteria[name] = score;
  }
  const findings = Array.isArray(value.findings) ? value.findings.map(findingOf).filter((finding) => finding !== null) : [];
  return { round: value.round, at: time(value.at), total: value.total, criteria, findings };
}
function parseScores(text) {
  const value = json(text);
  if (value === null || value.version !== 1 || !isRecord2(value.subject) || !num(value.scale) || value.scale <= 0 || !Array.isArray(value.rounds)) return null;
  const { kind, ref } = value.subject;
  if (typeof kind !== "string" || !SUBJECTS.includes(kind) || typeof ref !== "string") return null;
  const rounds = value.rounds.map(roundOf);
  if (rounds.some((round) => round === null)) return null;
  return {
    subject: { kind, ref },
    updatedAt: time(value.updatedAt),
    scale: value.scale,
    rounds: rounds.sort((first, second) => first.round - second.round)
  };
}
var STALE_MS = 20 * MINUTE_MS;
var isFinishedStep = (step) => step.status === "done" || step.status === "skipped";
var isPlanDone = (plan) => typeof plan.completedAt === "number" || plan.steps.every(isFinishedStep);
var isAlfredFile = (file) => file.path?.endsWith(`/${file.name}/${ALFRED_STATUS_FILE}`) === true;
var isSamePlan = (before, after) => before.path === after.path || !isAlfredFile(before) && !isAlfredFile(after);
function isPlanRunning(file, since) {
  const plan = file.value;
  if (plan === null || !plan.steps.some((step) => step.status !== "pending") || isPlanDone(plan)) return false;
  return file.isNamed === true || since !== null && file.mtimeMs >= since;
}
function shownPlan(plans, pinned, hasTasks) {
  const good = plans.planFiles.filter((file) => file.value !== null);
  const newest = (list) => list.reduce((newestFile, file) => newestFile === null || file.mtimeMs > newestFile.mtimeMs ? file : newestFile, null);
  const pin = pinned === null ? void 0 : good.find((file) => file.name === pinned);
  if (pin !== void 0) return pin;
  const named = plans.alfredFolder === null || plans.alfredFolder === void 0 ? void 0 : good.find((file) => file.name === plans.alfredFolder?.name);
  if (named !== void 0) return named;
  const running = newest(good.filter((file) => isPlanRunning(file, plans.watchedSince)));
  if (running !== null) return running;
  if (hasTasks) return "tasks";
  return newest(good);
}
function creditedPlan(plans, pinned, hasTasks) {
  const pin = shownPlan(plans, pinned, hasTasks);
  return pinned === null || pin !== null && pin !== "tasks" && pin.name === pinned && isPlanRunning(pin, plans.watchedSince) ? pin : shownPlan(plans, null, hasTasks);
}
function planView(plan, times2, overheadMs, liveMs, now) {
  const notes = (step) => plan.changes.filter((planChange) => planChange.kind === "integrated" && planChange.source === "user" && planChange.note !== null && planChange.step === step).map((change) => change.note);
  const actual = (step) => (times2[step.id]?.ms ?? 0) + (liveMs[step.id] ?? 0);
  const calibrating = plan.steps.filter((step) => step.status === "done" && step.estimateMin !== null && actual(step) > 0);
  const isCalibrated = calibrating.length >= 2;
  const ratio = isCalibrated ? calibrating.reduce((total, step) => total + actual(step), 0) / calibrating.reduce((total, step) => total + step.estimateMin * MINUTE_MS, 0) : 1;
  const rows = plan.steps.map((step) => ({
    step,
    actualMs: actual(step),
    forecastMs: isFinishedStep(step) || step.estimateMin === null ? null : Math.round(step.estimateMin * MINUTE_MS * ratio),
    isShared: times2[step.id]?.isShared ?? false,
    notes: notes(step.id)
  }));
  const open = rows.filter((row2) => !isFinishedStep(row2.step));
  const finishedRows = rows.filter((row2) => isFinishedStep(row2.step));
  const lastFinished = finishedRows.reduce((last, row2) => last === null || (row2.step.doneAt ?? -Infinity) >= (last.step.doneAt ?? -Infinity) ? row2 : last, null);
  const isRunning = rows.some((row2) => row2.step.status === "in_progress");
  const stale = plan.updatedAt === null ? null : now - plan.updatedAt;
  const estimates = plan.steps.flatMap((step) => step.status !== "skipped" && step.estimateMin !== null ? [step.estimateMin] : []);
  return {
    title: plan.title,
    finished: finishedRows.length,
    total: rows.length,
    percent: Math.round(finishedRows.length / rows.length * 100),
    running: rows.filter((row2) => row2.step.status === "in_progress"),
    next: rows.find((row2) => row2.step.status === "pending") ?? null,
    lastFinished,
    rows,
    workedMs: rows.reduce((total, row2) => total + row2.actualMs, 0) + overheadMs,
    overheadMs,
    leftMs: open.reduce((total, row2) => total + Math.max(0, (row2.forecastMs ?? 0) - row2.actualMs), 0),
    totalMs: finishedRows.reduce((total, row2) => total + row2.actualMs, 0) + open.reduce((total, row2) => total + Math.max(row2.forecastMs ?? 0, row2.actualMs), 0) + overheadMs,
    ratio,
    isCalibrated,
    unestimated: open.filter((row2) => row2.step.estimateMin === null).length,
    isFinished: open.length === 0 || typeof plan.completedAt === "number",
    isAwaiting: plan.approvedAt === null,
    staleMs: isRunning && stale !== null && stale > STALE_MS ? stale : null,
    planNotes: notes(null),
    estMs: estimates.length === 0 ? null : estimates.reduce((total, minutes) => total + minutes * MINUTE_MS, 0),
    meanDone: null
  };
}
function scoresView(scores) {
  const at = typeof scores.released === "number" ? scores.rounds.findIndex((round) => round.round === scores.released) : -1;
  const shownIndex = at >= 0 ? at : scores.rounds.length - 1;
  const last = scores.rounds[shownIndex];
  if (last === void 0) return null;
  const prev = scores.rounds[shownIndex - 1] ?? null;
  const count2 = (round, severity) => round === null ? 0 : round.counts !== void 0 ? round.counts[severity] ?? 0 : round.findings.filter((finding) => finding.severity === severity && finding.status !== "fixed").length;
  const present = (round, severity) => round !== null && (round.counts !== void 0 ? round.counts[severity] !== void 0 : round.findings.some((finding) => finding.severity === severity));
  return {
    scale: scores.scale,
    totals: scores.rounds.slice(-4).map((round) => ({ round: round.round, total: round.total })),
    shown: { round: last.round, total: last.total },
    isGrading: scores.released === null && scores.isWithheld !== true,
    isWithheld: scores.isWithheld === true,
    delta: prev === null ? null : last.total - prev.total,
    criteria: Object.entries(last.criteria).map(([name, score]) => ({ name, prev: prev?.criteria[name] ?? null, last: score })),
    severities: SEVERITIES.filter((severity) => present(prev, severity) || present(last, severity)).map((value) => ({ severity: value, prev: count2(prev, value), last: count2(last, value) })),
    fixed: last.findings.filter((finding) => finding.status === "fixed"),
    improved: last.findings.filter((finding) => finding.status === "improved"),
    open: last.findings.filter((finding) => finding.status === null || finding.status === "open"),
    hasStatus: last.findings.some((finding) => finding.status !== null)
  };
}
var TASK_STATUSES = ["pending", "in_progress", "completed"];
function tasksAfter(items, tool, input, result) {
  if (tool === "TaskCreate") {
    const task = isRecord2(result) && isRecord2(result.task) ? result.task : null;
    const id = task === null ? null : str(task.id);
    const subject = str(task?.subject) ?? str(input.subject);
    return id === null || subject === null ? items : [...items, { id, subject, status: "pending", workedMs: 0 }];
  }
  if (tool === "TaskUpdate") {
    const id = str(input.taskId);
    if (input.status === "deleted") return items.filter((task) => task.id !== id);
    const status2 = typeof input.status === "string" && TASK_STATUSES.includes(input.status) ? input.status : null;
    const subject = str(input.subject);
    return items.map((task) => task.id === id ? { ...task, status: status2 ?? task.status, subject: subject ?? task.subject } : task);
  }
  if (tool === "TodoWrite") {
    if (!Array.isArray(input.todos)) return items;
    return input.todos.filter(isRecord2).map((todo, i) => {
      const subject = str(todo.content) ?? "";
      const status2 = typeof todo.status === "string" && TASK_STATUSES.includes(todo.status) ? todo.status : "pending";
      return { id: String(i), subject, status: status2, workedMs: items.find((listed) => listed.subject === subject)?.workedMs ?? 0 };
    });
  }
  return null;
}
function taskView(items, liveMs) {
  const baseRows = items.map((task) => ({
    step: { id: task.id, title: task.subject, status: task.status === "completed" ? "done" : task.status, estimateMin: null, startedAt: null, doneAt: null },
    actualMs: task.workedMs + (liveMs[task.id] ?? 0),
    forecastMs: null,
    isShared: false,
    notes: []
  }));
  const done = baseRows.filter((row2) => row2.step.status === "done");
  const isForecast = done.length >= 3;
  const unroundedMeanMs = isForecast ? done.reduce((total, row2) => total + row2.actualMs, 0) / done.length : null;
  const meanMs = unroundedMeanMs === null ? null : Math.round(unroundedMeanMs);
  const rows = baseRows.map((row2) => meanMs === null || row2.step.status === "done" ? row2 : { ...row2, forecastMs: meanMs });
  const open = rows.filter((row2) => row2.step.status !== "done");
  const workedMs = rows.reduce((total, row2) => total + row2.actualMs, 0);
  const leftMs = unroundedMeanMs === null ? 0 : Math.round(unroundedMeanMs * open.length);
  return {
    title: "Tasks",
    finished: done.length,
    total: rows.length,
    percent: rows.length === 0 ? 0 : Math.round(done.length / rows.length * 100),
    running: rows.filter((row2) => row2.step.status === "in_progress"),
    next: rows.find((row2) => row2.step.status === "pending") ?? null,
    lastFinished: done[done.length - 1] ?? null,
    rows,
    workedMs,
    overheadMs: 0,
    leftMs,
    totalMs: workedMs + leftMs,
    ratio: 1,
    isCalibrated: true,
    unestimated: done.length >= 3 ? 0 : open.length,
    isFinished: rows.length > 0 && open.length === 0,
    staleMs: null,
    planNotes: [],
    isAwaiting: false,
    estMs: null,
    meanDone: isForecast ? done.length : null
  };
}
var taskStatusKey = (items) => JSON.stringify(items.map((task) => [task.id, task.status]));
var stepStatusKey = (files) => JSON.stringify(files.map((file) => [file.name, file.value?.steps.map((step) => [step.id, step.status]) ?? null]));
var FINISH_SHOWN_MS = 10 * MINUTE_MS;
function newUserNotes(before, after) {
  const idOf = (note) => JSON.stringify([note.at, note.step, note.note]);
  const isNote = (note) => note.kind === "integrated" && note.source === "user" && note.note !== null;
  const left = /* @__PURE__ */ new Map();
  for (const note of before.filter(isNote)) left.set(idOf(note), (left.get(idOf(note)) ?? 0) + 1);
  return after.filter(isNote).filter((change) => {
    const count2 = left.get(idOf(change)) ?? 0;
    if (count2 > 0) left.set(idOf(change), count2 - 1);
    return count2 === 0;
  });
}
function plansRoots(chosen) {
  return [chosen, ...PLANS_FOLDERS.filter((folder) => folder !== chosen)].map((folder) => PLANS_ROOTS[folder]);
}
var chosenPlansDir = (chosen) => `${PLANS_ROOTS[chosen]}/${PLANS_SUBFOLDER}`;
function planSources(chosen, isSet) {
  if (!isSet) return { fileRoots: plansRoots(chosen), isEveryAlfredPlan: false, isAlfredNamed: true };
  const isAlfred = chosen === ".alfred";
  return { fileRoots: chosen === FILE_PLANS_FOLDER ? [PLANS_ROOTS[chosen]] : [], isEveryAlfredPlan: isAlfred, isAlfredNamed: isAlfred };
}
function plansPlaces(sources) {
  if (sources.isEveryAlfredPlan) return ALFRED_PLANS_DIR;
  const first = sources.fileRoots[0];
  return first === void 0 ? null : `${first}/${PLANS_SUBFOLDER}`;
}
function noPlanFileText(sources) {
  const places = plansPlaces(sources);
  return places === null ? NO_PLAN_FILES_READ : `No plan file in ${places}/.`;
}
var plansDirs = (roots) => roots.map((root) => `${root}/${PLANS_SUBFOLDER}`);
var scoresDirs = (roots) => roots.map((root) => `${root}/${SCORES_SUBFOLDER}`);
function candidatesByName(byFolder) {
  const groups = /* @__PURE__ */ new Map();
  for (const file of byFolder.flat()) groups.set(file.name, [...groups.get(file.name) ?? [], file]);
  return [...groups.values()].map((group) => group.sort((first, second) => second.mtimeMs - first.mtimeMs));
}

// hooks/plan/steptime.ts
var KEPT_MS = 30 * 864e5;
function targetsOf(name, plan, loop, isAgentBuilt) {
  if (loop !== null && loop.plan === name && plan.steps.some((step) => step.id === loop.task)) return { steps: [loop.task], isShared: false };
  if (isAgentBuilt) return "overhead";
  const running = plan.steps.filter((step) => step.status === "in_progress").map((step) => step.id);
  if (running.length > 0) return { steps: running, isShared: running.length > 1 };
  const isBegun = plan.steps.some((step) => step.status !== "pending");
  return isBegun && !plan.steps.every(isFinishedStep) ? "overhead" : null;
}
function sliceMs(slice, now) {
  const open = Object.values(slice.openWaits ?? {}).reduce((total, start) => total + Math.max(0, now - Math.max(start, slice.openedAt)), 0);
  return Math.max(0, now - slice.openedAt - slice.waitMs - open);
}
var isAllWait = (tool, isMain) => tool === "AskUserQuestion" || isMain && tool === "Agent";
function openWait(credit, loop, id, at) {
  const slice = credit.slices[loop];
  return slice === void 0 ? credit : { ...credit, slices: { ...credit.slices, [loop]: { ...slice, openWaits: { ...slice.openWaits, [id]: at } } } };
}
function closeWait(credit, loop, id, now) {
  const slice = credit.slices[loop];
  const start = slice?.openWaits?.[id];
  if (slice === void 0 || start === void 0) return null;
  const waits = Object.fromEntries(Object.entries(slice.openWaits ?? {}).filter(([key2]) => key2 !== id));
  return { ...credit, slices: { ...credit.slices, [loop]: { ...slice, openWaits: waits, waitMs: slice.waitMs + Math.max(0, now - Math.max(start, slice.openedAt)) } } };
}
var stepKey = (name, step, session) => `step:${name}:${step}:${session}`;
var overheadKey = (name, session) => `overhead:${name}:${session}`;
var msOf = (value) => typeof value === "object" && value !== null && typeof value.ms === "number" && Number.isFinite(value.ms) ? value.ms : null;
function sumTimes(entries, name) {
  const times2 = {};
  let overhead = 0;
  for (const [key2, value] of Object.entries(entries)) {
    const ms = msOf(value);
    if (ms === null) continue;
    if (key2.startsWith(`overhead:${name}:`)) overhead += ms;
    else if (key2.startsWith(`step:${name}:`)) {
      const rest = key2.slice(`step:${name}:`.length);
      const step = rest.slice(0, rest.lastIndexOf(":"));
      if (step === "") continue;
      const isShared = value.isShared === true;
      times2[step] = { ms: (times2[step]?.ms ?? 0) + ms, isShared: (times2[step]?.isShared ?? false) || isShared };
    }
  }
  return { times: times2, overhead };
}
function staleKeys2(entries, now) {
  return Object.entries(entries).filter(([key2, value]) => (key2.startsWith("step:") || key2.startsWith("overhead:")) && typeof value?.at === "number" && value.at < now - KEPT_MS).map(([key2]) => key2);
}
function closeSlices(before, closes, now, reopen) {
  const slices = { ...before.slices };
  const mine = { ...before.sessionTimes };
  const spans2 = {};
  for (const close of closes) {
    const slice = slices[close.loop];
    if (slice === void 0) continue;
    const ms = sliceMs(slice, now);
    spans2[close.loop] = (spans2[close.loop] ?? 0) + ms;
    for (const key2 of close.keys) {
      const had = mine[key2];
      mine[key2] = { ms: (had?.ms ?? 0) + ms / close.keys.length, isShared: (had?.isShared ?? false) || close.isShared };
    }
    if (reopen) slices[close.loop] = { openedAt: now, waitMs: 0, namedSteps: slice.namedSteps, ...slice.openWaits === void 0 ? {} : { openWaits: slice.openWaits } };
    else delete slices[close.loop];
  }
  return { credit: { slices, sessionTimes: mine }, spans: spans2 };
}
function liveSpans(credit, closes, now) {
  const spans2 = {};
  for (const close of closes) {
    const slice = credit.slices[close.loop];
    if (slice === void 0) continue;
    const ms = sliceMs(slice, now);
    for (const key2 of close.keys) spans2[key2] = (spans2[key2] ?? 0) + ms / close.keys.length;
  }
  return spans2;
}
function waitMsOf(call) {
  if (isAllWait(call.tool, call.isMain)) return call.ms;
  if (!call.isAsked) return 0;
  if (call.outcome === "denied") return call.ms;
  return call.durationMs === null ? null : Math.max(0, call.ms - call.durationMs);
}
function sessionTimesOf(entries, session) {
  const mine = {};
  for (const [key2, value] of Object.entries(entries)) {
    const ms = msOf(value);
    if (ms === null || !key2.endsWith(`:${session}`) || !(key2.startsWith("step:") || key2.startsWith("overhead:"))) continue;
    mine[key2] = { ms, isShared: value.isShared === true };
  }
  return mine;
}
function closeTargetOf(loop, slice, lines, files, since, shown, session) {
  const none = { loop, keys: [], isShared: false };
  if (lines === void 0) return none;
  if (lines !== null && lines.plan !== null && lines.task !== null) {
    const named = files.find((file) => file.name === lines.plan);
    if (named !== void 0 && named.value !== null && isPlanRunning(named, since) && named.value.steps.some((step) => step.id === lines.task)) {
      return { loop, keys: [stepKey(named.name, lines.task, session)], isShared: false };
    }
  }
  if (shown === null || shown.value === null || !isPlanRunning(shown, since)) return none;
  const plan = shown.value;
  const isAgentBuilt = slice.namedSteps.some((mark) => plan.steps.some((step) => mark === `${shown.name}:${step.id}`));
  const target = targetsOf(shown.name, plan, lines, isAgentBuilt);
  if (target === null) return none;
  if (target === "overhead") return { loop, keys: [overheadKey(shown.name, session)], isShared: false };
  return { loop, keys: target.steps.map((step) => stepKey(shown.name, step, session)), isShared: target.isShared };
}
function taskListMs(spans2, agentIds) {
  return Object.entries(spans2).filter(([loop]) => loop === "main" || agentIds.includes(loop)).reduce((total, [, span]) => total + span, 0);
}
function creditRunningTasks(list, ms) {
  const runningCount = list.filter((task) => task.status === "in_progress").length;
  return runningCount === 0 ? list : list.map((task) => task.status === "in_progress" ? { ...task, workedMs: task.workedMs + ms / runningCount } : task);
}
function storedTimeOf(key2, time2, now) {
  return key2.startsWith("overhead:") ? { ms: time2.ms, at: now } : { ms: time2.ms, isShared: time2.isShared, at: now };
}
function shownStepTimes(shown, spans2, session) {
  const steps = {};
  for (const step of shown.value?.steps ?? []) {
    const ms = spans2[stepKey(shown.name, step.id, session)];
    if (ms !== void 0) steps[step.id] = ms;
  }
  return { steps, overhead: spans2[overheadKey(shown.name, session)] ?? 0 };
}

// hooks/place/changes.ts
function numstatTotals(stdout) {
  let added = 0;
  let removed = 0;
  for (const row2 of stdout.split("\n")) {
    const match = /^(\d+|-)\t(\d+|-)\t/.exec(row2);
    if (match === null) continue;
    added += match[1] === "-" ? 0 : Number(match[1]);
    removed += match[2] === "-" ? 0 : Number(match[2]);
  }
  return { added, removed };
}
function untrackedNames(stdout) {
  return stdout.split("\0").filter((name) => name !== "");
}
function textLines(text) {
  if (text.includes("\0")) return null;
  if (text === "") return 0;
  return text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
}
function aheadBehind(stdout) {
  const match = /^(\d+)\t(\d+)\s*$/.exec(stdout);
  return match === null ? null : { ahead: Number(match[2]), behind: Number(match[1]) };
}

// hooks/place/constants.ts
var GIT_SEARCH_DEPTH = 40;
var GIT_TIMEOUT_MS = 2e3;
var UNTRACKED_FILES_MAX = 200;
var UNTRACKED_FILE_MAX_BYTES = 1024 * 1024;

// hooks/place/effects.ts
var placeMemory = { head: null, cwd: null, at: null, repo: null };
var workingFolderMemory = { cwd: null };
var changesMemory = { isRunning: false, again: false, lines: /* @__PURE__ */ new Map() };
async function findGitHead($, cwd) {
  let dir = cwd;
  for (let depth = 0; dir !== null && depth < GIT_SEARCH_DEPTH; depth += 1, dir = parentOf(dir)) {
    const file = await readTextFile($, joinPath(dir, ".git"));
    const gitDir = file === null ? joinPath(dir, ".git") : gitDirOf(file, dir);
    if (gitDir === null) continue;
    const head = joinPath(gitDir, "HEAD");
    const text = await readTextFile($, head);
    if (text !== null) return { dir, head, branch: headBranch(text) };
  }
  return null;
}
async function readPlace($, edited) {
  const cwd = await $.session.cwd();
  workingFolderMemory.cwd = cwd;
  const repo = await $.session.repo();
  const root = await $.session.root().catch(() => null);
  const at = edited ?? cwd;
  placeMemory.head = null;
  placeMemory.cwd = cwd;
  placeMemory.at = at;
  const folder = root === null ? null : folderOf(at, root);
  const shown = folder === null ? {} : { folder };
  if (repo === null && folder === null) {
    placeMemory.repo = null;
    await showPlace($, { project: baseName(root ?? cwd), branch: null });
    return;
  }
  const found = await findGitHead($, at);
  placeMemory.head = found?.head ?? null;
  placeMemory.repo = found?.dir ?? null;
  countChangesSoon($);
  const project = root === null ? baseName(found?.dir ?? repo?.root ?? cwd) : baseName(root);
  await showPlace($, { project, ...shown, branch: found?.branch ?? null });
}
async function followEditedFile($, file) {
  const path = /^([\\/]|[A-Za-z]:)/.test(file) ? file : joinPath(await $.session.cwd(), file);
  const dir = parentOf(path);
  if (dir !== null && dir !== placeMemory.at) await readPlace($, dir);
  else countChangesSoon($);
}
function countChangesSoon($) {
  $.clock.after(0, () => {
    countChanges($).catch(() => void 0);
  });
}
async function countChanges($) {
  if (changesMemory.isRunning) {
    changesMemory.again = true;
    return;
  }
  changesMemory.isRunning = true;
  try {
    do {
      changesMemory.again = false;
      const changes = await readUncommittedLines($).catch(() => null);
      const sync = await readUpstreamSync($).catch(() => null);
      await showPlaceCounts($, changes, sync);
    } while (changesMemory.again);
  } finally {
    changesMemory.isRunning = false;
  }
}
async function readUncommittedLines($) {
  const dir = placeMemory.repo;
  if (dir === null) return null;
  const diff = await $.process.run(["git", "--no-optional-locks", "diff", "--numstat", "HEAD"], { cwd: dir, timeoutMs: GIT_TIMEOUT_MS });
  if (diff.exitCode !== 0) return null;
  const totals = numstatTotals(diff.stdout);
  const others = await $.process.run(["git", "--no-optional-locks", "ls-files", "--others", "--exclude-standard", "-z"], { cwd: dir, timeoutMs: GIT_TIMEOUT_MS }).catch(() => null);
  if (others === null || others.exitCode !== 0) return totals;
  const seen = /* @__PURE__ */ new Map();
  for (const name of untrackedNames(others.stdout).slice(0, UNTRACKED_FILES_MAX)) {
    const path = joinPath(dir, name);
    const stat = await $.fs.stat(path).catch(() => null);
    if (stat === null || stat.kind !== "file" || stat.size > UNTRACKED_FILE_MAX_BYTES) continue;
    const known = changesMemory.lines.get(path);
    if (known !== void 0 && known.size === stat.size && known.mtimeMs === stat.mtimeMs) {
      seen.set(path, known);
      continue;
    }
    const text = await $.fs.read(path).catch(() => null);
    const lines = text === null ? null : textLines(text);
    if (lines !== null) seen.set(path, { size: stat.size, mtimeMs: stat.mtimeMs, lines });
  }
  changesMemory.lines = seen;
  return { added: totals.added + [...seen.values()].reduce((sum, file) => sum + file.lines, 0), removed: totals.removed };
}
async function readUpstreamSync($) {
  const dir = placeMemory.repo;
  if (dir === null) return null;
  const result = await $.process.run(["git", "--no-optional-locks", "rev-list", "--left-right", "--count", "@{upstream}...HEAD"], { cwd: dir, timeoutMs: GIT_TIMEOUT_MS });
  return result.exitCode === 0 ? aheadBehind(result.stdout) : null;
}
async function pollPlace($) {
  if (placeMemory.cwd !== null && await $.session.cwd() !== placeMemory.cwd) return readPlace($);
  countChangesSoon($);
  const head = placeMemory.head;
  if (head === null) return;
  const text = await readTextFile($, head);
  const place = (await readSession($)).place;
  if (text !== null && place !== void 0) await showPlace($, { ...place, branch: headBranch(text) });
}
function workingFolder() {
  return workingFolderMemory.cwd;
}

// hooks/tools/compact.ts
var READ_ONLY = ["Read", "Grep", "Glob", "LS", "NotebookRead"];
var DROPS_RESULT = ["Bash", "Edit", "Write", "WebFetch", "WebSearch", "Agent", "AskUserQuestion"];
var READ_STEPS = 4;
var str2 = (value) => typeof value === "string" ? value : "";
var basename = (path) => path.split(/[\\/]/).filter((segment) => segment !== "").pop() ?? path;
var lineCount = (text) => text.trimEnd() === "" ? 0 : text.trimEnd().split("\n").length;
var site = (url) => url.trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").replace(/^www\./i, "").replace(/\/$/, "");
var hostOf = (url) => (site(url).split(/[/?#]/)[0] ?? "").toLowerCase();
function describe(call) {
  const input = isRecord2(call.input) ? call.input : {};
  const out = isRecord2(call.output) ? call.output : {};
  if (call.tool === "Agent") return str2(out.agentType) || str2(input.subagent_type) || "general-purpose";
  if (call.tool === "Skill") return str2(input.skill);
  if (call.tool === "Monitor") return fitLine(str2(input.description), 120);
  if (call.tool === "TodoWrite") return todoCounts(input.todos);
  if (call.tool === "ToolSearch") return str2(input.query).trim() === "" ? "" : `"${fitLine(str2(input.query).trim(), 60)}"`;
  if (call.tool === "AskUserQuestion" || call.tool.startsWith("mcp__")) return "";
  if (call.tool === "WebFetch") return site(str2(input.url));
  if (call.tool === "WebSearch") return str2(input.query).trim() === "" ? "" : `"${str2(input.query).trim()}"`;
  if (call.tool === "Bash") return str2(input.description).trim() !== "" ? fitLine(str2(input.description), 120) : fitLine(str2(input.command), 60);
  const file = str2(input.file_path) || str2(input.notebook_path);
  return fitLine(file !== "" ? basename(file) : str2(input.pattern) || str2(input.path), 60);
}
function todoCounts(todos) {
  const list = Array.isArray(todos) ? todos.filter(isRecord2) : [];
  const done = list.filter((todo) => todo.status === "completed").length;
  const now = list.filter((todo) => todo.status === "in_progress").length;
  const parts = [...done > 0 ? [`${done} done`] : [], ...now > 0 ? [`${now} in progress`] : []];
  return `${list.length} ${list.length === 1 ? "todo" : "todos"}${parts.length === 0 ? "" : ` \xB7 ${parts.join(", ")}`}`;
}
function fromProject(path, cwd) {
  if (cwd === null || cwd === void 0 || cwd === "") return path;
  const base = withoutTrailingSeparators(cwd);
  return path.startsWith(`${base}/`) || path.startsWith(`${base}\\`) ? path.slice(base.length + 1) : path === base ? "." : path;
}
function patchCounts(patch) {
  if (!Array.isArray(patch)) return null;
  const lines = patch.flatMap((hunk) => isRecord2(hunk) && Array.isArray(hunk.lines) ? hunk.lines : []).map(str2);
  return `+${lines.filter((line) => line.startsWith("+")).length} \u2212${lines.filter((line) => line.startsWith("-")).length}`;
}
function countOf(call) {
  if (typeof call.output === "string") return lineCount(call.output);
  if (call.tool === "Bash" && isRecord2(call.output)) return lineCount(str2(call.output.stdout)) + lineCount(str2(call.output.stderr));
  return null;
}
var errorText = (call) => typeof call.output === "string" ? call.output : isRecord2(call.output) ? str2(call.output.stderr) : "";
function firstSentence(text) {
  return (text.split(/(?<=[.!?])\s+/)[0] ?? "").replace(/[.!?]$/, "");
}
function status(call) {
  if (call.outcome === "denied") return [{ text: "\u2298 denied by you", tone: "warn" }];
  if (call.outcome === "blocked") {
    const reason = firstSentence((call.reason ?? "").replace(/^blocked:\s*/, ""));
    return [{ text: reason === "" ? "\u2298 blocked" : /^blocked\b/.test(reason) ? `\u2298 ${reason}` : `\u2298 blocked: ${reason}`, tone: "warn" }];
  }
  if (call.isRunning === true) return [{ text: RUNNING_STATUS, tone: "dim" }];
  if (call.isInterrupted) return [{ text: "\u2717 interrupted", tone: "fail" }];
  if (call.isErrored) {
    const exit = /^Exit code (\d+)/.exec(errorText(call));
    return [{ text: exit === null ? "\u2717" : `\u2717 exit ${exit[1]}`, tone: "fail" }];
  }
  if (call.isWaiting === true) return [{ text: WAITING_STATUS, tone: "dim" }];
  const count2 = countOf(call);
  return [...count2 === null || count2 === 0 ? [] : [{ text: `${count2} ${count2 === 1 ? "line" : "lines"} ` }], { text: "\u2713", tone: "ok" }];
}
function errorLines(call) {
  if (!call.isErrored || call.isInterrupted || call.outcome !== null) return [];
  const lines = errorText(call).split("\n").map((line) => line.trimEnd()).filter((line) => line.trim() !== "");
  if (/^Exit code \d+$/.test(lines[0] ?? "")) lines.shift();
  return lines.slice(-3).map((line) => [{ text: `    ${line}`, tone: "dim" }]);
}
var sizeOf = (bytes) => bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
var stepOf2 = (text, columns) => [{ text: `  \u23BF ${fitLine(text, Math.max(1, columns - 4))}`, tone: "dim" }];
function stepLines(call, columns, cwd) {
  const step = (text) => stepOf2(text, columns);
  const input = isRecord2(call.input) ? call.input : {};
  const out = isRecord2(call.output) && !call.isErrored && call.outcome === null ? call.output : null;
  if (call.tool === "Agent") {
    const lines = [];
    if (str2(input.description).trim() !== "") lines.push(step(`asked: ${str2(input.description).trim()}`));
    if (out?.status === "async_launched") lines.push(step("running in the background"));
    if (out?.status === "remote_launched") lines.push(step("running in the cloud"));
    if (out?.status === "completed") {
      const said = (Array.isArray(out.content) ? out.content : []).map((block) => isRecord2(block) ? str2(block.text) : "").join("\n");
      const found = reportLine(said);
      if (found !== "") lines.push(step(`result: ${found}`));
      const uses = typeof out.totalToolUseCount === "number" ? [`${out.totalToolUseCount} tool ${out.totalToolUseCount === 1 ? "use" : "uses"}`] : [];
      const spent = typeof out.totalTokens === "number" ? [`${tokensText(out.totalTokens)} tokens`] : [];
      const took = typeof out.totalDurationMs === "number" ? [durationText(out.totalDurationMs)] : [];
      if (uses.length + spent.length + took.length > 0) lines.push(step([...uses, ...spent, ...took].join(" \xB7 ")));
    }
    return lines;
  }
  if (call.tool === "Bash") {
    if (out === null) return [];
    return [
      ...str2(out.backgroundTaskId) !== "" ? [step("running in the background")] : [],
      ...typeof out.timedOutAfterMs === "number" ? [step(`timed out after ${durationText(out.timedOutAfterMs)}`)] : [],
      ...str2(out.returnCodeInterpretation).trim() !== "" ? [step(str2(out.returnCodeInterpretation).trim())] : []
    ];
  }
  if (call.tool === "Skill") return str2(input.args).trim() === "" ? [] : [step(`with: ${str2(input.args).trim()}`)];
  if (call.tool === "Write" && out !== null) {
    const where = fromProject(str2(out.filePath) || str2(input.file_path), cwd);
    if (out.type === "create") return [step(`created ${where} \xB7 ${lineCount(str2(input.content))} lines`)];
    const counts = patchCounts(out.structuredPatch);
    return [step(`rewrote ${where}${counts === null ? "" : ` \xB7 ${counts}`}`)];
  }
  if (call.tool === "Edit" && out !== null) {
    const counts = patchCounts(out.structuredPatch);
    return [step(`changed ${fromProject(str2(out.filePath) || str2(input.file_path), cwd)}${counts === null ? "" : ` \xB7 ${counts}`}${out.replaceAll === true ? " \xB7 every match" : ""}`)];
  }
  if (call.tool === "TodoWrite") {
    const now = (Array.isArray(input.todos) ? input.todos : []).find((todo) => isRecord2(todo) && todo.status === "in_progress");
    return isRecord2(now) && str2(now.activeForm).trim() !== "" ? [step(`now: ${str2(now.activeForm).trim()}`)] : [];
  }
  if (call.tool === "ToolSearch" && out !== null && Array.isArray(out.matches)) {
    const found = out.matches.map(str2).filter((match) => match !== "");
    return [step(found.length === 0 ? "found nothing" : `found ${found.join(", ")}`)];
  }
  if (call.tool === "AskUserQuestion") {
    const answers = out !== null && isRecord2(out.answers) ? out.answers : {};
    return (Array.isArray(input.questions) ? input.questions : []).filter(isRecord2).flatMap((question) => {
      const asked = str2(question.question).trim();
      const labels = (Array.isArray(question.options) ? question.options : []).map((option) => isRecord2(option) ? str2(option.label).trim() : "");
      const numbered = labels.flatMap((label, index) => label === "" ? [] : [`${index + 1}. ${label}`]);
      const marked = (picked) => {
        const index = labels.indexOf(picked.trim());
        return index === -1 ? picked.trim() : `${index + 1}. ${picked.trim()}`;
      };
      const answer = answers[str2(question.question)];
      const said = (Array.isArray(answer) ? answer.map(str2) : [str2(answer)]).filter((picked) => picked.trim() !== "").map(marked).join(", ");
      return [
        ...asked === "" ? [] : [step(asked)],
        ...numbered.length === 0 ? [] : [step(`options: ${numbered.join("; ")}`)],
        ...said === "" ? [] : [step(`answered: ${said}`)]
      ];
    });
  }
  if (call.tool.startsWith("mcp__")) {
    const scalar = (value) => typeof value === "string" && value.trim() !== "" || typeof value === "number" || typeof value === "boolean";
    return Object.entries(input).filter(([, value]) => scalar(value)).slice(0, 3).map(([key2, value]) => step(`${key2}: ${String(value).trim()}`));
  }
  if (call.tool === "Monitor") {
    const watched = str2(input.command).trim() || (isRecord2(input.ws) ? str2(input.ws.url) : "");
    return watched === "" ? [] : [step(`watches: ${watched}`)];
  }
  if (call.tool === "WebFetch") {
    const lines = [];
    if (out !== null && typeof out.bytes === "number") {
      const moved = str2(out.url) !== "" && site(str2(out.url)) !== site(str2(input.url)) ? ` from ${site(str2(out.url))}` : "";
      const code = typeof out.code === "number" ? ` \xB7 ${out.code}${str2(out.codeText) === "" ? "" : ` ${str2(out.codeText)}`}` : "";
      const time2 = typeof out.durationMs === "number" ? ` \xB7 ${durationText(out.durationMs)}` : "";
      lines.push(step(`fetched ${sizeOf(out.bytes)}${moved}${code}${time2}`));
    }
    const asked = str2(input.prompt).trim();
    if (asked !== "") lines.push(step(`took: ${asked}`));
    return lines;
  }
  if (call.tool === "WebSearch" && out !== null && Array.isArray(out.results)) {
    const urls = out.results.flatMap((result) => isRecord2(result) && Array.isArray(result.content) ? result.content : []).map((hit) => isRecord2(hit) ? str2(hit.url) : "").filter((url) => url !== "");
    if (urls.length === 0) return [step("no results")];
    const sites = [...new Set(urls.map(hostOf).filter((host) => host !== ""))];
    const more = sites.length > 3 ? ` +${sites.length - 3} more` : "";
    return [step(`${urls.length} ${urls.length === 1 ? "result" : "results"} \xB7 ${sites.slice(0, 3).join(", ")}${more}`)];
  }
  return [];
}
function callLine(call, columns, at = {}) {
  const times2 = at.times ?? 1;
  const tail = [{ text: " \xB7 " }, ...status(call), ...times2 > 1 ? [{ text: ` \xB7 ${times2} times in a row` }] : []];
  const head = [{ text: "\u23FA " }, { text: call.tool, bold: true }];
  const desc = describe(call);
  const room = columns - widthOf(head) - widthOf(tail) - 3;
  const named = desc === "" ? [] : [{ text: ` \xB7 ${fitLine(desc, Math.max(1, room))}` }];
  const allowed = call.isAutoAllowed === true && DROPS_RESULT.includes(call.tool) ? [stepOf2("allowed by auto mode", columns)] : [];
  return [[...head, ...named, ...tail], ...stepLines(call, columns, at.cwd), ...allowed, ...errorLines(call)];
}
function readStep(call, cwd) {
  const input = isRecord2(call.input) ? call.input : {};
  const file = str2(input.file_path) || str2(input.notebook_path);
  if (file !== "") return `read ${fromProject(file, cwd)}`;
  const where = str2(input.path) === "" ? "" : ` in ${fromProject(str2(input.path), cwd)}`;
  if (call.tool === "Grep") return `grep "${str2(input.pattern)}"${where}`;
  if (call.tool === "Glob") return `glob ${str2(input.pattern)}${where}`;
  return `${call.tool.toLowerCase()} ${fromProject(str2(input.path) || str2(input.pattern), cwd)}`.trimEnd();
}
function readsLines(run, columns, cwd) {
  const counts = /* @__PURE__ */ new Map();
  for (const readCall of run) counts.set(readStep(readCall, cwd), (counts.get(readStep(readCall, cwd)) ?? 0) + 1);
  const items = [...counts].map(([name, times2]) => times2 > 1 ? `${name} \xB7 ${times2} times` : name);
  const failed = run.filter((call) => call.isErrored || call.outcome !== null).length;
  const head = [
    { text: "\u23FA " },
    { text: `${run.length} ${run.length === 1 ? "read" : "reads"}`, bold: true },
    { text: " \xB7 " },
    failed > 0 ? { text: `\u2717 ${failed}`, tone: "fail" } : { text: "\u2713", tone: "ok" }
  ];
  const shown = items.length > READ_STEPS + 1 ? items.slice(0, READ_STEPS) : items;
  const more = items.length - shown.length;
  return [head, ...shown.map((i) => stepOf2(i, columns)), ...more > 0 ? [stepOf2(`+${more} more`, columns)] : []];
}
var sameAs = (left, right) => left.tool === right.tool && describe(left) === describe(right) && left.outcome === right.outcome && left.isErrored === right.isErrored && left.isInterrupted === right.isInterrupted && JSON.stringify(stepLines(left, 200)) === JSON.stringify(stepLines(right, 200));
function groupLines(calls, columns, at = {}) {
  const out = [];
  for (let i = 0; i < calls.length; ) {
    const call = calls[i];
    let j = i + 1;
    if (READ_ONLY.includes(call.tool)) {
      while (j < calls.length && READ_ONLY.includes(calls[j].tool)) j++;
      out.push(...readsLines(calls.slice(i, j), columns, at.cwd));
    } else {
      while (j < calls.length && sameAs(calls[j], call)) j++;
      out.push(...callLine(call, columns, { cwd: at.cwd, times: j - i }));
    }
    i = j;
  }
  return out;
}

// hooks/tools/calls.ts
function rememberCall(calls, id, tool) {
  let call = calls.get(id);
  if (call === void 0) {
    call = {
      facts: { tool, ...NO_FACTS },
      key: tool,
      tool,
      target: "",
      agentId: null,
      isSettled: false,
      outcome: null,
      failureId: null,
      blockedBy: null,
      startedAt: null,
      durationMs: null,
      pendingMs: null
    };
    calls.set(id, call);
    if (calls.size > 100) {
      const oldest = calls.keys().next();
      if (!oldest.done) calls.delete(oldest.value);
    }
  }
  return call;
}
var NO_FACTS = {
  checked: null,
  checkReason: null,
  asked: false,
  failedInTool: false,
  interrupted: false,
  classifierReason: null,
  hookDeny: null,
  result: null,
  aborted: false,
  autoMode: false
};

// hooks/plan/effects.ts
import { atom as atom6, read as read6, update as update6 } from "claude-code";

// hooks/plan/alfredplan.ts
var isWhole = (value) => typeof value === "number" && Number.isInteger(value) && value >= 0;
var STATUSES2 = { todo: "pending", in_progress: "in_progress", blocked: "blocked", done: "done", failed: "failed" };
function taskOf(value) {
  if (!isRecord2(value) || typeof value.id !== "string" || value.id === "" || typeof value.title !== "string") return null;
  const status2 = typeof value.status === "string" && Object.hasOwn(STATUSES2, value.status) ? STATUSES2[value.status] : void 0;
  if (status2 === void 0) return null;
  if (!(value.estimateMin === null || value.estimateMin === void 0 || isWhole(value.estimateMin))) return null;
  return { id: value.id, title: value.title, status: status2, estimateMin: isWhole(value.estimateMin) ? value.estimateMin : null, startedAt: time(value.startedAt), doneAt: time(value.doneAt) };
}
function parseAlfredStatus(text) {
  const value = json(text);
  if (value === null || value.schema !== 1 || typeof value.title !== "string" || value.title === "" || !Array.isArray(value.tasks) || value.tasks.length === 0) return null;
  const steps = value.tasks.map(taskOf);
  if (steps.some((step) => step === null)) return null;
  return {
    title: value.title,
    updatedAt: time(value.updatedAt),
    steps,
    changes: [],
    approvedAt: time(value.approvedAt),
    completedAt: time(value.completedAt)
  };
}
function roundOf2(value) {
  if (!isRecord2(value) || !isWhole(value.round) || typeof value.total !== "number" || !Number.isFinite(value.total)) return null;
  const counts = {};
  if (isRecord2(value.severities)) {
    for (const severity of SEVERITIES) if (isWhole(value.severities[severity])) counts[severity] = value.severities[severity];
  }
  return { round: value.round, at: time(value.at), total: value.total, criteria: {}, findings: [], counts };
}
function parseAlfredScoring(text, ref) {
  const value = json(text);
  if (value === null || value.schema !== 1 || typeof value.scale !== "number" || !(value.scale > 0) || !Array.isArray(value.rounds)) return null;
  const rounds = value.rounds.map(roundOf2);
  if (rounds.some((round) => round === null)) return null;
  const sorted = rounds.sort((first, second) => first.round - second.round);
  const released = value.released ?? null;
  if (released !== null && !sorted.some((round) => round.round === released)) return null;
  const newest = sorted.reduce((latest, round) => round.at !== null && (latest === null || round.at > latest) ? round.at : latest, null);
  const scores = { subject: { kind: "plan", ref }, updatedAt: newest, scale: value.scale, rounds: sorted, released };
  if (released === null && value.status === "withheld") scores.isWithheld = true;
  return scores;
}

// hooks/plan/planlines.ts
var NOTE = "\u270E your note integrated";
var MIN_TITLE_ROOM = 12;
var GLYPH = {
  done: { text: "\u2713", tone: "ok" },
  in_progress: { text: "\u27F3", bold: true },
  pending: { text: "\xB7", tone: "dim" },
  failed: { text: "\u2717", tone: "fail" },
  blocked: { text: "\u2298", tone: "warn" },
  skipped: { text: "\u2013", tone: "dim" }
};
var num2 = (value) => String(Math.round(value * 10) / 10);
var ratioText = (ratio) => ratio >= 0.1 ? ratio.toFixed(1) : ratio.toPrecision(1);
var cut = (text, max) => fitLine(text, Math.max(2, max));
var agentCount = (count2) => `${count2} ${count2 === 1 ? "agent" : "agents"}`;
var hasLeft = (view) => view.total - view.finished > view.unestimated;
var isTasks = (view) => view.isCalibrated && view.rows.every((row2) => row2.step.estimateMin === null);
function planBar(percent) {
  const [filled, empty] = barText(percent);
  return [{ text: filled, tone: "plan" }, { text: empty, tone: "dim" }];
}
function planLine(view, columns) {
  const [full, bare] = planForms(view);
  if (widthOf(full) <= columns) return full;
  const rest = bare.slice(1);
  return [{ text: `${cut(fitLine(view.title, 80), columns - widthOf(rest) - 1)} ` }, ...rest];
}
function planForms(view) {
  const title = fitLine(view.title, 80);
  const rest = view.isFinished ? [...planBar(100), { text: ` done \u2713 in ${minutesText(view.workedMs)}` }] : [
    ...planBar(view.percent),
    { text: ` ${view.finished}/${view.total} \xB7 ` },
    { text: `${view.percent}%`, tone: "plan" },
    { text: ` \xB7 ${minutesText(view.workedMs)}${hasLeft(view) ? ` \xB7 \u2248${minutesText(view.leftMs)} left` : ""}` }
  ];
  const first = view.running[0];
  const step = first === void 0 ? [] : [{ text: ` \u2502 \u25B6 ${fitLine(first.step.title, 80)}` }];
  if (view.running.length > 1) step.push({ text: ` +${view.running.length - 1}`, tone: "dim" });
  const bare = [{ text: `${title} ` }, ...rest];
  return [[...bare, ...step], bare];
}
function planRowParts(view, columns, tail = []) {
  const count2 = [{ text: " " }, ...planBar(view.percent), { text: ` ${view.finished}/${view.total}` }];
  const after = view.isFinished ? widthOf(count2) + widthOf([{ text: " \xB7 done \u2713" }]) : widthOf(count2);
  const keepsTail = tail.length > 0 && columns - widthOf(tail) - after >= 4;
  const body = planBody(view, keepsTail ? columns - widthOf(tail) : columns, count2);
  return keepsTail ? [...body, ...tail] : body;
}
function planBody(view, columns, count2) {
  const title = fitLine(view.title, 80);
  const first = view.running[0];
  const titled = (after) => widthOf([{ text: title }, ...after]) <= columns ? [{ text: title }, ...after] : columns - widthOf(after) >= 4 ? [{ text: cut(title, columns - widthOf(after)) }, ...after] : [{ text: cut(title, Math.max(1, columns)) }];
  if (view.isFinished) {
    const done = [...count2, { text: " \xB7 done " }, { text: "\u2713", tone: "ok" }];
    return columns - widthOf(done) >= 4 ? titled(done) : titled(count2);
  }
  const bare = [{ text: title }, ...count2];
  if (view.isAwaiting) {
    const awaiting = [...bare, { text: " \xB7 awaiting approval", tone: "warn" }];
    if (widthOf(awaiting) <= columns) return awaiting;
  }
  if (first === void 0 || view.isAwaiting) return titled(count2);
  const more = view.running.length > 1 ? [{ text: ` +${view.running.length - 1}`, tone: "dim" }] : [];
  const lead = ` \xB7 \u25B8 ${fitLine(first.step.id, 12)} `;
  const stepTitle = fitLine(first.step.title, 80);
  const full = [...bare, { text: `${lead}${stepTitle}` }, ...more];
  if (widthOf(full) <= columns) return full;
  const room = columns - widthOf(bare) - widthOf([{ text: lead }, ...more]);
  if (room >= 4) return [...bare, { text: `${lead}${cut(stepTitle, room)}` }, ...more];
  return titled(count2);
}
function narrowPlan(view, agents) {
  const first = view.running[0];
  const head = view.isFinished ? { text: `\u2713 done in ${minutesText(view.workedMs)}`, bold: true } : first !== void 0 ? { text: `\u27F3 ${fitLine(first.step.id, 12)} ${minutesText(first.actualMs)}`, bold: true } : { text: `\u27F3 ${view.finished}/${view.total}`, bold: true };
  return agents > 0 ? [head, { text: ` \xB7 ${agentCount(agents)}` }] : [head];
}
var showsLeft = (row2) => row2.step.status === "in_progress" && row2.forecastMs !== null;
function timeOf(row2, withLeft) {
  const step = row2.step;
  const forecast = row2.forecastMs === null ? null : `\u2248${minutesText(row2.forecastMs)}`;
  const time2 = step.status === "done" ? row2.actualMs > 0 ? `done in ${minutesText(row2.actualMs)}` : "done" : step.status === "skipped" ? "skipped" : step.status === "in_progress" || row2.actualMs > 0 ? `${minutesText(row2.actualMs)}${forecast === null ? "" : ` of ${forecast}`}` : forecast ?? "";
  const shared = row2.isShared && time2 !== "" ? `${time2} shared` : time2;
  if (!withLeft || row2.forecastMs === null || step.status !== "in_progress") return { time: shared, over: "" };
  if (row2.actualMs > row2.forecastMs) return { time: `${shared} \xB7 `, over: `over by ${minutesText(row2.actualMs - row2.forecastMs)}` };
  return { time: `${shared} \xB7 \u2248${minutesText(row2.forecastMs - row2.actualMs)} left`, over: "" };
}
function stepRows(rows, indent, withEstimate, columns, withLeft = true) {
  const parts = rows.map((row2) => timeOf(row2, withLeft));
  const times2 = parts.map((part) => part.time + part.over);
  const timeWidth = Math.max(0, ...times2.map((text) => text.length));
  const ests = rows.map((row2) => withEstimate && row2.step.estimateMin !== null ? `est ${minutesText(row2.step.estimateMin * MINUTE_MS)}` : "");
  const rights = rows.map((_, i) => ests[i] === "" ? times2[i] ?? "" : `${(times2[i] ?? "").padEnd(timeWidth)}   ${ests[i] ?? ""}`);
  const rightWidth = Math.max(0, ...rights.map((text) => text.length));
  const natural = rows.map((row2) => `${fitLine(row2.step.id, 12)} ${fitLine(row2.step.title, 60)}`.length + (row2.notes.length > 0 ? NOTE.length + 3 : 0));
  const roomBeforeClamp = columns - indent.length - 2 - (rightWidth > 0 ? rightWidth + 3 : 0);
  if (withLeft && roomBeforeClamp < MIN_TITLE_ROOM && rows.some(showsLeft)) return stepRows(rows, indent, withEstimate, columns, false);
  const room = Math.max(MIN_TITLE_ROOM, roomBeforeClamp);
  const isTight = Math.max(0, ...natural) > room;
  const mark = isTight ? "\u270E" : NOTE;
  const lefts = rows.map((row2) => {
    const id = fitLine(row2.step.id, 12);
    const marked = row2.notes.length > 0 ? mark.length + (isTight ? 1 : 3) : 0;
    return `${id} ${isTight ? cut(fitLine(row2.step.title, 60), room - id.length - 1 - marked) : fitLine(row2.step.title, 60)}`;
  });
  const widths = rows.map((row2, i) => (lefts[i] ?? "").length + (row2.notes.length > 0 ? mark.length + (isTight ? 1 : 3) : 0));
  const leftWidth = Math.max(0, ...widths);
  const out = [];
  rows.forEach((row2, i) => {
    const line = [{ text: indent }, GLYPH[row2.step.status], { text: ` ${lefts[i] ?? ""}` }];
    if (row2.notes.length > 0) line.push({ text: isTight ? " " : "   " }, { text: mark, tone: "plan" });
    const gap = leftWidth - (widths[i] ?? 0) + 3;
    const { time: time2, over } = parts[i] ?? { time: "", over: "" };
    const est = ests[i] ?? "";
    const timeSegs = () => over === "" ? [{ text: time2, width: timeWidth }] : [{ text: time2 }, { text: over, tone: "warn" }, { text: " ".repeat(timeWidth - time2.length - over.length) }];
    if (est !== "") {
      line.push({ text: " ".repeat(gap) });
      if (timeWidth > 0) line.push(...timeSegs());
      line.push({ text: `   ${est}` });
    } else if (time2 !== "") line.push({ text: " ".repeat(gap) }, ...over === "" ? [{ text: time2 }] : [{ text: time2 }, { text: over, tone: "warn" }]);
    out.push(line);
    if (withEstimate) for (const note of row2.notes) out.push([{ text: `${indent}     '${fitLine(note, 200)}'` }]);
  });
  return out;
}
function planSection(view, columns) {
  const head = [{ text: "PLAN", bold: true, tone: "plan" }, { text: `   ${fitLine(view.title, 60)} \xB7 ${view.finished}/${view.total}` }];
  if (view.isFinished) head.push({ text: ` \xB7 done in ${minutesText(view.workedMs)}` });
  else if (hasLeft(view)) head.push({ text: ` \xB7 \u2248${minutesText(view.leftMs)} left of \u2248${minutesText(view.totalMs)}` });
  const shown = [view.lastFinished, ...view.running, view.next].filter((row2, i, all) => row2 !== null && all.indexOf(row2) === i);
  return [head, ...stepRows(shown, "  ", false, columns)];
}
function deltaSegs(delta) {
  if (delta === null) return [];
  if (delta > 0) return [{ text: ` \u25B2${num2(delta)}`, tone: "ok" }];
  return delta < 0 ? [{ text: ` \u25BC${num2(-delta)}`, tone: "fail" }] : [{ text: " =", tone: "dim" }];
}
var arrow = (delta) => delta > 0 ? { text: " \u25B2", tone: "ok" } : delta < 0 ? { text: " \u25BC", tone: "fail" } : { text: " =", tone: "dim" };
function scoreSeg(scoresView2, level2 = null) {
  const total = scoresView2.shown.total;
  const score = level2 === null ? { text: `score ${num2(total)}` } : { text: `score ${num2(total)}`, tone: total * 100 / scoresView2.scale >= level2 ? "ok" : "warn" };
  return [score, ...scoresView2.isGrading ? [{ text: " grading", tone: "dim" }] : scoresView2.isWithheld === true ? [{ text: " withheld", tone: "dim" }] : [], ...deltaSegs(scoresView2.delta)];
}
function scoresLabel(name, scores) {
  const last = scores.rounds[scores.rounds.length - 1];
  return `${name} (${scores.subject.kind})${last === void 0 ? "" : ` R${last.round} ${num2(last.total)}`}`;
}
var findingText = (finding) => `${finding.id === null ? "" : `${fitLine(finding.id, 12)} `}${fitLine(finding.text, 80)}${finding.by === null ? "" : ` (${fitLine(finding.by, 12)})`}`;
function findingRows(label, texts) {
  return texts.map((text, i) => [{ text: `  ${i === 0 ? label : " ".repeat(label.length)}  ${text}` }]);
}
function scoreLines(scoresView2) {
  const out = [[
    { text: "Scores", bold: true },
    { text: `   ${scoresView2.totals.map((point) => `R${point.round} ${num2(point.total)}`).join(" \u2192 ")}` },
    ...deltaSegs(scoresView2.delta),
    { text: `   (scale ${num2(scoresView2.scale)})`, tone: "dim" }
  ]];
  if (scoresView2.criteria.length > 0) {
    const line = [];
    for (const criterion of scoresView2.criteria) {
      line.push({ text: `${line.length === 0 ? "  " : "   "}${criterion.name} ` });
      if (scoresView2.delta === null) line.push({ text: num2(criterion.last) });
      else if (criterion.prev === null) line.push({ text: `${num2(criterion.last)} new`, tone: "dim" });
      else line.push({ text: `${num2(criterion.prev)}\u2192${num2(criterion.last)}` }, arrow(criterion.last - criterion.prev));
    }
    out.push(line);
  }
  const count2 = (severityRow) => scoresView2.delta === null ? `${severityRow.severity} ${severityRow.last}` : `${severityRow.severity} ${severityRow.prev}\u2192${severityRow.last}`;
  if (scoresView2.severities.length > 0) out.push([{ text: `  ${scoresView2.severities.map(count2).join("   ")}` }]);
  if (scoresView2.hasStatus) {
    out.push(...findingRows("fixed:", scoresView2.fixed.map(findingText)), ...findingRows("improved:", scoresView2.improved.map(findingText)));
  }
  const open = scoresView2.open.slice(0, 3).map(findingText);
  if (scoresView2.open.length > 3) open.push(`+${scoresView2.open.length - 3} more`);
  out.push(...findingRows("open:", open));
  return out;
}
function planHeader(view, columns) {
  const forms = [headerOf(view, true, true), headerOf(view, false, true), headerOf(view, false, false)];
  return forms.find((form) => widthOf(form) <= columns) ?? forms[forms.length - 1] ?? [];
}
function headerOf(view, hasWorked, hasEst) {
  const head = [{ text: "Plan", bold: true, tone: "plan" }, { text: ` \xB7 ${fitLine(view.title, 60)}`, bold: true }, { text: `   ${view.finished}/${view.total}` }];
  const isBare = isTasks(view) && view.meanDone === null;
  const est = view.estMs === null || !hasEst ? "" : ` \xB7 est ${minutesText(view.estMs)}`;
  const worked = hasWorked ? ` \xB7 ${minutesText(view.workedMs)} worked` : "";
  if (view.isFinished) head.push({ text: `${est} \xB7 done in ${minutesText(view.workedMs)}` });
  else if (hasLeft(view)) {
    head.push({ text: `${est}${worked} \xB7 \u2248${minutesText(view.totalMs)} total \xB7 \u2248${minutesText(view.leftMs)} left` });
    if (view.meanDone !== null) head.push({ text: ` (mean of ${view.meanDone} done)`, tone: "dim" });
    else if (!isTasks(view)) head.push(view.isCalibrated ? { text: ` (\xD7${ratioText(view.ratio)})` } : { text: " (uncalibrated)", tone: "dim" });
  } else if (!isBare) head.push({ text: `${est}${worked}` });
  if (!isTasks(view) && view.unestimated > 0) head.push({ text: ` \xB7 ${view.unestimated} without an estimate`, tone: "dim" });
  return head;
}
function planLines(view, scoresView2, options, plansDir) {
  const out = [];
  const empty = plansDir === null ? `No task list this session - ${NO_PLAN_FILES_READ}` : `No plan file in ${plansDir}/, and no task list this session.`;
  if (view === null) out.push([{ text: empty, tone: "dim" }]);
  else {
    out.push(planHeader(view, options.columns));
    if (options.invalid) out.push([{ text: "plan file invalid: showing the last good read", tone: "warn" }]);
    out.push(...stepRows(view.rows, "", true, options.columns));
    for (const note of view.planNotes) out.push([{ text: "\u270E ", tone: "plan" }, { text: `'${fitLine(note, 200)}'` }]);
    if (view.overheadMs > 0) out.push([{ text: `Overhead  ${minutesText(view.overheadMs)}` }]);
  }
  if (scoresView2 !== null) out.push(...scoreLines(scoresView2));
  for (const label of options.otherScores.slice(0, 3)) out.push([{ text: label, tone: "dim" }]);
  if (view !== null && options.updatedAt !== null) {
    out.push([{ text: `last update ${minutesText(Math.max(0, options.now - options.updatedAt))} ago`, tone: view.staleMs === null ? "dim" : "warn" }]);
  }
  if (options.others.length > 0) out.push([{ text: `Other plans: ${options.others.join(", ")}   /inspect plan <name>`, tone: "dim" }]);
  return out;
}

// hooks/stack/effects.ts
import { atom as atom5, read as read5, update as update5 } from "claude-code";

// hooks/stack/constants.ts
var MAX_TOKENS = 1e7;
var MIN_WINDOW = 1e3;
var REREAD_AFTER_START_OVER_MS = 2e3;
var STACK_TOASTS = {
  filled: "Alfred Code's resume prompt filled - Enter in the prompt box sends it",
  notEmpty: "Prompt not empty: clear it, then press f to fill Alfred Code's resume prompt",
  dialog: "A dialog holds the keys: close it, then press f again",
  noBox: "No prompt box here to fill",
  notFilled: "Alfred Code's resume prompt was not filled",
  unanswered: "The app did not answer in time: press f again",
  gone: "Alfred Code has no resume prompt now"
};
var FILL_REFUSALS = /* @__PURE__ */ new Map([
  ["dialog", STACK_TOASTS.dialog],
  ["no_composer", STACK_TOASTS.noBox],
  ["unanswered", STACK_TOASTS.unanswered]
]);

// hooks/kit/constants.ts
var KIT_FILE = ".claude/kit/settings.json";
var KIT_FILE_MAX_CHARS = 16384;
var KIT_HOOK_EVENT = "UserPromptSubmit";
var WHOLE_NUMBER = /^\d+$/;
var KIT_ON = "on";
var KIT_OFF = "off";
var PASS_SCORE_MIN = 1;
var PASS_SCORE_MAX = 100;
var SCORING_COUNT_MIN = 1;
var SCORING_COUNT_MAX = 10;
var SCORING_END = { rounds: "rounds", level: "level" };
var KIT_NAMES = {
  autoRun: "autoRun",
  scoring: "scoring",
  passScore: "passScore",
  scoringEnd: "scoringEnd",
  scoringRounds: "scoringRounds",
  scoringStall: "scoringStall"
};
var KIT_OLD_NAMES = {
  autoRun: "auto_run",
  passScore: "pass_score",
  planModel: "plan_model",
  auditModel: "audit_model",
  reviewModel: "review_model",
  implementModel: "implement_model",
  searchModel: "search_model"
};
var KIT_SWITCH_NAMES = [KIT_NAMES.autoRun, KIT_NAMES.scoring];
var KIT_MODEL_NAMES = ["sonnet", "opus", "haiku", "fable"];
var KIT_MODEL_ROLES = [
  ["plan", "planModel"],
  ["audit", "auditModel"],
  ["review", "reviewModel"],
  ["implement", "implementModel"],
  ["search", "searchModel"]
];
var KIT_SECTION_HEAD = "CLAUDE-KIT";
var KIT_SETTING_ROWS = [["auto-run", KIT_NAMES.autoRun], ["scoring", KIT_NAMES.scoring]];
var KIT_SCORING_ROUNDS = 3;
var KIT_SCORING_STALL = 3;
var SCORING_END_WORDS = { rounds: "rounds", infinity: "\u221E", stall: "stall" };

// hooks/stack/stack.ts
var NO_FILE = "no status file for this session";
var UNREADABLE = "unreadable";
var CONTEXTS = ["fresh-session", "compact", "off"];
var CONTROL = /[\u0000-\u001f\u007f-\u009f]/;
var PROMPT_CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/;
var isWhole2 = (value, min, max) => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
var fullContextRule = (value) => CONTEXTS.find((context) => context === value) ?? "bad";
var modelRule = (value) => value === null || typeof value === "string" && value.length >= 1 && value.length <= 100 && !CONTROL.test(value) ? value : "bad";
var windowRule = (value) => value === null || isWhole2(value, MIN_WINDOW, MAX_TOKENS) ? value : "bad";
var autoRunRule = (value) => typeof value === "boolean" ? value : "bad";
var scorerRule = (value) => {
  if (value === null) return null;
  if (!isRecord2(value) || typeof value.on !== "boolean" || !isWhole2(value.level, 1, 100) || !isWhole2(value.rounds, 1, 10)) return "bad";
  const isLevel = value.end === SCORING_END.level && isWhole2(value.stall, SCORING_COUNT_MIN, SCORING_COUNT_MAX);
  return { on: value.on, level: value.level, rounds: value.rounds, end: isLevel ? SCORING_END.level : SCORING_END.rounds, stall: isLevel ? value.stall : null };
};
var autoCompactRule = (value) => {
  if (value === null) return null;
  if (!isRecord2(value) || typeof value.on !== "boolean" || !(value.at === null || isWhole2(value.at, 1, MAX_TOKENS))) return "bad";
  return { on: value.on, at: value.at };
};
var planRule = (value) => {
  if (value === null) return null;
  if (typeof value !== "string" || value.length > 300 || CONTROL.test(value) || value.includes("\\") || /^[A-Za-z]:/.test(value)) return "bad";
  const segs = value.replace(/\/$/, "").split("/");
  return segs.every((segment) => segment !== "" && segment !== "." && segment !== "..") ? segs.join("/") : "bad";
};
var promptRule = (value) => value === null || typeof value === "string" && value.length >= 1 && value.length <= 1e3 && !PROMPT_CONTROL.test(value) ? value : "bad";
function parseStack(text, session) {
  const status2 = parseStatus(text, session);
  if (status2.state === "ignored") return { state: "ignored", reason: status2.reason ?? "not JSON" };
  const value = JSON.parse(text);
  const ignored = [];
  const field = (name, rule) => {
    if (!(name in value) || value[name] === void 0) return null;
    const got = rule(value[name]);
    if (got !== "bad") return got;
    ignored.push(name);
    return null;
  };
  const fullContext = field("fullContext", fullContextRule);
  const model = field("model", modelRule);
  const window = field("window", windowRule);
  const resumeAt = field("resumeAt", (value2) => value2 === null || isWhole2(value2, MIN_WINDOW, (window ?? MAX_TOKENS) - 1) ? value2 : "bad");
  const noOffer = value.resumeAt === null;
  const autoRun = field("autoRun", autoRunRule);
  const scorer = field("scorer", scorerRule);
  const autoCompact = field("autoCompact", autoCompactRule);
  const plan = field("plan", planRule);
  const prompt = field("handoffPrompt", promptRule);
  const parsed = typeof value.updatedAt === "string" ? Date.parse(value.updatedAt) : NaN;
  return {
    state: "used",
    fields: { fullContext, model, window, resumeAt, hasNoOffer: noOffer, autoRun, scorer, autoCompact, plan, updatedAt: Number.isNaN(parsed) ? null : parsed, ignoredFields: ignored },
    prompt
  };
}
var bareModel = (model) => model.toLowerCase().replace(/\[[^\]]*\]$/, "");
function modelsAgree(left, right) {
  return left === null || right === null || bareModel(left) === bareModel(right);
}
function runwayOf(stack, usage, sessionModel) {
  if (stack.state !== "used" || stack.fullContext !== "fresh-session" || stack.resumeAt === null || usage.contextTokens === null) return null;
  if (!modelsAgree(stack.model, sessionModel)) return null;
  return { percent: Math.floor(usage.contextTokens * 100 / stack.resumeAt), resumeAt: stack.resumeAt, at: usage.contextWindow === null ? null : Math.round(stack.resumeAt * 100 / usage.contextWindow) };
}
var thousands = (at) => `${Math.round(at / 1e3)}k`;
var HEAD = [{ text: "ALFRED CODE", bold: true, tone: "handoff" }];
var FILL = { button: { key: "stack-fill", label: "fill prompt", hotkey: "f", tone: "handoff", plain: true } };
var BESIDE = "resume: ".length + 2 + "f: fill prompt".length;
function contextLine(stack, runway) {
  if (stack.fullContext === "compact") return "compacts where Claude Code compacts";
  if (stack.fullContext === "off") return "full context: off \xB7 Handoff runs";
  if (stack.fullContext === null) return null;
  if (stack.hasNoOffer) return "fresh session: no offer at this window";
  if (stack.resumeAt === null) return "fresh session offered";
  const of = stack.window === null ? "" : ` of ${tokensText(stack.window)}`;
  return `fresh session offered from ${tokensText(stack.resumeAt)}${of}${runway === null ? "" : ` \xB7 ctx ${runway.percent}% of it`}`;
}
function scoringDetail(scorer) {
  if (scorer.end === SCORING_END.level) return `level ${scorer.level}, ${SCORING_END_WORDS.infinity}, ${SCORING_END_WORDS.stall} ${scorer.stall}`;
  return `level ${scorer.level}, ${scorer.rounds} round${scorer.rounds === 1 ? "" : "s"}`;
}
function modesLine(stack) {
  const scorer = stack.scorer === null ? null : stack.scorer.on ? `scoring on (${scoringDetail(stack.scorer)})` : "scoring off";
  const compact = stack.autoCompact === null ? null : !stack.autoCompact.on ? "auto-compact off" : stack.autoCompact.at === null ? "auto-compact on" : `auto-compact on (at ${thousands(stack.autoCompact.at)})`;
  const parts = [stack.autoRun === null ? null : `auto-run ${stack.autoRun ? "on" : "off"}`, compact, scorer].filter((part) => part !== null);
  return parts.length === 0 ? null : parts.join(" \xB7 ");
}
function stackLines(stack, opts) {
  if (stack.state === "none") return [HEAD, [{ text: `Alfred Code: ${NO_FILE}`, tone: "dim" }]];
  if (stack.state === "ignored") return [HEAD, [{ text: `Alfred Code status file not used: ${stack.reason ?? "unknown"}`, tone: "dim" }]];
  const out = [HEAD];
  const context = contextLine(stack, opts.runway);
  if (context !== null) out.push([{ text: context }]);
  const modes = modesLine(stack);
  if (modes !== null) out.push([{ text: modes }]);
  if (stack.model !== null) {
    const row2 = [{ text: `model ${stack.model}` }];
    if (!modelsAgree(stack.model, opts.sessionModel)) row2.push({ text: ` \xB7 this session runs ${opts.sessionModel ?? ""}: runway not used`, tone: "warn" });
    out.push(row2);
  }
  if (fillReady(stack, opts.prompt)) {
    out.push([{ text: `resume: ${fitLine(opts.prompt, Math.max(1, opts.columns - BESIDE))}  ` }, FILL]);
  }
  const written = stack.updatedAt === null ? "" : ` \xB7 written ${clockText(stack.updatedAt)}`;
  const ignored = stack.ignoredFields.length === 0 ? "" : ` \xB7 ignored: ${stack.ignoredFields.join(", ")}`;
  out.push([{ text: `read ${stack.readAt === null ? "\u2013" : clockText(stack.readAt)}${written}${ignored}`, tone: "dim" }]);
  return out;
}
function fillReady(stack, prompt) {
  return prompt !== null && stack.state === "used" && (stack.fullContext === "fresh-session" || stack.fullContext === "compact");
}
function fillToast(result) {
  if (result.isFilled) return STACK_TOASTS.filled;
  return (result.refusal === void 0 ? void 0 : FILL_REFUSALS.get(result.refusal)) ?? STACK_TOASTS.notFilled;
}

// hooks/stack/effects.ts
var INITIAL_STACK = {
  state: "none",
  reason: null,
  fullContext: null,
  model: null,
  window: null,
  resumeAt: null,
  hasNoOffer: false,
  autoRun: null,
  scorer: null,
  autoCompact: null,
  plan: null,
  hasPrompt: false,
  updatedAt: null,
  readAt: null,
  ignoredFields: []
};
var stackAtom = atom5({ plugin: "alfred-mods", key: "stack" }, INITIAL_STACK, { shape: "stack-4" });
function readStack($) {
  return read5($, stackAtom);
}
function updateStack($, change) {
  return update5($, stackAtom, change);
}
function resetStack($) {
  return update5($, stackAtom, () => INITIAL_STACK);
}
var stackMemory = {
  prompt: null,
  last: null,
  keepUntil: 0,
  reading: Promise.resolve(false),
  reread: null,
  // The project root `$.session.root()` gave at session.start, which a root that moves mid-session leaves behind
  startRoot: null
};
async function readScoreLevel($) {
  const stack = await readStack($);
  return stack.state === "used" && stack.scorer !== null && stack.scorer.on ? stack.scorer.level : null;
}
async function rememberStartRoot($) {
  stackMemory.startRoot = await $.session.root().catch(() => null);
}
function readStatusFile($, keep, after) {
  const next = stackMemory.reading.then(() => readStatusFileNow($, keep, after));
  stackMemory.reading = next.catch(() => false);
  return next;
}
async function readStatusFileNow($, keep, after) {
  const id = await $.session.id();
  const root = await $.session.root().catch(() => null);
  const now = await $.clock.now();
  const inWindow = keep || now < stackMemory.keepUntil;
  let exists = false;
  let text = null;
  for (const path of statusPaths(id, { root, startRoot: stackMemory.startRoot })) {
    try {
      if (!await $.fs.exists(path)) continue;
    } catch {
      continue;
    }
    exists = true;
    text = await $.fs.read(path).catch(() => null);
    break;
  }
  await writeStackFrom($, { exists, text, id, now, inWindow });
  await after({ exists, text, id, inWindow });
  return exists;
}
async function writeStackFrom($, reading) {
  if (!reading.exists && reading.inWindow) {
    const last = stackMemory.last;
    if (last !== null) await updateStack($, (stored) => JSON.stringify(stored) === JSON.stringify(last) ? stored : last);
    return;
  }
  const parsed = reading.text === null ? null : parseStack(reading.text, reading.id);
  const base = { ...INITIAL_STACK, readAt: reading.now };
  const next = !reading.exists ? { ...base, reason: NO_FILE } : parsed === null ? { ...base, state: "ignored", reason: UNREADABLE } : parsed.state === "ignored" ? { ...base, state: "ignored", reason: parsed.reason } : { ...base, ...parsed.fields, state: "used", hasPrompt: parsed.prompt !== null };
  stackMemory.prompt = parsed?.state === "used" ? parsed.prompt : null;
  stackMemory.last = next;
  await updateStack($, (stack) => JSON.stringify(stack) === JSON.stringify(next) ? stack : next);
}
async function fillStackPrompt($) {
  const text = stackMemory.prompt;
  if (!fillReady(await readStack($), text)) return STACK_TOASTS.gone;
  if ((await $.prompt.read()).text.trim() !== "") return STACK_TOASTS.notEmpty;
  return fillToast(await $.prompt.fill({ text }));
}
function stackPrompt() {
  return stackMemory.prompt;
}
function openKeepWindow(until) {
  stackMemory.keepUntil = until;
  stackMemory.reread?.cancel();
  stackMemory.reread = null;
}
async function readStatusAfterStartOver($, after, reread = after) {
  if (!await readStatusFile($, true, after)) {
    stackMemory.reread = $.clock.after(REREAD_AFTER_START_OVER_MS, () => {
      stackMemory.reread = null;
      readStatusFile($, false, reread).catch(() => void 0);
    });
  }
}
async function readStatusAfterPrompt($, running, after) {
  const result = await running;
  readStatusFile($, false, after).catch(() => void 0);
  return result;
}

// hooks/plan/moved.ts
function standInMtime(moved, listedMs, listedSize) {
  if (moved === void 0) return null;
  return listedMs === moved.copyMtimeMs && listedSize === moved.copySize ? moved.mtimeMs : null;
}

// hooks/planfiles/effects.ts
async function readWatched($, path, name, entry, had, parse) {
  const { mtimeMs, size } = entry;
  if (had !== void 0 && !had.isInvalid && had.path === path && had.mtimeMs === mtimeMs && had.size === size) return had;
  let value = null;
  if (size <= MAX_PLAN_BYTES) {
    try {
      value = parse(await $.fs.read(path));
    } catch {
      value = null;
    }
  }
  return value === null ? { name, mtimeMs, size, value: had?.value ?? null, isInvalid: true, path } : { name, mtimeMs, size, value, isInvalid: false, path };
}
var movedFiles = /* @__PURE__ */ new Map();
function noteMovedFiles(moves) {
  for (const move of moves) movedFiles.set(move.path, move);
}
function originalMtime(path, listedMs, listedSize) {
  return standInMtime(movedFiles.get(path), listedMs, listedSize) ?? listedMs;
}
function effectiveMtime(path, listedMs, listedSize) {
  const standIn = standInMtime(movedFiles.get(path), listedMs, listedSize);
  if (standIn !== null) return standIn;
  movedFiles.delete(path);
  return listedMs;
}
async function listJsonFolder($, dir) {
  try {
    return (await $.fs.list(dir)).filter((entry) => entry.kind === "file" && entry.name.endsWith(".json")).map((entry) => {
      const path = `${dir}/${entry.name}`;
      return { name: entry.name.slice(0, -".json".length), mtimeMs: effectiveMtime(path, entry.mtimeMs, entry.size), size: entry.size, path };
    });
  } catch {
    return [];
  }
}
async function readJsonFolders($, dirs, known, parse) {
  const byFolder = [];
  for (const dir of dirs) byFolder.push(await listJsonFolder($, dir));
  const out = [];
  for (const candidates of candidatesByName(byFolder)) {
    let first = null;
    for (const candidate of candidates) {
      const read19 = await readWatched($, candidate.path, candidate.name, candidate, known.find((knownFile) => knownFile.path === candidate.path), parse);
      first ??= read19;
      if (!read19.isInvalid || read19.value !== null) {
        first = read19;
        break;
      }
    }
    if (first !== null) out.push(first);
  }
  return out;
}
async function readAlfredFolder($, folder, known, parsePlan2, parseScores2) {
  let entries;
  try {
    entries = await $.fs.list(folder);
  } catch {
    return { name: folderName(folder), plan: null, scores: null };
  }
  return readAlfredFiles($, folder, entries, known, parsePlan2, parseScores2);
}
var folderName = (folder) => folder.slice(folder.lastIndexOf("/") + 1);
async function readAlfredFiles($, folder, entries, known, parsePlan2, parseScores2) {
  const name = folderName(folder);
  async function one(file, had, parse) {
    const entry = entries.find((listed) => listed.kind === "file" && listed.name === file);
    return entry === void 0 ? null : readWatched($, `${folder}/${file}`, name, entry, had, parse);
  }
  return {
    name,
    plan: await one(ALFRED_STATUS_FILE, known.plan, parsePlan2),
    scores: await one(ALFRED_SCORING_FILE, known.scores, (text) => parseScores2(text, name))
  };
}
async function readEveryAlfredPlan($, before) {
  let folders;
  try {
    folders = (await $.fs.list(ALFRED_PLANS_DIR)).filter((entry) => entry.kind === "dir").map((entry) => `${ALFRED_PLANS_DIR}/${entry.name}`);
  } catch {
    return { plans: [], scores: [] };
  }
  const listed = [];
  for (const folder of folders) {
    const entries = await $.fs.list(folder).catch(() => []);
    const status2 = entries.find((entry) => entry.kind === "file" && entry.name === ALFRED_STATUS_FILE);
    if (status2 !== void 0) listed.push({ folder, entries, writtenMs: status2.mtimeMs });
  }
  const plans = [];
  const scores = [];
  for (const { folder, entries } of listed.sort((first, second) => second.writtenMs - first.writtenMs).slice(0, ALFRED_PLANS_READ)) {
    const read19 = await readAlfredFiles($, folder, entries, {
      plan: before.planFiles.find((file) => file.path === `${folder}/${ALFRED_STATUS_FILE}`),
      scores: before.scoreFiles.find((file) => file.path === `${folder}/${ALFRED_SCORING_FILE}`)
    }, parseAlfredStatus, parseAlfredScoring);
    if (read19.plan !== null) plans.push({ ...read19.plan, isNamed: false });
    if (read19.scores !== null) scores.push(read19.scores);
  }
  return { plans, scores };
}

// hooks/plan/effects.ts
var INITIAL_PLANS = { planFiles: [], scoreFiles: [], stepTimes: {}, overheadMs: {}, finishedAt: {}, toastedKeys: [], watchedSince: null, alfredFolder: null };
var plansAtom = atom6({ plugin: "alfred-mods", key: "plans" }, INITIAL_PLANS, { shape: "plans-3" });
function readPlans($) {
  return read6($, plansAtom);
}
function updatePlans($, change) {
  return update6($, plansAtom, change);
}
function resetPlans($) {
  return update6($, plansAtom, () => INITIAL_PLANS);
}
var INITIAL_CREDIT = { slices: {}, sessionTimes: {} };
var creditAtom = atom6({ plugin: "alfred-mods", key: "credit" }, INITIAL_CREDIT, { shape: "credit-2" });
function readCredit($) {
  return read6($, creditAtom);
}
function updateCredit($, change) {
  return update6($, creditAtom, change);
}
function resetCredit($) {
  return update6($, creditAtom, () => INITIAL_CREDIT);
}
var INITIAL_TASKS = [];
var tasksAtom = atom6({ plugin: "alfred-mods", key: "tasks" }, INITIAL_TASKS, { shape: "tasks-2" });
function readTasks($) {
  return read6($, tasksAtom);
}
function updateTasks($, change) {
  return update6($, tasksAtom, change);
}
function resetTasks($) {
  return update6($, tasksAtom, () => INITIAL_TASKS);
}
async function readStoredTimes($) {
  const entries = {};
  for (const key2 of await $.store.keys()) {
    if (key2.startsWith("step:") || key2.startsWith("overhead:")) entries[key2] = await $.store.get(key2);
  }
  return entries;
}
async function pruneStoredTimes($, now) {
  for (const key2 of staleKeys2(await readStoredTimes($), now)) await $.store.delete(key2);
}
async function planTimesOf($, files) {
  const entries = { ...await readStoredTimes($), ...(await readCredit($)).sessionTimes };
  const times2 = {};
  const overhead = {};
  for (const file of files) {
    const sum = sumTimes(entries, file.name);
    times2[file.name] = sum.times;
    overhead[file.name] = sum.overhead;
  }
  return { stepTimes: times2, overheadMs: overhead };
}
async function closeLoopSlices($, pending, loops, now, reopen, given) {
  const credit = await readCredit($);
  const open = Object.keys(credit.slices).filter((loop) => loops === null || loops.includes(loop));
  if (open.length === 0) return;
  const plans = given ?? await readPlans($);
  const rows = await readAgents($);
  const shown = creditedPlan(plans, (await readView($)).pinnedPlan, (await readTasks($)).length > 0);
  const closes = await closeTargetsOf($, credit, open, plans, shown);
  let spans2 = {};
  const after = await updateCredit($, (cur) => {
    const closed = closeSlices(cur, closes, now, reopen);
    spans2 = closed.spans;
    return closed.credit;
  });
  const taskMs = shown === "tasks" ? taskListMs(spans2, rows.map((row2) => row2.id)) : 0;
  if (taskMs > 0 && (await readTasks($)).some((task) => task.status === "in_progress")) await updateTasks($, (list) => [...creditRunningTasks(list, taskMs)]);
  const keys = [...new Set(closes.flatMap((close) => close.keys))];
  for (const key2 of keys) {
    const step = after.sessionTimes[key2];
    if (step === void 0) continue;
    const stored = storedTimeOf(key2, step, now);
    pending.timeWrites = pending.timeWrites.then(() => $.store.set(key2, stored)).catch(() => void 0);
  }
  await pending.timeWrites;
  if (keys.length === 0) return;
  const files = (await readPlans($)).planFiles;
  const sums = await planTimesOf($, files);
  await updatePlans($, (plans2) => ({ ...plans2, ...sums }));
}
async function closeTargetsOf($, credit, loops, plans, shown) {
  const rows = await readAgents($);
  const session = await $.session.id();
  return loops.map((loop) => {
    const row2 = rows.find((agent) => agent.id === loop);
    const lines = loop === "main" ? null : row2 === void 0 ? void 0 : { plan: row2.plan, task: row2.task };
    const slice = credit.slices[loop] ?? { openedAt: 0, waitMs: 0, namedSteps: [] };
    return closeTargetOf(loop, slice, lines, plans.planFiles, plans.watchedSince, shown === "tasks" ? null : shown, session);
  });
}
async function liveStepTimes($, plans, shown, now) {
  const credit = await readCredit($);
  const loops = Object.keys(credit.slices);
  if (loops.length === 0 || shown === null) return { steps: {}, overhead: 0 };
  if (shown === "tasks") {
    const rows = await readAgents($);
    const ms = taskListMs(Object.fromEntries(loops.map((loop) => [loop, sliceMs(credit.slices[loop] ?? { openedAt: now, waitMs: 0, namedSteps: [] }, now)])), rows.map((row2) => row2.id));
    const running = (await readTasks($)).filter((task) => task.status === "in_progress");
    return { steps: Object.fromEntries(running.map((task) => [task.id, ms / running.length])), overhead: 0 };
  }
  const spans2 = liveSpans(credit, await closeTargetsOf($, credit, loops, plans, shown), now);
  return shownStepTimes(shown, spans2, await $.session.id());
}
async function readPlanDrawing($, now) {
  const plans = await readPlans($);
  const items = await readTasks($);
  const pinned = (await readView($)).pinnedPlan;
  const shown = shownPlan(plans, pinned, items.length > 0);
  const credited = creditedPlan(plans, pinned, items.length > 0);
  const tab = await planViewOf($, plans, items, shown, now);
  const band = credited === shown ? tab : await planViewOf($, plans, items, credited, now);
  const nameOf2 = (choice) => choice === null || choice === "tasks" ? null : choice.name;
  const name = nameOf2(shown);
  const scored = plans.scoreFiles.filter((file) => file.value !== null).sort((first, second) => second.mtimeMs - first.mtimeMs);
  const ownOf = (ref) => ref === null ? void 0 : scored.find((file) => file.value.subject.kind === "plan" && file.value.subject.ref === ref);
  const full = name === null ? scored[0] : ownOf(name);
  const own = ownOf(nameOf2(credited));
  const newest = own ?? scored[0];
  return {
    shown: tab.view,
    band: band.isRunning ? band.view : null,
    invalid: shown !== null && shown !== "tasks" && shown.isInvalid,
    scores: full === void 0 ? null : scoresView(full.value),
    score: newest === void 0 ? null : scoresView(newest.value),
    isPlanScore: own !== void 0,
    others: plans.planFiles.filter((planFile) => planFile.name !== name).map((file) => file.value === null ? `${file.name} (invalid)` : file.name).sort(),
    otherScores: scored.filter((scoreFile) => scoreFile !== full).slice(0, 3).map((scoreFile) => scoresLabel(scoreFile.name, scoreFile.value)),
    updatedAt: shown === null || shown === "tasks" ? null : shown.value?.updatedAt ?? null
  };
}
async function planViewOf($, plans, items, choice, now) {
  const live = await liveStepTimes($, plans, choice, now);
  if (choice === "tasks") {
    return { view: taskView(items, live.steps), isRunning: items.some((item) => item.status !== "completed") && items.some((task) => task.status !== "pending") };
  }
  if (choice === null || choice.value === null) return { view: null, isRunning: false };
  const doneAt = plans.finishedAt[choice.name];
  const view = planView(choice.value, plans.stepTimes[choice.name] ?? {}, (plans.overheadMs[choice.name] ?? 0) + live.overhead, live.steps, now);
  const isNamed = plans.alfredFolder !== null && plans.alfredFolder !== void 0 && plans.alfredFolder.name === choice.name && !view.isFinished;
  return { view, isRunning: isNamed || isPlanRunning(choice, plans.watchedSince) || doneAt !== void 0 && now - doneAt < FINISH_SHOWN_MS };
}
async function openLoopSlice($, loop, now) {
  const named = loop === "main" ? (await readAgents($)).filter((row2) => isLive(row2.status)).map(stepMarkOf).filter((mark) => mark !== null) : [];
  await updateCredit($, (credit) => ({ ...credit, slices: { ...credit.slices, [loop]: { openedAt: now, waitMs: 0, namedSteps: named } } }));
}
async function addStepMark($, mark) {
  if (mark === null) return;
  const main = (await readCredit($)).slices.main;
  if (main === void 0 || main.namedSteps.includes(mark)) return;
  await updateCredit($, (credit) => {
    const slice = credit.slices.main;
    return slice === void 0 || slice.namedSteps.includes(mark) ? credit : { ...credit, slices: { ...credit.slices, main: { ...slice, namedSteps: [...slice.namedSteps, mark] } } };
  });
}
async function addWaitTime($, loop, ms, now) {
  if (ms <= 0 || (await readCredit($)).slices[loop] === void 0) return;
  await updateCredit($, (credit) => {
    const slice = credit.slices[loop];
    return slice === void 0 ? credit : { ...credit, slices: { ...credit.slices, [loop]: { ...slice, waitMs: slice.waitMs + Math.min(ms, Math.max(0, now - slice.openedAt)) } } };
  });
}
async function seedSessionTimes($) {
  if (Object.keys((await readCredit($)).sessionTimes).length > 0) return;
  const mine = sessionTimesOf(await readStoredTimes($), await $.session.id());
  if (Object.keys(mine).length > 0) await updateCredit($, (credit) => ({ ...credit, sessionTimes: { ...mine, ...credit.sessionTimes } }));
}
function planSourcesInForce() {
  const inForce = plansFolderInForce();
  return planSources(inForce.folder, inForce.from !== "default");
}
async function reloadPlanFiles($, pending) {
  const before = await readPlans($);
  const now = await $.clock.now();
  const sources = planSourcesInForce();
  const folderPlans = await readJsonFolders($, plansDirs(sources.fileRoots), before.planFiles, parsePlan);
  const folderScores = await readJsonFolders($, scoresDirs(sources.fileRoots), before.scoreFiles, parseScores);
  const everyAlfred = sources.isEveryAlfredPlan ? await readEveryAlfredPlan($, before) : { plans: [], scores: [] };
  const ownPlans = [...without(folderPlans, everyAlfred.plans), ...everyAlfred.plans];
  const ownScores = [...without(folderScores, everyAlfred.scores), ...everyAlfred.scores];
  const stack = await readStack($);
  const isPlanNamed = stack.state === "used" && !stack.ignoredFields.includes("plan");
  const named = !sources.isAlfredNamed ? null : isPlanNamed ? stack.plan : before.alfredFolder?.folder ?? null;
  const lingering = sources.isAlfredNamed && named === null ? before.alfredFolder : null;
  const folder = named ?? lingering?.folder ?? null;
  const isSame = before.alfredFolder !== null && before.alfredFolder !== void 0 && before.alfredFolder.folder === folder;
  const alfredRead = folder === null ? null : await readAlfredFolder($, folder, {
    plan: isSame ? before.planFiles.find((file) => file.name === before.alfredFolder?.name) : void 0,
    scores: isSame ? before.scoreFiles.find((file) => file.name === before.alfredFolder?.name) : void 0
  }, parseAlfredStatus, parseAlfredScoring);
  const alfredPlan = alfredRead?.plan ? { ...alfredRead.plan, isNamed: named !== null } : null;
  const alfredScores = alfredRead?.scores ?? null;
  const namedPlans = alfredPlan === null ? [] : [alfredPlan];
  const namedScores = alfredScores === null ? [] : [alfredScores];
  const planFiles = [...without(ownPlans, namedPlans), ...namedPlans];
  const scoreFiles = [...without(ownScores, namedScores), ...namedScores];
  if (stepStatusKey(before.planFiles) !== stepStatusKey(planFiles)) await closeLoopSlices($, pending, null, now, true, before);
  const { stepTimes, overheadMs } = await planTimesOf($, planFiles);
  const seen = new Set(before.toastedKeys);
  const finished = {};
  const due = [];
  for (const planFile of planFiles) {
    const plan = planFile.value;
    if (plan === null || planFile.isInvalid) continue;
    const had = before.planFiles.find((beforeFile) => beforeFile.name === planFile.name && isSamePlan(beforeFile, planFile))?.value ?? null;
    if (had !== null) {
      for (const change of newUserNotes(had.changes, plan.changes)) due.push(`\u270E Note folded into ${change.step ?? "the plan"}: '${oneLine(change.note ?? "", 60)}'`);
    }
    const key2 = `done:${planFile.name}`;
    if (!isPlanDone(plan) || seen.has(key2)) continue;
    seen.add(key2);
    if (had !== null && !isPlanDone(had)) {
      finished[planFile.name] = now;
      due.push(`Plan done: ${plan.title} in ${minutesText(planView(plan, stepTimes[planFile.name] ?? {}, overheadMs[planFile.name] ?? 0, {}, now).workedMs)}`);
    }
  }
  const toasted = [...seen].slice(-100);
  const doneAt = alfredRead === null ? void 0 : finished[alfredRead.name] ?? before.finishedAt[alfredRead.name];
  const keep = alfredRead !== null && alfredPlan !== null && (named !== null || doneAt !== void 0 && now - doneAt < FINISH_SHOWN_MS);
  const alfred = keep && folder !== null ? { name: alfredRead.name, folder } : null;
  await updatePlans($, (current) => ({
    ...current,
    planFiles: keep ? planFiles : ownPlans,
    scoreFiles: keep ? scoreFiles : ownScores,
    stepTimes,
    overheadMs,
    finishedAt: { ...current.finishedAt, ...finished },
    toastedKeys: toasted,
    alfredFolder: alfred
  }));
  for (const text of due) toast($, text);
}
function without(list, over) {
  return list.filter((file) => !over.some((other) => other.name === file.name));
}
function queuePlanReload($, pending) {
  pending.planRead = pending.planRead.then(() => reloadPlanFiles($, pending)).catch(() => void 0);
}
function schedulePlanReload($, pending) {
  pending.planReload?.cancel();
  pending.planReload = $.clock.after(300, () => {
    pending.planReload = null;
    queuePlanReload($, pending);
  });
}
async function openCallWait($, loop, callId, at) {
  await updateCredit($, (credit) => openWait(credit, loop, callId, at));
}
async function closeCallWait($, loop, callId, at) {
  let isClosed = false;
  await updateCredit($, (credit) => {
    const closed = closeWait(credit, loop, callId, at);
    isClosed = closed !== null;
    return closed ?? credit;
  });
  return isClosed;
}
async function followTaskTools($, pending, tool, input, result) {
  const list = await readTasks($);
  const after = tasksAfter(list, tool, input, result);
  if (after !== null) {
    if (taskStatusKey(after) !== taskStatusKey(list)) await closeLoopSlices($, pending, null, await $.clock.now(), true);
    await updateTasks($, (items) => tasksAfter(items, tool, input, result) ?? items);
  }
}
async function restartPlanWatch($, now) {
  await updatePlans($, (plans) => ({ ...plans, watchedSince: now }));
}
async function startPlanWatch($, now) {
  await updatePlans($, (plans) => plans.watchedSince === null ? { ...plans, watchedSince: now } : plans);
}

// hooks/rec/effects.ts
import { atom as atom7, read as read7, update as update7 } from "claude-code";
var INITIAL_REC = { level: "off", wordCount: 0, note: null };
var recAtom = atom7({ plugin: "alfred-mods", key: "rec" }, INITIAL_REC, { shape: "rec-2" });
function readRec($) {
  return read7($, recAtom);
}
function updateRec($, change) {
  return update7($, recAtom, change);
}
function resetRec($) {
  return update7($, recAtom, () => INITIAL_REC);
}
var noteMemory = { told: "off" };
var levelMemory = { noted: null };
function noteRecLevel(level2, isStart) {
  const before = levelMemory.noted;
  levelMemory.noted = level2;
  return !isStart && before !== null && before !== level2;
}
var wordsMemory = { words: [], home: null, compiled: JSON.stringify(["off", [], null]) };
function retellRecNote() {
  if (recLevel() !== "off") noteMemory.told = "off";
}
async function applyRec($, note = null) {
  const level2 = recInForce()?.level ?? "off";
  const words = await $.store.get(WORDS_KEY).then(parseWords, () => wordsMemory.words);
  wordsMemory.words = words;
  const compiled2 = JSON.stringify([level2, words, wordsMemory.home]);
  if (compiled2 !== wordsMemory.compiled) {
    wordsMemory.compiled = compiled2;
    setRec(level2, words, wordsMemory.home);
    $.ui.invalidate("ui.render");
  }
  await updateRec($, (current) => current.level === level2 && current.wordCount === words.length && current.note === note ? current : { level: level2, wordCount: words.length, note });
}
async function isRecOn($) {
  await readRec($);
  return recLevel() !== "off";
}
async function addRecWord($, raw, afterWord) {
  const added = addWord(parseWords(await $.store.get(WORDS_KEY)), raw);
  if ("reason" in added) return applyRec($, added.reason);
  await $.store.set(WORDS_KEY, added.words);
  await applyRec($);
  await afterWord();
}
async function removeRecWord($, word, afterWord) {
  const words = parseWords(await $.store.get(WORDS_KEY));
  await $.store.set(WORDS_KEY, words.filter((listed) => listed.toLowerCase() !== word.toLowerCase()));
  await applyRec($);
  await afterWord();
}
async function maskedRowText($, text) {
  if (!await isRecOn($)) return null;
  const masked = mask(text);
  return masked === text ? null : printable(masked);
}
async function maskUserMessage($, e, next) {
  const text = await maskedRowText($, e.props.text);
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } });
}
async function maskAssistantMessage($, e, next) {
  const text = await maskedRowText($, e.props.text);
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } });
}
async function maskCommandOutput($, e, next) {
  const text = await maskedRowText($, e.props.text);
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } });
}
async function maskQuestions($, e, next) {
  if (!await isRecOn($)) return next(e);
  const questions = maskDialog(e.props.questions, maskSpans);
  return questions === e.props.questions ? next(e) : next({ ...e, props: { ...e.props, questions } });
}
async function drawRecPane($, e, afterWord) {
  const rec = await readRec($);
  const words = wordsMemory.words;
  const press = {};
  if (rec.level === "off") words.forEach((listed, i) => {
    press[`remove-${i}`] = () => removeRecWord($, listed, afterWord);
  });
  const note = rec.note === null ? [] : [[{ text: rec.note, tone: "warn" }]];
  const input = { key: "word", label: "Add a word", submitLabel: "Add", onSubmit: (value) => {
    void settlePress($, () => addRecWord($, value, afterWord))();
  } };
  return drawWithInput($.ui.resolve(e), e, recPaneLines(rec.level, words), input, note, { noColor: await isNoColor($), press: settlePresses($, press), columns: e.props.bodyColumns });
}
async function runRecCommand($, e, refresh) {
  const word = e.args.trim().toLowerCase();
  const target = LEVELS.find((level3) => level3 === word);
  if (target !== void 0) return { text: mask(await writeUserField($, "rec", target)) };
  if (/^words\s+close$/.test(word)) return { text: await closePane($, "rec", "REC words pane") };
  if (word === "words") {
    const opened = await $.ui.open({ id: "rec", title: "REC words", focus: true, closeOnEscape: true });
    return { text: opened.isPlaced ? "Opened the REC words pane." : `The REC words pane is open but not drawn: ${opened.reason}.` };
  }
  await refresh();
  const level2 = recInForce()?.level ?? "off";
  if (word === "test") return { text: mask(recTest(level2 === "off" ? "on" : level2, wordsMemory.words, wordsMemory.home)) };
  const from = sourceLabel(recInForce()?.from ?? "default", "/rec", isConfigDirSet());
  return { text: mask(`${recStatus(level2, wordsMemory.words.length)} - from ${from}
${recHelp(sourceFileName("user", isConfigDirSet()))}`) };
}
function recWordCount() {
  return wordsMemory.words.length;
}
function forgetRecNote() {
  noteMemory.told = "off";
}
function takeRecNote() {
  const level2 = recLevel();
  const before = noteMemory.told;
  const text = level2 === before ? null : recNote(level2);
  noteMemory.told = level2;
  return text === null ? null : { text, before, level: level2 };
}
function giveBackRecNote(taken) {
  if (noteMemory.told === taken.level) noteMemory.told = taken.before;
}
async function readRecHome($) {
  const { home } = await readConfigLocation($);
  wordsMemory.home = home === "" ? null : home;
}

// hooks/tools/effects.ts
var INITIAL_STATS = {};
var statsAtom = atom8({ plugin: "alfred-mods", key: "stats" }, INITIAL_STATS, { shape: "stats-1" });
function readStats($) {
  return read8($, statsAtom);
}
function updateStats($, change) {
  return update8($, statsAtom, change);
}
function resetStats($) {
  return update8($, statsAtom, () => INITIAL_STATS);
}
var INITIAL_FAILURES = [];
var failuresAtom = atom8({ plugin: "alfred-mods", key: "failures" }, INITIAL_FAILURES, { shape: "failures-2" });
function readFailures($) {
  return read8($, failuresAtom);
}
function updateFailures($, change) {
  return update8($, failuresAtom, change);
}
function resetFailures($) {
  return update8($, failuresAtom, () => INITIAL_FAILURES);
}
var INITIAL_BLOCKERS = {};
var blockersAtom = atom8({ plugin: "alfred-mods", key: "blockers" }, INITIAL_BLOCKERS, { shape: "blockers-1" });
function readBlockers($) {
  return read8($, blockersAtom);
}
function updateBlockers($, change) {
  return update8($, blockersAtom, change);
}
function resetBlockers($) {
  return update8($, blockersAtom, () => INITIAL_BLOCKERS);
}
var INITIAL_QUIET = { isOn: false };
var quietAtom = atom8({ plugin: "alfred-mods", key: "quiet" }, INITIAL_QUIET, { shape: "quiet-1" });
function readQuiet($) {
  return read8($, quietAtom);
}
function updateQuiet($, change) {
  return update8($, quietAtom, change);
}
function resetQuiet($) {
  return update8($, quietAtom, () => INITIAL_QUIET);
}
var permissionMemory = { mode: null };
var rowMemory = { outcomes: /* @__PURE__ */ new Map(), marks: /* @__PURE__ */ new Set() };
var errorTexts = /* @__PURE__ */ new Map();
var errorRowIds = /* @__PURE__ */ new Set();
async function addFailureRow($, id, call, outcome, reason, isNew, drop, by) {
  const { tab } = await readView($);
  const isSeen = (tab === "now" || tab === "tools") && await isInspectDrawn($);
  const result = call.facts.result;
  const row2 = {
    id,
    at: await $.clock.now(),
    tool: call.tool,
    target: call.target,
    outcome,
    reason,
    detail: (result?.deny ?? result?.text ?? "").slice(0, 4e3),
    count: 1,
    isNew: isNew && !isSeen,
    blockedBy: by
  };
  await updateFailures($, (list) => {
    const i = drop === null ? -1 : list.findIndex((failure) => failure.id === drop);
    const old = list[i];
    const rest = old === void 0 ? list : old.count > 1 ? list.map((failure) => failure === old ? { ...failure, count: failure.count - 1 } : failure) : list.filter((failure) => failure !== old);
    const out = foldFailure(rest, old !== void 0 && old.count === 1 && old.failureNumber !== void 0 ? { ...row2, failureNumber: old.failureNumber } : row2);
    call.failureId = out[out.length - 1]?.id ?? null;
    return out;
  });
}
function markUnfolded(ids) {
  for (const id of ids) {
    rowMemory.marks.delete(id);
    rowMemory.marks.add(id);
  }
  keepNewest(rowMemory.marks);
}
function compactCallOf(id, call) {
  const remembered = id === void 0 ? void 0 : rowMemory.outcomes.get(id);
  const isWaiting = id !== void 0 && remembered === void 0 && call.output === void 0 && call.isRunning !== true && !call.isErrored && !call.isInterrupted;
  const outcome = remembered?.outcome === "denied" ? "denied" : remembered?.outcome === "blocked" || remembered?.outcome === "refused" ? "blocked" : null;
  return {
    tool: call.tool,
    input: call.input,
    output: call.output,
    isErrored: call.isErrored,
    isInterrupted: call.isInterrupted,
    outcome,
    reason: outcome === null ? null : remembered?.reason ?? null,
    isAutoAllowed: remembered?.isAutoAllowed === true,
    isWaiting
  };
}
async function settleToolCall($, id, call) {
  const { outcome, reason, isNew, by } = classifyCall(call.facts);
  rowMemory.outcomes.delete(id);
  const facts = call.facts;
  const isAutoAllowed = outcome === "ok" && facts.autoMode && facts.checked === "ask" && !facts.asked && facts.hookDeny === null;
  rowMemory.outcomes.set(id, { outcome, reason, isAutoAllowed });
  keepNewest(rowMemory.outcomes);
  const before = call.outcome;
  call.isSettled = true;
  call.outcome = outcome;
  const retally = (stats) => ({ ...stats, [call.key]: before === null ? tallyOutcome(stats[call.key], outcome, 1) : tallyOutcome(tallyOutcome(stats[call.key], before, -1), outcome, 1) });
  await updateStats($, retally);
  if (call.agentId !== null) await updateAgentRow($, call.agentId, (row2) => ({ ...row2, tools: retally(row2.tools) }));
  if (outcome !== "ok") await addFailureRow($, id, call, outcome, reason, isNew, before !== null && before !== "ok" ? call.failureId : null, by);
  const counted = call.blockedBy;
  call.blockedBy = by;
  if (counted !== by) {
    await updateBlockers($, (blockers) => {
      const out = { ...blockers };
      if (counted !== null) {
        const remaining = (out[counted] ?? 0) - 1;
        if (remaining > 0) out[counted] = remaining;
        else delete out[counted];
      }
      if (by !== null) out[by] = (out[by] ?? 0) + 1;
      return out;
    });
  }
  const isMain = call.agentId === null;
  const failed = (outcome2) => outcome2 !== null && outcome2 !== "ok" ? 1 : 0;
  await settleRunningCall($, id, { isMain, isFirstSettle: before === null, failuresDelta: failed(outcome) - failed(before) });
  if (isMain && before === null) await countMainCall($);
  if (isMain && before === null && outcome === "ok" && call.isFork !== true && call.key.startsWith(SKILL_KEY_PREFIX)) {
    await addLoadedSkill($, call.key.slice(SKILL_KEY_PREFIX.length));
  }
}
function keepErrorText(id, text) {
  errorTexts.delete(id);
  errorTexts.set(id, text);
  keepNewest(errorTexts);
}
async function applyQuiet($) {
  const isOn = settingsInForce().quiet;
  await updateQuiet($, (quiet) => quiet.isOn === isOn ? quiet : { isOn });
  return isOn;
}
async function trackToolCall($, e, next, calls, pending) {
  if (next.origin.plugin === OWN_PLUGIN || !await isTrackedLoop($, e.agentId)) return next(e);
  const input = e;
  const call = rememberCall(calls, e.tool_use_id, e.tool);
  call.key = toolKey(e.tool, input);
  call.target = targetOf(e.tool, input, await $.session.cwd());
  call.agentId = e.agentId ?? null;
  call.facts = { ...call.facts, autoMode: permissionMemory.mode === "auto" };
  const startedAt = await $.clock.now();
  call.startedAt = startedAt;
  if (call.agentId === null) {
    await addRunningCall($, { id: e.tool_use_id, tool: e.tool, label: call.target, startedAt });
  } else {
    const action = actionOf(e.tool, call.target);
    await updateAgentRow($, call.agentId, (row2) => ({ ...row2, action }));
  }
  const loop = call.agentId ?? "main";
  const isWait = isAllWait(e.tool, call.agentId === null);
  if (isWait) await openCallWait($, loop, e.tool_use_id, startedAt);
  const ran = await next(e);
  const isEdit = EDIT_TOOLS.includes(e.tool) && ran.isError !== true && ran.deny === void 0;
  const edited = isEdit ? String(input.file_path ?? input.notebook_path ?? "") : "";
  if (call.agentId === null && (e.tool === "Bash" || edited !== "")) {
    $.clock.after(0, () => {
      (edited === "" ? pollPlace($) : followEditedFile($, edited)).catch(() => void 0);
    });
  }
  const text = ran.text ?? (typeof ran.result === "string" ? ran.result : "");
  if (ran.isError === true && text !== "") keepErrorText(e.tool_use_id, text);
  call.facts = {
    ...call.facts,
    result: { isError: ran.isError === true || ran.deny !== void 0, deny: ran.deny ?? null, text },
    aborted: ran.isError === true && next.signal.aborted
  };
  await settleToolCall($, e.tool_use_id, call);
  const endedAt = await $.clock.now();
  const ms = endedAt - startedAt;
  const wait = waitMsOf({ tool: e.tool, ms, isMain: call.agentId === null, isAsked: call.facts.asked, outcome: call.outcome, durationMs: call.durationMs });
  let isClosed = false;
  if (isWait) isClosed = await closeCallWait($, loop, e.tool_use_id, endedAt);
  if (wait === null) call.pendingMs = ms;
  else if (!isClosed) await addWaitTime($, loop, wait, endedAt);
  if (EDIT_TOOLS.includes(e.tool)) schedulePlanReload($, pending);
  if (call.agentId === null && call.outcome === "ok") {
    const result = ran.result;
    await followTaskTools($, pending, e.tool, input, result);
  }
  return ran;
}
async function noteToolCheck($, e, next, calls) {
  const verdict = await next(e);
  if (e.tool_use_id !== void 0 && await isTrackedLoop($, e.agentId)) {
    const call = rememberCall(calls, e.tool_use_id, e.tool);
    call.facts = { ...call.facts, checked: verdict.decision, checkReason: verdict.reason ?? null };
  }
  return verdict;
}
function notePromptMode($, e, next) {
  if (typeof e.permission_mode === "string") permissionMemory.mode = e.permission_mode;
  return next(e);
}
function noteToolFailure($, e, next, calls) {
  const call = calls.get(e.tool_use_id);
  if (call !== void 0) call.facts = { ...call.facts, failedInTool: true, interrupted: e.is_interrupt === true };
  return next(e);
}
async function noteToolDuration($, e, next, calls) {
  if (e.agent_id === void 0 && typeof e.permission_mode === "string") permissionMemory.mode = e.permission_mode;
  const call = calls.get(e.tool_use_id);
  if (call !== void 0) {
    call.durationMs = e.duration_ms ?? null;
    const ms = call.pendingMs;
    if (ms !== null && call.durationMs !== null) {
      call.pendingMs = null;
      await addWaitTime($, call.agentId ?? "main", Math.max(0, ms - call.durationMs), await $.clock.now());
    }
  }
  return next(e);
}
async function notePermissionRequest($, e, next, calls) {
  const answered = await next(e);
  const call = [...calls.values()].reverse().find((askedCall) => !askedCall.isSettled && askedCall.facts.tool === e.tool_name && askedCall.facts.checked === "ask");
  const decision = answered.decision;
  if (call !== void 0 && decision === void 0) call.facts = { ...call.facts, asked: true };
  if (call !== void 0 && decision?.behavior === "deny") call.facts = { ...call.facts, hookDeny: decision.message ?? "" };
  return answered;
}
async function notePermissionDenied($, e, next, calls) {
  const call = calls.get(e.tool_use_id);
  if (call !== void 0) {
    call.facts = { ...call.facts, classifierReason: e.reason };
    if (call.isSettled) await settleToolCall($, e.tool_use_id, call);
  }
  return next(e);
}
async function trackSkillPrompt($, e, next, calls) {
  const prompted = await next(e);
  const key2 = `${SKILL_KEY_PREFIX}${e.skill}`;
  const isFork = e.frontmatter.context === "fork";
  const pending = [...calls.values()].find((call) => !call.isSettled && call.key === key2);
  if (pending !== void 0) {
    if (isFork) pending.isFork = true;
  } else {
    await updateStats($, (stats) => ({ ...stats, [key2]: tallyOutcome(stats[key2], "ok", 1) }));
    if (!isFork && (await readLive($)).turnId === null) await addLoadedSkill($, e.skill);
  }
  return prompted;
}
async function drawRowLines($, e, lines, columns) {
  return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: {}, columns, fill: true });
}
async function drawToolUse($, e, next) {
  if (e.props.isErrored && typeof e.props.output === "string" && !errorTexts.has(e.props.tool_use_id)) keepErrorText(e.props.tool_use_id, e.props.output);
  if ((await readQuiet($)).isOn && !e.props.isRunning && (e.props.isExpanded !== true || rowMemory.marks.has(e.props.tool_use_id))) {
    const columns = e.viewport?.columns ?? DEFAULT_COLUMNS;
    return drawRowLines($, e, callLine(compactCallOf(e.props.tool_use_id, e.props), columns, { cwd: workingFolder() }), columns);
  }
  if (!await isRecOn($)) return next(e);
  if (e.props.isRunning) {
    const columns = e.viewport?.columns ?? DEFAULT_COLUMNS;
    return drawRowLines($, e, callLine({ ...compactCallOf(e.props.tool_use_id, e.props), isRunning: true }, columns, { cwd: workingFolder() }), columns);
  }
  if (e.props.isErrored) {
    const failed = maskResult({ tool: e.props.tool, output: e.props.output, isErrored: true, error: errorTexts.get(e.props.tool_use_id) ?? null }, mask);
    if (failed.kind === "tree") {
      errorRowIds.delete(e.props.tool_use_id);
      errorRowIds.add(e.props.tool_use_id);
      keepNewest(errorRowIds);
      const columns = e.viewport?.columns ?? DEFAULT_COLUMNS;
      const head = callLine(compactCallOf(e.props.tool_use_id, e.props), columns, { cwd: workingFolder() }).slice(0, 1);
      const isExpanded = e.props.isExpanded === true;
      return drawRowLines($, e, [...head, ...resultLines(failed.text, { isExpanded, isErrored: true, gutter: e.surface === "terminal" })], columns);
    }
  }
  const input = maskDeep(e.props.input, mask);
  const output = maskDeep(e.props.output, mask);
  if (input === e.props.input && output === e.props.output) return next(e);
  return next({ ...e, props: { ...e.props, input, ...output === e.props.output ? {} : { output } } });
}
async function drawToolResult($, e, next) {
  if (e.props.isExpanded === true && rowMemory.marks.delete(e.props.tool_use_id)) $.ui.invalidate("ui.render");
  const isDropped = e.props.isErrored || DROPS_RESULT.includes(e.props.tool);
  if (isDropped && e.props.isExpanded !== true && (await readQuiet($)).isOn) return drawLines($.ui.resolve(e), e, [], { noColor: false, press: {}, columns: e.viewport?.columns ?? DEFAULT_COLUMNS, fill: true });
  if (!await isRecOn($)) return next(e);
  if (e.props.isErrored && errorRowIds.has(e.props.tool_use_id)) return drawLines($.ui.resolve(e), e, [], { noColor: false, press: {}, columns: e.viewport?.columns ?? DEFAULT_COLUMNS, fill: true });
  const masked = maskResult({ ...e.props, error: errorTexts.get(e.props.tool_use_id) ?? null }, mask);
  if (masked.kind === "same") return next(e);
  if (masked.kind === "output") return next({ ...e, props: { ...e.props, output: masked.output } });
  const lines = resultLines(masked.text, { isExpanded: e.props.isExpanded === true, isErrored: e.props.isErrored, gutter: e.surface === "terminal" });
  return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: {}, columns: e.viewport?.columns ?? DEFAULT_COLUMNS, fill: true });
}
async function drawToolGroup($, e, next) {
  const isQuiet = (await readQuiet($)).isOn;
  const isRec = await isRecOn($);
  const ids = e.props.calls.flatMap((batchCall) => batchCall.tool_use_id === void 0 ? [] : [batchCall.tool_use_id]);
  if (e.props.isExpanded) {
    if (isQuiet) for (const id of ids) rowMemory.marks.delete(id);
    return next(e);
  }
  if (isQuiet && !e.props.isActive && e.props.isCallsOnly === true) {
    const columns = e.viewport?.columns ?? DEFAULT_COLUMNS;
    const lines = groupLines(e.props.calls.map((batchCall) => compactCallOf(batchCall.tool_use_id, batchCall)), columns, { cwd: workingFolder() });
    return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: {}, columns, fill: true });
  }
  if (isQuiet && (isRec || !e.props.isActive)) markUnfolded(ids);
  else if (!isRec) return next(e);
  return next({ ...e, props: { ...e.props, isExpanded: true } });
}
async function markFailuresSeen($) {
  await updateFailures($, (list) => list.some((entry) => entry.isNew) ? list.map((failure) => ({ ...failure, isNew: false })) : list);
}
function notePermissionMode(mode) {
  if (typeof mode === "string") permissionMemory.mode = mode;
}

// hooks/band/wrap.ts
function cellsOf2(line) {
  return line.reduce((cells, seg) => {
    if ("text" in seg && seg.width !== void 0) return cells + seg.width;
    if (!("button" in seg)) return cells + widthOf([seg]);
    const button2 = seg.button;
    return cells + buttonCells(widthOf([{ text: button2.label }]), button2.hotkey, isPlainButton(button2));
  }, 0);
}
function wrapRows(label, under, items, columns, joiner) {
  const lead = cellsOf2([label]);
  const gap = widthOf([{ text: joiner }]);
  const rows = [];
  let row2 = [label];
  let used = lead;
  let count2 = 0;
  for (const item of items) {
    const itemWidth = widthOf(item);
    if (count2 > 0 && used + gap + itemWidth > columns) {
      rows.push(row2);
      row2 = [under];
      used = lead;
      count2 = 0;
    }
    if (count2 > 0) {
      row2.push({ text: joiner, tone: "dim" });
      used += gap;
    }
    row2.push(...item);
    used += itemWidth;
    count2++;
  }
  rows.push(row2);
  return rows;
}
function packRows(items, columns) {
  const rows = [];
  let row2 = [];
  for (const item of items) {
    if (cellsOf2(item) > columns) return null;
    const joined = row2.length === 0 ? item : [...row2, { text: ROW_JOIN, tone: "dim" }, ...item];
    if (cellsOf2(joined) <= columns) row2 = joined;
    else {
      rows.push(row2);
      row2 = item;
    }
  }
  return row2.length === 0 ? rows : [...rows, row2];
}

// hooks/band/lines.ts
var joinItems = (items) => items.filter((item) => item.length > 0).flatMap((item, i) => i === 0 ? item : [MARK_SEP, ...item]);
function orgMark(input) {
  const account = input.account;
  if (account === void 0) return [];
  const dim = (text) => ({ text, tone: "dim" });
  if (account.org === null) return [dim(ORG_LABEL), dim(ORG_JOIN), dim(ORG_UNKNOWN)];
  if (account.kind === PERSONAL || (account.kind === void 0 || account.kind === null) && account.org === PERSONAL) return [dim(PERSONAL)];
  const name = input.rec?.level === "strict" ? ORG_STRICT : fitLine(account.org, ORG_MAX_CELLS);
  return account.kind === void 0 || account.kind === null ? [{ text: name }] : [{ text: name }, dim(ORG_JOIN), dim(account.kind)];
}
function identityForms(input, failures = []) {
  const rec = input.rec !== void 0 && input.rec.level !== "off" ? [REC_MARK] : [];
  const org = orgMark(input);
  const version = input.session.version;
  const withVersion = version === void 0 ? org : [...org, ...org.length === 0 ? [] : [DIM_JOIN], { text: `${CC_LABEL} ${version}`, tone: "dim" }];
  const mcp = input.mcp ?? [];
  return [joinItems([rec, withVersion, mcp, failures]), joinItems([rec, org, mcp, failures]), joinItems([rec, org, failures])];
}
function identityLine(input, failures = []) {
  const forms = identityForms(input, failures);
  return forms.find((form) => cellsOf2(form) <= input.columns) ?? forms[forms.length - 1] ?? [];
}
var labelled = (label, line) => [{ text: `${label} `, tone: "dim" }, ...line];
function kitLines(input) {
  const modes = input.kitModes ?? [];
  const models = input.models ?? [];
  if (modes.length === 0) return models.length === 0 ? [] : [labelled(SOURCE_LABELS.kit, models)];
  if (models.length === 0) return [labelled(SOURCE_LABELS.kit, modes)];
  const beside = labelled(SOURCE_LABELS.kit, [...modes, { text: MODES_JOIN, tone: "dim" }, ...models]);
  return widthOf(beside) <= input.columns ? [beside] : [labelled(SOURCE_LABELS.kit, modes), [{ text: " ".repeat(SOURCE_LABEL_CELLS - 1) }, ...models]];
}
function sourceLines(input, keep) {
  if (keep === "none") return [];
  const alfred = input.alfredModes ?? [];
  const alfredLine = alfred.length === 0 ? [] : labelled(SOURCE_LABELS.alfredCode, alfred);
  if (keep === "own") return [alfredLine, ...kitLines(input)].filter((line) => line.length > 0);
  const kit = input.kitModes ?? [];
  const kitLine = kit.length === 0 ? [] : labelled(SOURCE_LABELS.kit, kit);
  const alfredShort = input.alfredModesShort ?? alfred;
  const kitShort = input.kitModesShort ?? kit;
  const shortJoined = joinItems([alfredShort.length === 0 ? [] : labelled(SOURCE_LABELS.alfredCode, alfredShort), kitShort.length === 0 ? [] : labelled(SOURCE_LABELS.kit, kitShort)]);
  const form = [joinItems([alfredLine, kitLine]), shortJoined, alfredLine, kitLine].find((line) => line.length > 0 && widthOf(line) <= input.columns);
  return form === void 0 ? [] : [form];
}
function leadLines(input, failures, turn) {
  const identity = identityLine(input, failures);
  const own = { lines: identity.length === 0 ? [] : [identity], isTurnTaken: false };
  if (turn.forms.length === 0) return own;
  const join = cellsOf2([{ text: ROW_JOIN }]);
  const bases = identityForms(input).slice(0, 2);
  const base = bases.find((form2) => form2.length > 0 && input.columns - cellsOf2(form2) - join - turn.reserveCells >= TURN_ROOM_MIN);
  if (base === void 0) return own;
  const failuresCells = failures.length === 0 ? 0 : join + cellsOf2(failures);
  const room = input.columns - cellsOf2(base) - join - failuresCells;
  const form = turn.forms.find((candidate) => cellsOf2(candidate) <= room);
  if (form === void 0) return own;
  const line = joinItems([base, form, failures]);
  return cellsOf2(line) <= input.columns ? { lines: [line], isTurnTaken: true } : own;
}

// hooks/context/constants.ts
var RULES_DIR = "/.claude/rules/";
var ANY_RULES_DIR = "/rules/";
var MD_SUFFIX = /\.md$/i;
var DRIVE_PATH = /^[A-Za-z]:\//;
var DRIVE_ROOT = /^[A-Za-z]:$/;
var PROJECT_RECORDS = /(^|\/)\.claude\/projects\//;

// hooks/context/rules.ts
var slashed = (filePath) => filePath.replace(/\\/g, "/");
var isDrive = (filePath) => DRIVE_PATH.test(filePath);
function ruleName(path, type) {
  const file = slashed(path);
  const isRule = file.includes(RULES_DIR) || type === "User" && file.includes(ANY_RULES_DIR);
  return isRule ? baseName(file) : null;
}
function placed(path, root) {
  const file = slashed(path);
  const base = folderKey(root);
  const fold = (text) => isDrive(file) || isDrive(`${base}/`) ? text.toLowerCase() : text;
  return { file, base, fold, isRootless: base === "" || DRIVE_ROOT.test(base) };
}
function entryOf(path, type, root, isLinked) {
  const { file, base, fold, isRootless } = placed(path, root);
  const name = baseName(file).replace(MD_SUFFIX, "");
  const typed = { key: `${type}:${fold(baseName(file))}`, label: name };
  if (isRootless) return typed;
  const cut2 = file.indexOf(RULES_DIR);
  const owner = cut2 < 0 ? null : file.slice(0, cut2);
  const isOwnerBelow = owner !== null && fold(owner).startsWith(`${fold(base)}/`);
  const label = isLinked || type === "User" || !isOwnerBelow ? name : `${owner.slice(base.length + 1)}:${name}`;
  if (fold(file).startsWith(`${fold(base)}/`)) return { key: fold(file.slice(base.length + 1)), label };
  if (type !== "User" && owner !== null && (fold(base) === fold(owner) || fold(base).startsWith(`${fold(owner)}/`))) {
    const climbs = base.slice(owner.length).split("/").filter((part) => part !== "").length;
    return { key: fold(`${"../".repeat(climbs)}${file.slice(owner.length + 1)}`), label };
  }
  return { key: typed.key, label };
}
function ruleEntry(path, type, root, linkEnds2 = []) {
  const { file, fold } = placed(path, root);
  const isLinked = linkEnds2.some((end) => fold(file) === fold(end) || fold(file).startsWith(`${fold(end)}/`));
  if (!isLinked && ruleName(path, type) === null) return null;
  return entryOf(path, type, root, isLinked);
}
function assumedRuleEntry(path, type, root) {
  return entryOf(path, type, root, ruleName(path, type) === null);
}

// hooks/context/parts.ts
var NO_PARTS = { breakdownAt: null, categories: [], plugins: [], memory: { files: 0, tokens: 0, top: [] } };
function memoryName(path, type, cwd) {
  const file = slashed(path);
  const root = folderKey(cwd);
  const fold = (filePath) => isDrive(file) ? filePath.toLowerCase() : filePath;
  const isRoot = root === "" || DRIVE_ROOT.test(root);
  if (!isRoot && fold(file).startsWith(`${fold(root)}/`)) {
    const inside = file.slice(root.length + 1);
    if (!PROJECT_RECORDS.test(inside)) return inside;
  }
  return `${type} ${file.split("/").pop() ?? ""}`;
}
function partsOf(breakdown, cwd, at, linked = /* @__PURE__ */ new Set(), root = cwd, linkEnds2 = []) {
  const plugins = /* @__PURE__ */ new Map();
  const of = (name) => {
    const known = plugins.get(name);
    if (known !== void 0) return known;
    const made = { name, agents: 0, agentTokens: 0, skills: 0, skillTokens: 0 };
    plugins.set(name, made);
    return made;
  };
  for (const agent of breakdown.agents ?? []) {
    const cut2 = agent.agentType.indexOf(":");
    if (cut2 <= 0) continue;
    const pluginPart = of(agent.agentType.slice(0, cut2));
    pluginPart.agents += 1;
    pluginPart.agentTokens += agent.tokens;
  }
  for (const skill of breakdown.skills?.skillFrontmatter ?? []) {
    if (skill.pluginName === void 0 || skill.pluginName === "") continue;
    const pluginPart = of(skill.pluginName);
    pluginPart.skills += 1;
    pluginPart.skillTokens += skill.tokens;
  }
  const files = (breakdown.memoryFiles ?? []).map((memoryFile) => ({ name: memoryName(memoryFile.path, memoryFile.type, cwd), tokens: memoryFile.tokens }));
  const rules = [...new Map((breakdown.memoryFiles ?? []).flatMap((memoryFile) => {
    const entry = ruleEntry(memoryFile.path, memoryFile.type, root, linkEnds2) ?? (linked.has(memoryFile.path) ? assumedRuleEntry(memoryFile.path, memoryFile.type, root) : null);
    return entry === null ? [] : [[entry.key, entry]];
  })).values()];
  const listing = breakdown.skills === void 0 ? {} : { skills: { listed: breakdown.skills.includedSkills, total: breakdown.skills.totalSkills, tokens: breakdown.skills.tokens } };
  return {
    ...listing,
    ...rules.length === 0 ? {} : { rules },
    breakdownAt: at,
    categories: (breakdown.categories ?? []).filter((category) => category.kind === "used").map((category) => ({ name: category.name, tokens: category.tokens })),
    plugins: [...plugins.values()].sort((left, right) => right.agentTokens + right.skillTokens - (left.agentTokens + left.skillTokens) || left.name.localeCompare(right.name)),
    memory: {
      files: files.length,
      tokens: files.reduce((sum, memoryFile) => sum + memoryFile.tokens, 0),
      top: [...files].sort((left, right) => right.tokens - left.tokens).slice(0, 3)
    }
  };
}
var PARTS_LABEL = 12;
function partsLines(parts) {
  if (parts.breakdownAt === null) return [];
  const out = [];
  const used = parts.categories.map((category) => `${category.name} ${tokensText(category.tokens)}`);
  out.push([{ text: "In context", width: PARTS_LABEL }, { text: [`est. ${clockText(parts.breakdownAt)}`, ...used].join(" \xB7 ") }]);
  if (parts.plugins.length > 0) {
    const named = parts.plugins.map((plugin) => {
      const what = [plugin.agents > 0 ? `${plugin.agents} agents` : null, plugin.skills > 0 ? `${plugin.skills} skills` : null].filter((count2) => count2 !== null);
      return `${plugin.name} ${tokensText(plugin.agentTokens + plugin.skillTokens)}: ${what.join(", ")}`;
    });
    out.push([{ text: "Plugins", width: PARTS_LABEL }, { text: named.join(" \xB7 ") }]);
  }
  if (parts.memory.files > 0) {
    const memory = parts.memory;
    const rest = memory.files - memory.top.length;
    const shown = [
      `${memory.files} ${memory.files === 1 ? "file" : "files"} ${tokensText(memory.tokens)}`,
      ...memory.top.map((topFile) => `${topFile.name} ${tokensText(topFile.tokens)}`),
      ...rest > 0 ? [`+${rest}`] : []
    ];
    out.push([{ text: "Memory", width: PARTS_LABEL }, { text: shown.join(" \xB7 ") }]);
  }
  return out;
}
var listedText = (listing) => listing.listed === listing.total ? `${listing.total} listed` : `${listing.listed} of ${listing.total} listed`;
var loadedTexts = (skills) => Object.entries(skills ?? {}).map(([name, uses]) => `${name} \xD7${uses}`);

// hooks/band/detail.ts
var isSkill = (key2) => key2.startsWith(SKILL_KEY_PREFIX);
function toolsByCalls(stats) {
  return Object.entries(stats ?? {}).filter(([key2, stat]) => stat.calls > 0 && !isSkill(key2)).sort(([ka, leftStat], [kb, stat]) => stat.calls - leftStat.calls || (ka < kb ? -1 : ka > kb ? 1 : 0));
}
function toggleForms(input) {
  const count2 = (amount, one) => amount === 0 ? null : `${amount} ${one}${amount === 1 ? "" : "s"}`;
  const calls = toolsByCalls(input.stats).reduce((total, [, stat]) => total + stat.calls, 0);
  const dispatched = Object.values(input.session.agentTypes ?? {}).reduce((total, typeCount) => total + typeCount, 0);
  const running = input.agents.filter((row2) => isLive(row2.status)).length;
  const drawn = rulesDrawn(input.rules ?? NO_RULES);
  const tools = count2(calls, "tool");
  const skills = count2(Object.keys(input.session.loadedSkills ?? {}).length, "skill");
  const agents = count2(dispatched, "agent");
  const rules = count2(drawn.always.length + drawn.byPath.length, "rule");
  const compactions = count2(input.session.compactions, "compaction");
  if (tools === null && skills === null && agents === null && rules === null && compactions === null) return [];
  const parts = (...of) => of.filter((part) => part !== null);
  const agentsPart = agents === null ? null : running > 0 ? `${agents} (${running} \u25D0)` : agents;
  const forms = [parts(tools, skills, agentsPart, rules, compactions), parts(tools, skills, agentsPart, rules), parts(tools, skills, agentsPart), parts(tools, skills), parts(tools)].filter((form) => form.length > 0);
  return [...new Set(forms.map((form) => form.join(" \xB7 ")))].map((text) => [{ text, tone: "dim" }]);
}
function toolRows(input) {
  const used = toolsByCalls(input.stats);
  const isResumed = input.session.isResumed === true;
  const hasSkills = Object.keys(input.session.loadedSkills ?? {}).length > 0;
  const hasAgents = Object.keys(input.session.agentTypes ?? {}).length > 0;
  const drawn = rulesDrawn(input.rules ?? NO_RULES);
  const hasRules = drawn.always.length + drawn.byPath.length > 0;
  const skills = skillSegs(input.session.loadedSkills, isResumed);
  if (input.skillListing !== void 0 && input.skillListing !== null) skills.push({ text: listedText(input.skillListing), tone: "dim" });
  const under = { text: " ".repeat(ROW_LABEL) };
  const row2 = (name, items) => wrapRows(rowLabel(name), under, items, input.columns, ROW_JOIN);
  const one = (segs) => segs.map((seg) => [seg]);
  return [
    ...used.length === 0 ? [] : row2("tools:", one(used.map(([key2, stat]) => ({ text: `${key2} \xD7${stat.calls}` })))),
    ...hasSkills ? row2("skills:", one(skills)) : [],
    ...hasAgents ? row2("agents:", agentSegs(input.agents, input.session.agentTypes, isResumed)) : [],
    ...hasRules ? row2("rules:", ruleSegs(input.rules ?? NO_RULES, isResumed)) : []
  ];
}
var NO_RULES = { always: [], byPath: [], isTracked: true };
function rulesDrawn(rules) {
  const once = (entries) => [...new Map(entries.map((entry) => [entry.key, entry])).values()];
  const always = once(rules.always);
  return { always, byPath: once(rules.byPath).filter((entry) => !always.some((rule) => rule.key === entry.key)) };
}
function ruleSegs(rules, isResumed) {
  const { always, byPath } = rulesDrawn(rules);
  if (rules.isTracked && always.length + byPath.length === 0) return [[{ text: "none loaded", tone: "dim" }]];
  const counts = rules.isTracked ? `${always.length} always-on \xB7 ${byPath.length} by path${isResumed && rules.isSinceResume !== false ? " since resume" : ""}` : `${always.length} always-on \xB7 by path not tracked`;
  const summary = rules.note === void 0 ? counts : `${counts} \xB7 ${TRANSCRIPT_NOTE[rules.note]}`;
  return [
    ...always.map((rule) => [{ text: rule.label }]),
    ...byPath.map((rule) => [{ text: rule.label, tone: "handoff" }]),
    [{ text: summary, tone: "dim" }]
  ];
}
function agentSegs(rows, types, isResumed) {
  const names = Object.keys(types ?? {});
  if (names.length === 0) return [[{ text: isResumed ? "none seen since resume" : "none", tone: "dim" }]];
  const items = names.map((type) => {
    const of = rows.filter((row2) => row2.type === type);
    const glyph = of.some((row2) => isLive(row2.status)) ? { text: "\u25D0 ", tone: "warn" } : of.some((row2) => row2.status === "failed" || row2.status === "killed") ? { text: "\u2717 ", tone: "fail" } : { text: "\u2713 ", tone: "ok" };
    return [glyph, { text: `${type} \xD7${types?.[type] ?? 0}` }];
  });
  const running = rows.filter((row2) => isLive(row2.status)).length;
  const since = isResumed ? [[{ text: "since resume", tone: "dim" }]] : [];
  return [...items, ...since, [{ text: `${running} running`, tone: running > 0 ? "warn" : "dim" }]];
}
var rowLabel = (text) => ({ text: text.padEnd(ROW_LABEL), tone: "dim" });
function skillSegs(skills, isResumed) {
  const loaded = loadedTexts(skills);
  if (loaded.length === 0) return [{ text: isResumed ? "none seen since resume" : "none loaded", tone: "dim" }];
  const since = isResumed ? [{ text: "since resume", tone: "dim" }] : [];
  return [...loaded.map((text) => ({ text, tone: "skill" })), ...since];
}

// hooks/band/project.ts
function fitFolder(folder, max) {
  if (widthOf([{ text: folder }]) <= max) return folder;
  const parts = folder.split("/");
  let kept = parts.slice(-1);
  for (let i = parts.length - 2; i >= 0; i--) {
    const more = [parts[i] ?? "", ...kept];
    if (widthOf([{ text: `\u2026/${more.join("/")}` }]) > max) break;
    kept = more;
  }
  return `\u2026/${fitLine(kept.join("/"), max - 2)}`;
}
var lastPart = (folder) => folder.includes("/") ? `\u2026/${folder.split("/").pop() ?? ""}` : folder;
function planRow(input) {
  if (input.mode !== "full" || input.plan === null) return [];
  const score = input.score === null || input.isPlanScore === false ? [] : [{ text: " \xB7 " }, ...scoreSeg(input.score, input.scoreLevel ?? null)];
  return [[rowLabel("plan:"), ...planRowParts(input.plan, input.columns - ROW_LABEL, score)]];
}
var dimSeg = (text) => ({ text, tone: "dim" });
function placeRow(input) {
  const place = input.session.place;
  if (place === void 0) return [];
  const sep = dimSeg(ROW_JOIN);
  const changes = place.changes;
  const counted = place.branch === null || changes === void 0 || changes.added + changes.removed === 0 ? [] : [{ text: " " }, { text: `+${changes.added}`, tone: "ok" }, { text: " " }, { text: `\u2212${changes.removed}`, tone: "fail" }];
  const sync = place.sync;
  const synced = place.branch === null || sync === void 0 ? [] : [
    ...sync.ahead > 0 ? [{ text: " " }, { text: `\u2191${sync.ahead}`, tone: "git" }] : [],
    ...sync.behind > 0 ? [{ text: " " }, { text: `\u2193${sync.behind}`, tone: "git" }] : []
  ];
  const line = (folder2, withChanges = true, withSync = true) => [
    { text: place.project },
    // git:( and ) purple, the branch yellow, the folder in the text's own colour (the user, 2026-11-11)
    ...place.branch === null ? [] : [sep, { text: "git:(", tone: "git" }, { text: place.branch, tone: "branch" }, { text: ")", tone: "git" }],
    ...withSync ? synced : [],
    ...withChanges ? counted : [],
    ...folder2 === null ? [] : [sep, dimSeg("folder: "), { text: folder2 }]
  ];
  const folder = place.folder;
  const forms = [...folder === void 0 ? [] : [line(fitFolder(folder, 40)), line(lastPart(folder))], line(null), line(null, false), line(null, false, false)];
  const form = forms.find((candidate) => widthOf(candidate) <= input.columns - ROW_LABEL) ?? forms[forms.length - 1] ?? [];
  return [[rowLabel("project:"), ...form]];
}
function usageRow(input) {
  const texts = toggleForms(input).flatMap((line) => line.flatMap((seg) => "text" in seg ? [`[ ${seg.text} ]`] : []));
  const text = texts.find((candidate) => widthOf([{ text: candidate }]) <= input.columns - ROW_LABEL) ?? texts[texts.length - 1];
  return text === void 0 ? [] : [[rowLabel("usage:"), { text, tone: "counts" }]];
}

// hooks/cache/constants.ts
var IDLE_COMPACT_SURFACES = /* @__PURE__ */ new Set(["terminal", "vscode", "desktop"]);
var TOAST_HOP_MS = 5 * 6e4;
var IDLE_COMPACT_DEFAULT_TOKENS = 2e5;
var IDLE_COMPACT_FLOOR_TOKENS = 1e5;

// hooks/cache/cache.ts
var TTL_MS = { "5m": 3e5, "1h": 36e5 };
var CLOSE_MS = { "5m": 6e4, "1h": 3e5 };
var IDLE_COMPACT_MS = 324e4;
var SELF_CLOSE_MS = 18e4;
var WARN_MIN_TOKENS = 1e5;
function billingOf(windows) {
  const plan = windows.filter((rateWindow) => rateWindow.kind === "five_hour" || rateWindow.kind === "seven_day");
  if (plan.length === 0) return "other";
  return plan.some((rateWindow) => rateWindow.percentUsed >= 100) ? "credits" : "plan";
}
function pinOf(sources) {
  const tier = (raw) => raw === "5m" || raw === "1h" ? raw : null;
  if (sources.force5m === "1") return { tier: "5m", from: "FORCE_PROMPT_CACHING_5M" };
  const ttl = tier(sources.ttl);
  if (ttl !== null) return { tier: ttl, from: "CLAUDE_CODE_PROMPT_CACHE_TTL" };
  const setting = tier(sources.setting);
  if (setting !== null) return { tier: setting, from: "promptCacheTtl" };
  if (sources.enable1h === "1") return { tier: "1h", from: "ENABLE_PROMPT_CACHING_1H" };
  return null;
}
function idleOf(sources) {
  const idleOff = sources.idleCompaction === false || sources.autoCompactEnabled === false || (sources.disableAutoCompact ?? "") !== "";
  const minTokens = /^\d+$/.test(sources.minTokens ?? "") ? Number(sources.minTokens) : 0;
  return { isIdleCompactOff: idleOff, idleMinTokens: minTokens > 0 ? Math.max(IDLE_COMPACT_FLOOR_TOKENS, minTokens) : IDLE_COMPACT_DEFAULT_TOKENS };
}
function tierOf(cache2, billing) {
  if (cache2.config.pin !== null) return { tier: cache2.config.pin.tier, from: "pin", isEstimate: false };
  if (cache2.tier !== null && cache2.tierBilling === billing) return { tier: cache2.tier, from: "switch", isEstimate: false };
  return { tier: billing === "plan" ? "1h" : "5m", from: "default", isEstimate: true };
}
function addRequest(cache2, usage, at) {
  const last = { read: usage.cache_read_input_tokens, write: usage.cache_creation_input_tokens, input: usage.input_tokens };
  if (last.read === 0 && last.write === 0 && last.input === 0) return cache2;
  const counts = cache2.sessionCounts;
  const lastAt = last.read + last.write > 0 ? at : cache2.lastRequestAt;
  return {
    ...cache2,
    lastRequestAt: lastAt,
    lastRequest: last,
    sessionCounts: { read: counts.read + last.read, write: counts.write + last.write, input: counts.input + last.input }
  };
}
var rateOf = (usdCost, contextTokens) => contextTokens > 0 ? usdCost / contextTokens : null;
function takeSwitch(cache2, change, at, hasSwitched) {
  const out = {
    ...cache2,
    tier: change.ttl,
    tierAt: at,
    tierBilling: change.billing,
    rateModel: change.model,
    ratePerToken: rateOf(change.usd, change.contextTokens)
  };
  return hasSwitched ? { ...out, lastRequestAt: null } : out;
}
function forfeitFor(cache2, model) {
  return cache2.rateModel === model ? cache2 : { ...cache2, lastRequestAt: null, rateModel: model, ratePerToken: null };
}
function takeRate(cache2, usdCost, contextTokens, model) {
  return { ...cache2, ratePerToken: rateOf(usdCost, contextTokens), rateModel: model };
}
function afterCompact(cache2) {
  return { ...cache2, lastRequestAt: null, lastRequest: null };
}
var cachedOf = (cache2) => cache2.lastRequest === null ? 0 : cache2.lastRequest.read + cache2.lastRequest.write;
var reuseOf = (counts) => {
  const all = counts === null ? 0 : counts.read + counts.write + counts.input;
  return counts === null || all === 0 ? null : counts.read / all * 100;
};
function cacheView(cache2, billing, now, contextTokens = null) {
  const tier = tierOf(cache2, billing);
  const endsAt = cache2.lastRequestAt === null ? null : cache2.lastRequestAt + TTL_MS[tier.tier];
  const leftMs = endsAt === null || now >= endsAt ? null : endsAt - now;
  const cached2 = cachedOf(cache2);
  return {
    tier,
    state: leftMs === null ? "cold" : "warm",
    leftMs,
    reuseLast: reuseOf(cache2.lastRequest),
    reuseSession: reuseOf(cache2.sessionCounts),
    cached: cached2,
    rewriteUsd: cache2.ratePerToken !== null && cached2 > 0 ? cached2 * cache2.ratePerToken : null,
    isClosing: leftMs !== null && cached2 >= WARN_MIN_TOKENS && leftMs <= closeMs(cache2, billing, contextTokens)
  };
}
function isIdleSurfaceOf(surfaces) {
  return surfaces.some((surface) => IDLE_COMPACT_SURFACES.has(surface));
}
function selfCompacts(cache2, billing, contextTokens) {
  return cache2.config.isIdleSurface && tierOf(cache2, billing).tier === "1h" && !cache2.config.isIdleCompactOff && contextTokens !== null && contextTokens >= cache2.config.idleMinTokens;
}
function closeMs(cache2, billing, contextTokens) {
  const tier = tierOf(cache2, billing).tier;
  return tier === "1h" && selfCompacts(cache2, billing, contextTokens) ? SELF_CLOSE_MS : CLOSE_MS[tier];
}
function toastAt(cache2, billing, contextTokens) {
  return cache2.lastRequestAt !== null && tierOf(cache2, billing).tier === "1h" && cachedOf(cache2) >= WARN_MIN_TOKENS ? cache2.lastRequestAt + TTL_MS["1h"] - closeMs(cache2, billing, contextTokens) : null;
}
function needsTick(cache2, billing, now) {
  if (cache2.lastRequestAt === null) return false;
  const endsAt = cache2.lastRequestAt + TTL_MS[tierOf(cache2, billing).tier];
  if (now >= endsAt) return now < endsAt + 1e3;
  return (now - cache2.lastRequestAt) % 6e4 < 1e3 || endsAt - now <= CLOSE_MS[tierOf(cache2, billing).tier];
}
function minutesLeftText(ms) {
  return `${Math.ceil(ms / 6e4)}m`;
}
function reuseTone(percent) {
  return toneOf(100 - percent);
}
function cacheLine(cacheState) {
  const line = cacheState.state === "warm" ? [{ text: `warm ${cacheState.tier.isEstimate ? "\u2248" : ""}${minutesLeftText(cacheState.leftMs ?? 0)}`, tone: "ok" }] : [{ text: "cold", tone: "warn" }];
  if (cacheState.reuseLast !== null) {
    const [filled, empty] = barText(cacheState.reuseLast);
    const tone = reuseTone(cacheState.reuseLast);
    line.push({ text: " " }, { text: filled, tone }, { text: empty, tone: "dim" }, { text: ` ${Math.round(cacheState.reuseLast)}% reused`, tone });
  }
  if (cacheState.cached > 0) line.push({ text: ` \xB7 ${tokensText(cacheState.cached)} cached` });
  if (cacheState.rewriteUsd !== null) line.push({ text: ` \xB7 rewrite \u2248 ${usdText(cacheState.rewriteUsd)}` });
  return line;
}

// hooks/band/info.ts
var dimText = (text) => [{ text, tone: "dim" }];
function infoItems(input) {
  const items = [];
  const model = input.session.model;
  if (model !== null) {
    const family = modelParts(model)?.family;
    const name = family === void 0 ? { text: modelText(model, true) } : { text: modelText(model, true), tone: family };
    const effort = effortText(input.session);
    items.push({ keep: 6, forms: [effort === null ? [name] : [name, { text: ` \u25D1 ${effort}`, tone: "dim" }]] });
  }
  if (input.cache.sessionCounts.read + input.cache.sessionCounts.write > 0) {
    const cacheState = cacheView(input.cache, billingOf(input.usage.rateWindows), input.now, input.usage.contextTokens);
    items.push({ keep: 4, forms: [dimText(cacheState.leftMs === null ? "cache cold" : `cache warm ${cacheState.tier.isEstimate ? "\u2248" : ""}${minutesLeftText(cacheState.leftMs)}`)] });
  }
  const totals = input.totals;
  if (totals !== void 0 && totals.stepMs > 0) items.push({ keep: 3, forms: [dimText(`\u2248${Math.round(totals.stepOutput / (totals.stepMs / 1e3))} tok/s avg`)] });
  const { you, claude } = timesOf(input, true);
  if (you !== null && claude !== null) items.push({ keep: 1, forms: [dimText(`${claude}${TIMES_JOIN}${you}`), dimText(you)] });
  else if (you !== null || claude !== null) items.push({ keep: 1, forms: [dimText(you ?? claude ?? "")] });
  if (input.usage.startedAt !== null) items.push({ keep: 5, forms: [dimText(minutesText(input.now - input.usage.startedAt))] });
  return items;
}
function infoRows(input, upTo) {
  const items = infoItems(input);
  const form = items.map(() => 0);
  const shown = items.map(() => true);
  for (; ; ) {
    const kept = items.flatMap((item2, i) => shown[i] ? [item2.forms[form[i] ?? 0] ?? []] : []);
    const rows = packRows(kept, input.columns);
    if (rows !== null && rows.length <= upTo) return rows;
    let lowest = -1;
    items.forEach((item2, i) => {
      if (shown[i] && (lowest === -1 || item2.keep < (items[lowest]?.keep ?? Infinity))) lowest = i;
    });
    const item = items[lowest];
    if (item === void 0) return [];
    if ((form[lowest] ?? 0) < item.forms.length - 1) form[lowest] = (form[lowest] ?? 0) + 1;
    else shown[lowest] = false;
  }
}

// hooks/skip/constants.ts
var SKIP_ASK_KEY = "skip-ask";
var OPTION_KEY = "alfred-mods.leave_out_skipped_hooks";
var OPTION_TITLE = "Leave out hooks a managed plugin skips";
var INITIAL_SKIP_ASK = { isSkipped: false, isAskUp: false };
var ASK_TEXT = "\u26A0 hooks skipped by a managed plugin \xB7 leave them out? ";
var ASK_BUTTONS = {
  leave: { key: "skip-leave", label: "Leave out", hotkey: "5", command: "/inspect skip leave" },
  never: { key: "skip-never", label: "Don't ask again", hotkey: "6", command: "/inspect skip never" }
};
var SKIP_WORDS = { leave: "leave", never: "never" };
var SKIP_USAGE = "/inspect skip leave leaves out the hooks a managed plugin skips, /inspect skip never stops the question.";
var LEFT_OUT_TEXT = "Left out the hooks a managed plugin skips: the mod reloads without them.";
var NEVER_TEXT = "Will not ask again about hooks a managed plugin skips. Change '" + OPTION_TITLE + "' in /config any time.";
var NEVER_UNSAVED_TEXT = "The answer was not saved, so the question may return next session. Change '" + OPTION_TITLE + "' in /config any time.";

// hooks/band/working.ts
function underButton(input, button2, command) {
  if (input.under === void 0) return { button: button2 };
  if (input.under.buttons === "text") return { text: command, tone: "dim" };
  const { hotkey: _hotkey, plain: _plain, ...rest } = button2;
  return { button: { ...rest, label: command } };
}
function withToday(input, line, after) {
  const usage = input.usage;
  if (input.mode !== "full" || usage.todayUsd === null || usage.costUsd === null) return line;
  const full = [...line, { text: ` \xB7 today ${usdText(usage.todayUsd)}` }];
  return widthOf([...full, ...after]) <= input.columns ? full : line;
}
function withTimes(input, line) {
  for (const upTo of [2, 1]) {
    const full = [...line, ...times(input, upTo)];
    if (widthOf(full) <= input.columns) return full;
  }
  return line;
}
function turnPart(input, isNarrow, isFailuresShown) {
  const turn = input.turns[input.turns.length - 1];
  if (turn === void 0) return [];
  const ok = turn.endReason === "answer";
  const line = [{ text: ok ? "\u2713" : "\u2717", tone: ok ? "ok" : "fail" }, { text: ` Turn ${turn.turnNumber} \xB7 ${durationText(turn.durationMs)}` }];
  if (isNarrow) return line;
  line.push({ text: ` \xB7 ${turn.toolCalls} ${turn.toolCalls === 1 ? "tool" : "tools"}` });
  if (turn.toolFailures > 0 && !isFailuresShown) line.push({ text: ` \xB7 ${turn.toolFailures} \u2717`, tone: "fail" });
  return line;
}
function lastTurn(input, isNarrow) {
  const line = turnPart(input, isNarrow, false);
  return isNarrow || input.mode === "full" ? line : [...line, ...times(input)];
}
var agentCount2 = (count2) => `${count2} ${count2 === 1 ? "agent" : "agents"}`;
function planTail(input, isRowDrawn) {
  const parts = [];
  const hasRow = isRowDrawn && input.plan !== null;
  if (input.plan !== null && !hasRow) parts.push([{ text: "PLAN", tone: "plan" }, { text: ` ${input.plan.finished}/${input.plan.total}` }]);
  if (input.score !== null && !(hasRow && input.isPlanScore !== false)) parts.push(scoreSeg(input.score, input.scoreLevel ?? null));
  if (parts.length === 0) return [];
  return [{ text: ROW_JOIN, tone: "dim" }, ...parts.flatMap((line, i) => i === 0 ? line : [{ text: " \xB7 " }, ...line])];
}
function bashPart(input) {
  const bash = [];
  const calls = input.live.runningCalls.filter((call) => call.tool === "Bash");
  const newest = calls[calls.length - 1];
  if (newest !== void 0) {
    bash.push({ text: `${ROW_JOIN}Bash \u25B8 ${newest.label} ${elapsedText(input.now - newest.startedAt)}` });
    if (calls.length > 1) bash.push({ text: ` +${calls.length - 1}`, tone: "dim" });
  }
  return bash;
}
var agentParts = (running) => running.map((agent) => ({ text: agent.action === null ? `${ROW_JOIN}${agent.type}` : `${ROW_JOIN}${agent.type} \u25B8 ${agent.action}` }));
function foldedParts(parts, kept) {
  const rest = parts.length - kept;
  return [...parts.slice(0, kept), ...rest > 0 ? [{ text: ` +${agentCount2(rest)}`, tone: "dim" }] : []];
}
function turnHead(input, isNarrow, running) {
  const took = elapsedText(input.now - (input.live.startedAt ?? input.now));
  const count2 = input.mode === "full" ? ` \xB7 ${input.live.toolCalls} ${input.live.toolCalls === 1 ? "tool" : "tools"}` : "";
  const turnNumber = input.session.turnCount + 1;
  return input.isWorking ? { text: isNarrow ? `\u27F3 Turn ${turnNumber} ${took}` : `\u27F3 Turn ${turnNumber} \xB7 ${took}${count2}`, bold: true } : { text: `\u27F3 ${agentCount2(running.length)}`, bold: true };
}
function workingLine(input, isNarrow) {
  const running = input.agents.filter((agent) => isLive(agent.status));
  const plan = input.mode === "full" ? null : input.plan;
  if (plan !== null && isNarrow) return narrowPlan(plan, running.length);
  const head = turnHead(input, isNarrow, running);
  if (isNarrow) return input.isWorking && running.length > 0 ? [head, { text: ` \xB7 ${agentCount2(running.length)}` }] : [head];
  const bash = bashPart(input);
  const parts = agentParts(running);
  const lead = plan === null ? [head] : planLine(plan, Infinity);
  for (let kept = parts.length; kept >= 0; kept--) {
    const line = [...lead, ...foldedParts(parts, kept), ...bash];
    if (widthOf(line) <= input.columns) return line;
  }
  if (plan === null) return [head, ...foldedParts(parts, 0), ...bash];
  return [...planLine(plan, input.columns - widthOf(foldedParts(parts, 0))), ...foldedParts(parts, 0)];
}
function turnForms(input, isNarrow, isPlanRowDrawn, isFailuresShown) {
  const running = input.agents.filter((agent) => isLive(agent.status));
  const forms = [];
  if (input.isWorking || running.length > 0) {
    const plan = input.mode === "full" ? null : input.plan;
    if (plan !== null && isNarrow) forms.push(narrowPlan(plan, running.length), narrowPlan(plan, 0));
    else if (isNarrow) {
      const head = turnHead(input, true, running);
      if (input.isWorking && running.length > 0) forms.push([head, { text: ` \xB7 ${agentCount2(running.length)}` }]);
      forms.push([head]);
    } else {
      const head = turnHead(input, false, running);
      const bash = bashPart(input);
      const parts = agentParts(running);
      const leads = plan === null ? [[head]] : planForms(plan);
      for (const lead of leads) {
        for (let kept = parts.length; kept >= 0; kept--) forms.push([...lead, ...foldedParts(parts, kept), ...bash]);
        if (parts.length > 0) forms.push([...lead, ...foldedParts(parts, 0)]);
        forms.push(lead);
      }
      if (plan !== null) forms.push(narrowPlan(plan, running.length), narrowPlan(plan, 0));
      else if (input.isWorking) forms.push([turnHead(input, true, running)]);
    }
  } else if (input.turns.length > 0) {
    const tail = planTail(input, isPlanRowDrawn);
    const full = turnPart(input, false, isFailuresShown);
    const timed = input.mode === "full" ? full : [...full, ...times(input)];
    const narrow = turnPart(input, true, isFailuresShown);
    if (isNarrow) forms.push([...narrow, ...tail], narrow);
    else {
      const wide = input.mode === "full" ? [timed] : [timed, full];
      for (const form of wide) forms.push([...form, ...tail], form);
      forms.push(narrow);
    }
  }
  const seen = /* @__PURE__ */ new Set();
  return forms.filter((form) => {
    const key2 = JSON.stringify(form);
    if (form.length === 0 || seen.has(key2)) return false;
    seen.add(key2);
    return true;
  });
}
function spinnerSuffix(spinner) {
  const parts = [];
  const row2 = spinner.agents.find((agent) => agent.id === spinner.requestId);
  if (row2 !== void 0) {
    if (row2.action !== null) parts.push(fitLine(row2.action, 40));
    if (row2.contextTokens !== null) parts.push(`ctx ${tokensText(row2.contextTokens)}`);
  } else {
    const newest = spinner.live.runningCalls[spinner.live.runningCalls.length - 1];
    if (newest !== void 0) parts.push(fitLine(actionOf(newest.tool, newest.label), 40));
    if (spinner.percent !== null) parts.push(percentText(spinner.percent));
    const liveCount = spinner.agents.filter((agent) => isLive(agent.status)).length;
    if (liveCount > 0) parts.push(agentCount2(liveCount));
  }
  return parts.length === 0 ? null : parts.join(" \xB7 ");
}
function cacheWarning(input, hasHotkey) {
  if (input.isWorking) return null;
  const cacheState = cacheView(input.cache, billingOf(input.usage.rateWindows), input.now, input.usage.contextTokens);
  if (!cacheState.isClosing) return null;
  const button2 = hasHotkey ? { key: "compact", label: "Compact", hotkey: "3", tone: "cache" } : { key: "compact", label: "Compact", tone: "cache" };
  return [{ text: `\u26A0 cache cold in ${cacheState.tier.isEstimate ? "\u2248" : ""}${minutesLeftText(cacheState.leftMs ?? 0)} `, tone: "warn" }, underButton(input, button2, "/compact")];
}
function handoffAsk(input) {
  if (input.handoffAskStep === void 0 || input.handoffAskStep === null) return null;
  return [{ text: `\u26A0 ctx past ${input.handoffAskStep}% `, tone: "warn" }, underButton(input, { key: "handoff", label: "Handoff", hotkey: "4", tone: "handoff" }, "/auto-handoff now")];
}
function skipAsk(input) {
  if (input.isSkipAskUp !== true) return null;
  const { leave, never } = ASK_BUTTONS;
  return [
    { text: ASK_TEXT, tone: "warn" },
    underButton(input, { key: leave.key, label: leave.label, hotkey: leave.hotkey, tone: "warn" }, leave.command),
    { text: " " },
    underButton(input, { key: never.key, label: never.label, hotkey: never.hotkey, tone: "warn" }, never.command)
  ];
}
function withPlanTail(input, line, isRowDrawn) {
  const full = [...line, ...planTail(input, isRowDrawn)];
  return line.length > 0 && widthOf(full) <= input.columns ? full : line;
}

// hooks/band/band.ts
function statusText(facts) {
  const parts = [
    facts.recLevel === "off" || facts.isBandShown ? null : REC_TEXT,
    !facts.isBandShown && facts.percent !== null && Math.round(facts.percent) >= 60 ? `ctx ${percentText(facts.percent)}` : null,
    facts.newFailures > 0 ? `\u2717 ${facts.newFailures} new` : null
  ].filter((part) => part !== null);
  return parts.length === 0 ? null : parts.join(" \xB7 ");
}
function underRows(viewport, chrome) {
  if (viewport.isFullscreen !== true) return viewport.rows;
  return Math.max(2, Math.floor(viewport.rows / 2) - 6 - (chrome.hasStatusLine ? 2 : 0) - (chrome.isPinned ? 1 : 0));
}
var KEEP_ALL = { modes: "own", infoUpTo: 2, isPlaceKept: true, toolRowsKept: Infinity, isUsageKept: true, isPlanKept: true };
function bandLines(input) {
  if (input.mode === "off") return [];
  const max = input.maxRows;
  if (max === void 0) return bandRows(input, KEEP_ALL);
  const noPlace = { ...KEEP_ALL, isPlaceKept: false };
  const joined = { ...noPlace, modes: "joined" };
  for (const keep of [KEEP_ALL, noPlace, joined, { ...joined, infoUpTo: 1 }]) {
    const lines = bandRows(input, keep);
    if (lines.length <= max) return lines;
  }
  const core = { modes: "joined", infoUpTo: 1, isPlaceKept: false, toolRowsKept: 0, isUsageKept: true, isPlanKept: true };
  const coreLines = bandRows(input, core);
  if (coreLines.length <= max) return bandRows(input, { ...core, toolRowsKept: max - coreLines.length });
  for (const keep of [{ ...core, isUsageKept: false }, { ...core, isUsageKept: false, isPlanKept: false }, { ...core, modes: "none", isUsageKept: false, isPlanKept: false }]) {
    const lines = bandRows(input, keep);
    if (lines.length <= max) return lines;
  }
  return bandRows(input, { modes: "none", infoUpTo: 0, isPlaceKept: false, toolRowsKept: 0, isUsageKept: false, isPlanKept: false });
}
function bandRows(input, keep) {
  const body = bandBody(input, input.columns < 100, keep);
  const lead = leadLines(input, failuresItem(input), { forms: body.turnForms, reserveCells: failuresReserve(input) });
  return [...body.before, ...lead.lines, ...lead.isTurnTaken || body.turn.length === 0 ? [] : [body.turn], ...body.rows];
}
function failuresReserve(band) {
  return cellsOf2([{ text: ROW_JOIN }, ...failuresItem({ ...band, newFailures: FAILURES_RESERVE_COUNT, isWorking: false })]);
}
function failuresItem(band) {
  if (band.isWorking || band.newFailures === 0) return [];
  return [{ text: `\u2717 ${band.newFailures} new `, tone: "fail" }, underButton(band, { key: "inspect", label: "Inspect", hotkey: "1" }, "/inspect")];
}
function bandBody(band, isNarrow, keep) {
  const usage = band.usage;
  const isFullKnown = band.mode === "full" && (band.session.model !== null || usage.rateWindows.length > 0);
  const sources = sourceLines(band, keep.modes);
  if (band.turns.length === 0 && usage.contextPercent === null && !isFullKnown) return { before: [], turn: [], turnForms: [], rows: sources };
  const invalid = band.isPlanInvalid ? [{ text: ROW_JOIN, tone: "dim" }, { text: "plan file invalid", tone: "warn" }] : [];
  const gaugeLine = isNarrow ? narrowGauges(usage, band.runway) : withToday(band, gauges(band), invalid);
  const line2 = [...gaugeLine, ...invalid];
  const head = keep.infoUpTo > 0 && band.mode === "full" ? infoRows(band, keep.infoUpTo) : [];
  const place = head.length > 0 && keep.isPlaceKept ? placeRow(band) : [];
  const counts = head.length > 0 && keep.isUsageKept ? usageRow(band) : [];
  const info = head.length === 0 ? [] : [
    ...place,
    ...keep.isPlanKept ? planRow(band) : [],
    ...counts,
    ...band.isToolsOpen === true ? toolRows(band).slice(0, keep.toolRowsKept) : []
  ];
  const pace = fiveHourPace(band);
  const isHot = (band.runway?.percent ?? usage.contextPercent ?? 0) >= 60 || usage.rateWindows.some((rateWindow) => rateWindow.percentUsed >= 60) || pace !== null && pace !== "on-pace";
  const agentsRun = band.agents.some((agent) => isLive(agent.status));
  const warning = cacheWarning(band, true);
  const ask = handoffAsk(band);
  const skip = skipAsk(band);
  if (!isHot && band.newFailures === 0 && !band.isWorking && !agentsRun && warning === null && ask === null && skip === null) {
    if (band.mode === "full") return { before: [], turn: [], turnForms: [], rows: [...head, [...gaugeLine, ...invalid], ...sources, ...info] };
    const calm = isNarrow ? gaugeLine : withTimes(band, gaugeLine);
    const dim = (line) => line.map((seg) => "text" in seg ? { text: seg.text, tone: "dim" } : seg);
    return { before: [], turn: [], turnForms: [], rows: [[...dim(calm), ...invalid], ...sources.map(dim), ...info.map(dim)] };
  }
  const isPlanRowDrawn = head.length > 0 && keep.isPlanKept;
  const isFailuresShown = failuresItem(band).length > 0;
  if (band.isWorking) return { before: [], turn: workingLine(band, isNarrow), turnForms: turnForms(band, isNarrow, isPlanRowDrawn, isFailuresShown), rows: [...head, line2, ...sources, ...info] };
  const items = [warning, ask, skip].filter((item) => item !== null && item.length > 0);
  const joined = items.flatMap((item, i) => i === 0 ? item : [{ text: "    " }, ...item]);
  const action = items.length === 0 ? [] : band.under !== void 0 && cellsOf2(joined) > band.columns ? items : [joined];
  const first = agentsRun ? workingLine(band, isNarrow) : withPlanTail(band, lastTurn(band, isNarrow), isPlanRowDrawn);
  const nonEmpty = (rows) => rows.filter((segs) => segs.length > 0);
  const turn = { turn: first, turnForms: turnForms(band, isNarrow, isPlanRowDrawn, isFailuresShown) };
  return band.under === void 0 ? { before: [], ...turn, rows: nonEmpty([...head, line2, ...sources, ...info, ...action]) } : { before: action, ...turn, rows: nonEmpty([...head, line2, ...sources, ...info]) };
}

// hooks/statusline/effects.ts
var statusLineMemory = { last: null, isBandShown: false };
function setBandShown(isShown) {
  statusLineMemory.isBandShown = isShown;
}
function isStatusLinePinned() {
  const last = statusLineMemory.last;
  return typeof last === "string" && last !== "";
}
async function syncStatusLine($) {
  const usage = await readUsage($);
  const runway = runwayOf(await readStack($), usage, (await readSession($)).model);
  const raw = statusText({
    percent: runway?.percent ?? usage.contextPercent,
    newFailures: (await readFailures($)).filter((failure) => failure.isNew).length,
    recLevel: (await readRec($)).level,
    isBandShown: statusLineMemory.isBandShown
  });
  const text = raw === null ? void 0 : mask(raw);
  if (text === statusLineMemory.last) return;
  statusLineMemory.last = text;
  $.ui.status(text);
}

// hooks/calls/effects.ts
async function trackToolCall2($, e, next, calls, pending) {
  const ran = await trackToolCall($, e, next, calls, pending);
  await syncStatusLine($);
  return ran;
}
async function notePermissionDenied2($, e, next, calls) {
  const answered = await notePermissionDenied($, e, next, calls);
  await syncStatusLine($);
  return answered;
}

// hooks/cache/effects.ts
import { atom as atom10, read as read10, update as update10 } from "claude-code";

// hooks/effort/effects.ts
import { atom as atom9, read as read9, update as update9 } from "claude-code";

// hooks/effort/constants.ts
var EFFORT_LEVELS = ["low", "medium", "high", "xhigh", "max"];
var SAVED_LEVELS = ["low", "medium", "high", "xhigh"];
var NO_LEVEL_WORDS = ["auto", "unset"];
var CLEAR_PICK_WORD = "auto";
var REREAD_WINDOW_MS = 3e4;
var NO_XHIGH = ["low", "medium", "high", "max"];
var newer = (fallback) => ({ fallback, levels: EFFORT_LEVELS, readsUserTop: false });
var older = (fallback, levels = EFFORT_LEVELS) => ({ fallback, levels, readsUserTop: true });
var EFFORT_MODELS = {
  "fable 5.2": newer("medium"),
  "opus 5.5": newer("medium"),
  "sonnet 5.5": newer("medium"),
  "haiku 5.5": newer("medium"),
  "fable 5.1": older("high"),
  "fable 5": older("high"),
  "opus 5": older("high"),
  "sonnet 5": older("high"),
  "opus 4.8": older("high"),
  "opus 4.7": older("xhigh"),
  "opus 4.6": older("high", NO_XHIGH),
  "sonnet 4.6": older("high", NO_XHIGH)
};
var MODEL_DATE = /-\d{8}/;

// hooks/effort/effort.ts
var nameOf = (model) => {
  const parts = modelParts(model.replace(MODEL_DATE, ""));
  return parts === null ? "" : `${parts.family} ${parts.version}`;
};
var levelIn = (levels, value) => levels.find((level2) => level2 === value);
var rankOf = (level2) => EFFORT_LEVELS.indexOf(level2);
function entryOf2(settings, name) {
  const all = isRecord2(settings.modelSettings) ? settings.modelSettings : {};
  const entry = Object.entries(all).find(([model]) => nameOf(model) === name)?.[1];
  return isRecord2(entry) ? entry : {};
}
function savedLevel(layers, name, model) {
  for (const source of SOURCES) {
    const settings = layers[source] ?? {};
    const top = source !== "user" || model.readsUserTop ? settings.effortLevel : void 0;
    const level2 = levelIn(SAVED_LEVELS, entryOf2(settings, name).effortLevel) ?? levelIn(SAVED_LEVELS, top);
    if (level2 !== void 0) return level2;
  }
  return void 0;
}
function capOf(layers, name) {
  const caps = SOURCES.map((source) => {
    const settings = layers[source] ?? {};
    return levelIn(EFFORT_LEVELS, entryOf2(settings, name).maxEffortLevel) ?? levelIn(EFFORT_LEVELS, settings.maxEffortLevel) ?? "max";
  });
  return caps.reduce((lowest, cap) => rankOf(cap) < rankOf(lowest) ? cap : lowest, "max");
}
function pickOf(args) {
  const word = args.trim().toLowerCase();
  if (word === CLEAR_PICK_WORD) return { kind: "clear" };
  const level2 = levelIn(EFFORT_LEVELS, word);
  if (level2 === void 0) return { kind: "none" };
  return { kind: SAVED_LEVELS.includes(level2) ? "saved" : "session", level: level2 };
}
function predictedEffort(input) {
  const name = nameOf(input.model);
  const model = EFFORT_MODELS[name];
  if (model === void 0) return null;
  const cap = capOf(input.layers, name);
  const word = input.envLevel?.trim().toLowerCase() ?? "";
  const isNoLevel = NO_LEVEL_WORDS.includes(word);
  if (isNoLevel && cap === "max") return null;
  const wanted = isNoLevel ? model.fallback : levelIn(EFFORT_LEVELS, word) ?? input.picked ?? savedLevel(input.layers, name, model) ?? model.fallback;
  const highest = Math.min(rankOf(wanted), rankOf(cap));
  return model.levels.filter((level2) => rankOf(level2) <= highest).at(-1) ?? null;
}

// hooks/effort/effects.ts
var INITIAL_PICK = { sessionLevel: null };
var pickAtom = atom9({ plugin: "alfred-mods", key: "effort" }, INITIAL_PICK, { shape: "effort-1" });
var effortMemory = {
  lastModel: null,
  generation: 0,
  rereadUntil: 0,
  pickerBase: void 0
};
async function predictFor($, model, typed) {
  const layers = {};
  for (const source of SOURCES) layers[source] = await $.settings.read({ source }).catch(() => ({}));
  const envLevel = await $.env.get("CLAUDE_CODE_EFFORT_LEVEL").catch(() => void 0);
  const { sessionLevel } = await read9($, pickAtom);
  return predictedEffort({ model, envLevel, layers, picked: typed ?? sessionLevel ?? void 0 });
}
async function guessEffort($, typed) {
  try {
    const generation = effortMemory.generation;
    const { model, effortFrom } = await readSession($);
    if (model === null || effortFrom === "step") return;
    await setEffortGuess($, model, await predictFor($, model, typed), () => effortMemory.generation === generation);
  } catch {
  }
}
async function followModel($) {
  try {
    const model = await $.session.model();
    const last = effortMemory.lastModel;
    effortMemory.lastModel = model;
    if (last === null || last === model) return null;
    await setModel($, model);
    await guessEffort($);
    return model;
  } catch {
    return null;
  }
}
async function trackEffortCommand($, e, next) {
  const done = await next(e);
  try {
    const pick = pickOf(e.args);
    effortMemory.generation += 1;
    effortMemory.rereadUntil = await $.clock.now() + REREAD_WINDOW_MS;
    const { model } = await readSession($);
    if (pick.kind === "none") {
      effortMemory.pickerBase = model === null ? void 0 : await predictFor($, model);
      await guessEffort($);
      return done;
    }
    effortMemory.pickerBase = void 0;
    const sessionLevel = pick.kind === "session" ? pick.level : null;
    await update9($, pickAtom, () => ({ sessionLevel }));
    await releaseEffort($);
    await guessEffort($, pick.kind === "clear" ? void 0 : pick.level);
  } catch {
  }
  return done;
}
async function rereadEffortIfDue($, now) {
  if (now >= effortMemory.rereadUntil) return;
  try {
    const { model, effortFrom } = await readSession($);
    const base = effortMemory.pickerBase;
    if (model !== null && effortFrom === "step" && base !== void 0 && await predictFor($, model) !== base) {
      effortMemory.pickerBase = void 0;
      await releaseEffort($);
    }
  } catch {
  }
  await guessEffort($);
}

// hooks/cache/effects.ts
var INITIAL_CACHE = {
  tier: null,
  tierAt: null,
  tierBilling: null,
  config: { pin: null, isIdleCompactOff: false, idleMinTokens: IDLE_COMPACT_DEFAULT_TOKENS, isIdleSurface: false },
  ratePerToken: null,
  rateModel: null,
  lastRequestAt: null,
  lastRequest: null,
  sessionCounts: { read: 0, write: 0, input: 0 },
  toastedForRequestAt: null
};
var cacheAtom = atom10({ plugin: "alfred-mods", key: "cache" }, INITIAL_CACHE, { shape: "cache-3" });
function readCache($) {
  return read10($, cacheAtom);
}
function updateCache($, change) {
  return update10($, cacheAtom, change);
}
function resetCache($) {
  return update10($, cacheAtom, () => INITIAL_CACHE);
}
async function readCacheConfig($) {
  const config = {
    pin: pinOf({
      force5m: await $.env.get("FORCE_PROMPT_CACHING_5M"),
      ttl: await $.env.get("CLAUDE_CODE_PROMPT_CACHE_TTL"),
      setting: await $.settings.read({ key: "promptCacheTtl" }),
      enable1h: await $.env.get("ENABLE_PROMPT_CACHING_1H")
    }),
    ...idleOf({
      idleCompaction: await $.settings.read({ key: "idleCompaction" }),
      autoCompactEnabled: await $.settings.read({ key: "autoCompactEnabled" }),
      disableAutoCompact: await $.env.get("DISABLE_AUTO_COMPACT"),
      minTokens: await $.env.get("CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS")
    }),
    isIdleSurface: isIdleSurfaceOf(await $.session.surfaces())
  };
  if (JSON.stringify((await readCache($)).config) !== JSON.stringify(config)) await updateCache($, (cache2) => ({ ...cache2, config }));
}
async function armCacheToast($, pending) {
  pending.cacheToast?.cancel();
  pending.cacheToast = null;
  const cache2 = await readCache($);
  const usage = await readUsage($);
  const at = toastAt(cache2, billingOf(usage.rateWindows), usage.contextTokens);
  if (at === null) return;
  const wait = Math.max(0, at - await $.clock.now());
  pending.cacheToast = $.clock.after(Math.min(wait, TOAST_HOP_MS), () => {
    (wait > TOAST_HOP_MS ? armCacheToast($, pending) : toastCacheClosing($)).catch(() => void 0);
  });
}
async function toastCacheClosing($) {
  const stored = await readCache($);
  const usage = await readUsage($);
  const cacheState = cacheView(stored, billingOf(usage.rateWindows), await $.clock.now(), usage.contextTokens);
  if (cacheState.tier.tier !== "1h" || !cacheState.isClosing || stored.toastedForRequestAt === stored.lastRequestAt) return;
  if ((await readLive($)).turnId !== null) return;
  const rewrite = cacheState.rewriteUsd === null ? "" : ` (rewrite \u2248 ${usdText(cacheState.rewriteUsd)})`;
  toast($, `Cache cold in ${cacheState.tier.isEstimate ? "\u2248" : ""}${minutesLeftText(cacheState.leftMs ?? 0)}${rewrite}: press 3 to compact, or /inspect cache`);
  const lastAt = stored.lastRequestAt;
  await updateCache($, (storedCache) => ({ ...storedCache, toastedForRequestAt: lastAt }));
}
async function markCompacted($) {
  await updateCache($, afterCompact);
}
async function takeSwitchReport($, e, hasSwitched, pending) {
  const billing = billingOf((await readUsage($)).rateWindows);
  const now = await $.clock.now();
  const change = { ttl: e.cache_ttl, contextTokens: e.context_tokens, usd: e.estimated_cache_write_usd, model: e.to_model, billing };
  await updateCache($, (cache2) => takeSwitch(cache2, change, now, hasSwitched));
  await armCacheToast($, pending);
}
async function trackModelSwitch($, e, next, pending) {
  const done = await next(e);
  await setModel($, e.to_model);
  await guessEffort($);
  await takeSwitchReport($, e, true, pending);
  return done;
}
async function trackModelSwitchAsk($, e, next, pending) {
  const done = await next(e);
  if (done.block !== void 0 || done.permissionDecision === "deny" || done.permissionDecision === "ask") return done;
  await takeSwitchReport($, e, false, pending);
  return done;
}
async function forfeitCacheFor($, model) {
  await updateCache($, (cache2) => forfeitFor(cache2, model));
}
async function addCacheRequest($, usage, at) {
  await updateCache($, (cache2) => addRequest(cache2, usage, at));
}
async function takeResumeRate($, usd, tokens, model) {
  await updateCache($, (cache2) => takeRate(cache2, usd, tokens, model));
}

// hooks/context/effects.ts
import { atom as atom11, read as read11, update as update11 } from "claude-code";
var INITIAL_PARTS = NO_PARTS;
var partsAtom = atom11({ plugin: "alfred-mods", key: "parts" }, INITIAL_PARTS, { shape: "parts-3" });
function readParts($) {
  return read11($, partsAtom);
}
function updateParts($, change) {
  return update11($, partsAtom, change);
}
function resetParts($) {
  return update11($, partsAtom, () => INITIAL_PARTS);
}
var breakdownMemory = { lastAt: null };
var linkMemory = { ends: [] };
function linkEnds() {
  return linkMemory.ends;
}
async function findLinkedRules($, breakdown, root) {
  const unplaced = (breakdown.memoryFiles ?? []).filter((memoryFile) => memoryFile.type !== "AutoMem" && ruleName(memoryFile.path, memoryFile.type) === null && !/^CLAUDE(\.local)?\.md$/.test(baseName(memoryFile.path)));
  linkMemory.ends = [];
  if (unplaced.length === 0) return /* @__PURE__ */ new Set();
  const ends = [];
  const walk = async (dir, depth) => {
    const entries = await $.fs.list(dir).catch(() => []);
    for (const entry of entries) {
      const path = `${dir}/${entry.name}`;
      if (entry.isLink) {
        const real = (await $.fs.stat(path, { resolve: true }).catch(() => void 0))?.realPath;
        if (real !== void 0) ends.push(folderKey(real));
      } else if (entry.kind === "dir" && depth < 3) await walk(path, depth + 1);
    }
  };
  await walk(`${folderKey(root)}/.claude/rules`, 0);
  linkMemory.ends = ends;
  const found = /* @__PURE__ */ new Set();
  if (ends.length === 0) return found;
  for (const memoryFile of unplaced) {
    const real = (await $.fs.stat(memoryFile.path, { resolve: true }).catch(() => void 0))?.realPath;
    const file = real === void 0 ? null : slashed(real);
    if (file !== null && ends.some((end) => file === end || file.startsWith(`${end}/`))) found.add(memoryFile.path);
  }
  return found;
}
async function readBreakdown($) {
  let breakdown;
  try {
    breakdown = (await $.session.usage({ breakdown: "summary" })).context.breakdown;
  } catch {
    return null;
  }
  if (breakdown === void 0) return null;
  const now = await $.clock.now();
  const cwd = await $.session.cwd();
  const root = await readRootOrCwd($);
  const linked = await findLinkedRules($, breakdown, root);
  const next = partsOf(breakdown, cwd, now, linked, root, linkEnds());
  breakdownMemory.lastAt = now;
  await updateParts($, () => next);
  return breakdown;
}
function readBreakdownSoon($) {
  $.clock.after(0, () => {
    readBreakdown($).catch(() => void 0);
  });
}
async function trackRuleLoad($, e, next) {
  if (e.agent_id === void 0 && (e.load_reason === "path_glob_match" || e.load_reason === "nested_traversal")) {
    const root = await readRootOrCwd($);
    const entry = ruleEntry(e.file_path, e.memory_type, root, linkEnds()) ?? (e.load_reason === "path_glob_match" ? assumedRuleEntry(e.file_path, e.memory_type, root) : null);
    if (entry !== null) await addPathRules($, [entry]);
  }
  return next(e);
}
async function isBreakdownStale($) {
  return breakdownMemory.lastAt === null || await $.clock.now() - breakdownMemory.lastAt > 6e4;
}
function forgetBreakdown() {
  breakdownMemory.lastAt = null;
}

// hooks/handoff/effects.ts
import { atom as atom12, read as read12, update as update12 } from "claude-code";
var INITIAL_HANDOFF = {
  mode: "ask",
  threshold: 80,
  compactPoint: null,
  handledStep: null,
  isAskUp: false,
  lastSave: null,
  stackStatus: { state: "none", reason: null }
};
var handoffAtom = atom12({ plugin: "alfred-mods", key: "handoff" }, INITIAL_HANDOFF, { shape: "handoff-2" });
function readHandoff($) {
  return read12($, handoffAtom);
}
function updateHandoff($, change) {
  return update12($, handoffAtom, change);
}
function resetHandoff($) {
  return update12($, handoffAtom, () => INITIAL_HANDOFF);
}
var handoffMemory = {
  stoodDown: false,
  rearm: false,
  pointKey: null,
  saving: null,
  savedStep: null,
  armedAt: null,
  // The reads of the compaction point that gave no breakdown, for one model and window
  pointMiss: { key: null, count: 0 }
};
async function rearmAfterCompaction($) {
  handoffMemory.rearm = true;
  await updateHandoff($, (current) => current.isAskUp ? { ...current, isAskUp: false } : current);
}
async function applyHandoffSetting($) {
  const setting = { mode: settingsInForce().handoff, threshold: settingsInForce().handoffAt };
  await updateHandoff($, (current) => current.mode === setting.mode && current.threshold === setting.threshold ? current : { ...current, ...setting, isAskUp: setting.mode === "ask" && current.isAskUp });
}
async function compactPointOf($, window) {
  const key2 = `${(await readSession($)).model ?? ""}:${window}`;
  const known = (await readHandoff($)).compactPoint;
  if (handoffMemory.pointKey === key2 && known !== null) return known;
  if (handoffMemory.pointMiss.key !== key2) handoffMemory.pointMiss = { key: key2, count: 0 };
  const breakdown = await readBreakdown($);
  if (breakdown === null) {
    const count2 = ++handoffMemory.pointMiss.count;
    const point2 = count2 >= 3 ? window : null;
    if (point2 !== null) handoffMemory.pointKey = key2;
    await updateHandoff($, (current) => current.compactPoint === point2 ? current : { ...current, compactPoint: point2 });
    return window;
  }
  const point = breakdown.isAutoCompactEnabled && breakdown.autoCompactThreshold !== void 0 ? breakdown.autoCompactThreshold : window;
  handoffMemory.pointKey = key2;
  await updateHandoff($, (current) => current.compactPoint === point ? current : { ...current, compactPoint: point });
  return point;
}
function startSave($, by) {
  if (handoffMemory.saving !== null) return handoffMemory.saving;
  const saving = new Promise((resolve) => {
    $.clock.after(0, () => {
      writeHandoffFile($, by).then(resolve, () => resolve({ at: 0, isOk: false, reason: "unknown" })).finally(() => {
        handoffMemory.saving = null;
      });
    });
  });
  handoffMemory.saving = saving;
  return saving;
}
async function writeHandoffFile($, by) {
  const at = await $.clock.now();
  const before = await readHandoff($);
  let result;
  let percent = null;
  try {
    if (await isForeignFile($)) result = { at, isOk: false, reason: FOREIGN };
    else {
      const git = await $.process.run(["git", "--no-optional-locks", "status", "--porcelain=v1", "--branch"], { timeoutMs: 2e3 }).then(gitPart, (err) => gitPart(err instanceof Error ? err : new Error(String(err))));
      const input = await readSaveInput($, at, git);
      percent = input.percent;
      await $.fs.write(HANDOFF_PATH, maskForFile(handoffText(input)));
      result = { at, isOk: true, reason: null };
    }
  } catch (err) {
    result = { at, isOk: false, reason: (err instanceof Error ? err.message : String(err)).split("\n")[0] || "unknown" };
  }
  await updateHandoff($, (current) => ({ ...current, lastSave: result }));
  if (!result.isOk) {
    toast($, TOASTS.failed(result.reason ?? "unknown"));
    return result;
  }
  handoffMemory.savedStep = (await readHandoff($)).handledStep;
  if (!handoffMemory.stoodDown) handoffMemory.armedAt = at;
  if (by === "compact") toast($, TOASTS.compacting());
  else if (by === "press") toast($, handoffMemory.stoodDown ? TOASTS.savedOnly() : TOASTS.saved());
  else if (before.lastSave?.isOk !== true && percent !== null) toast($, TOASTS.autoFirst(percent));
  return result;
}
async function isForeignFile($) {
  if (!await $.fs.exists(HANDOFF_PATH)) return false;
  let text;
  try {
    text = await $.fs.read(HANDOFF_PATH);
  } catch {
    return true;
  }
  return text.split("\n")[0]?.trimEnd() !== MARKER;
}
async function readSaveInput($, at, git) {
  const stored = await readHandoff($);
  const usage = await readUsage($);
  const session = await readSession($);
  const plans = await readPlans($);
  const items = await readTasks($);
  const credited = creditedPlan(plans, (await readView($)).pinnedPlan, items.length > 0);
  let plan = credited === "tasks" ? "tasks" : null;
  let scores = null;
  if (credited !== null && credited !== "tasks" && credited.value !== null && plans.watchedSince !== null && credited.mtimeMs >= plans.watchedSince) {
    const view = (await planViewOf($, plans, items, credited, at)).view;
    if (view !== null) {
      const steps = view.rows.map((row2) => ({
        id: row2.step.id,
        title: row2.step.title,
        status: row2.step.status,
        actualMs: row2.actualMs,
        forecastMs: row2.forecastMs,
        notes: row2.notes.length
      }));
      plan = { file: credited.path ?? `${chosenPlansDir(FILE_PLANS_FOLDER)}/${credited.name}.json`, title: view.title, finished: view.finished, total: view.total, steps };
      const own = plans.scoreFiles.find((scoreFile) => scoreFile.value !== null && scoreFile.value.subject.kind === "plan" && scoreFile.value.subject.ref === credited.name);
      const ownScores = own === void 0 || own.value === null ? null : scoresView(own.value);
      if (own !== void 0 && ownScores !== null) {
        scores = { name: own.name, totals: ownScores.totals, open: ownScores.open.map((finding) => ({ id: finding.id, text: finding.text, severity: finding.severity })) };
      }
    }
  }
  const counted = Object.values(await readStats($));
  const isWorking = (await readLive($)).turnId !== null;
  return {
    at,
    percent: handoffPercent(stored, usage),
    threshold: stored.threshold,
    session: await $.session.id(),
    model: session.model,
    git,
    plan,
    scores,
    counts: {
      turn: session.turnCount + (isWorking ? 1 : 0),
      durationMs: usage.startedAt === null ? null : at - usage.startedAt,
      calls: counted.reduce((sum, stat) => sum + stat.calls, 0),
      failed: counted.reduce((sum, stat) => sum + stat.failed, 0),
      agents: (await readAgents($)).length,
      costUsd: usage.costUsd,
      isEstimate: usage.rateWindows.length > 0
    }
  };
}
async function saveNow($) {
  await updateHandoff($, (current) => current.isAskUp ? { ...current, isAskUp: false } : current);
  void startSave($, "press");
}
async function dismissAsk($) {
  await updateHandoff($, (current) => current.isAskUp ? { ...current, isAskUp: false } : current);
}
async function fillResumePrompt($) {
  const at = handoffMemory.armedAt;
  handoffMemory.armedAt = null;
  if (at === null || handoffMemory.stoodDown || await $.clock.now() - at > RESUME_WINDOW_MS) return;
  const draft = await $.prompt.read();
  if (draft.text.trim() === "" && (await $.prompt.fill({ text: RESUME_PROMPT })).isFilled) toast($, TOASTS.filled(at));
  else toast($, TOASTS.fallback(at));
}
async function stepHandoff($, tokens, window) {
  if (tokens === void 0) return;
  const percent = percentOf(tokens, await compactPointOf($, window));
  const stored = await readHandoff($);
  const steps = stepsOf(stored.threshold);
  if (handoffMemory.rearm) {
    handoffMemory.rearm = false;
    await updateHandoff($, (current) => ({ ...current, handledStep: stepUnder(percent, steps) }));
    return;
  }
  if (stored.mode === "off" || stored.stackStatus.state === "stood-down") return;
  const step = nextStep(stored.handledStep, percent, steps);
  if (step === null) return;
  await updateHandoff($, (handoff) => ({ ...handoff, handledStep: step, isAskUp: handoff.mode === "ask" }));
  if (stored.mode === "ask") toast($, TOASTS.ask(step));
  else void startSave($, "auto");
}
async function handoffStateLine($) {
  const stored = await readHandoff($);
  const usage = await readUsage($);
  const percent = handoffPercent(stored, usage);
  const ctx = percent === null ? "ctx \u2013" : `ctx ${percent}%`;
  if (stored.stackStatus.state === "stood-down") {
    const runway = runwayOf(await readStack($), usage, (await readSession($)).model);
    return `${runway === null ? ctx : `ctx ${runway.percent}% of ${tokensText(runway.resumeAt)}`} \xB7 handoff by Alfred Code`;
  }
  if (stored.mode === "off") return `Handoff: off \xB7 ${ctx}`;
  const saved = stored.lastSave?.isOk === true ? ` \xB7 last save ${clockText(stored.lastSave.at)} (${HANDOFF_PATH})` : "";
  return `Handoff: ${stored.mode} at ${stored.threshold}% \xB7 ${ctx}${saved}`;
}
async function followStatusFile($, text, id, inWindow) {
  let found = text === null ? null : parseStatus(text, id);
  if (found === null && inWindow && handoffMemory.stoodDown) found = { state: "stood-down", reason: null };
  const wasStoodDown = handoffMemory.stoodDown;
  handoffMemory.stoodDown = found?.state === "stood-down";
  const alfred = found === null || found.state === "runs" ? { state: "none", reason: null } : { state: found.state, reason: found.reason };
  await updateHandoff($, (current) => {
    if (current.stackStatus.state === alfred.state && current.stackStatus.reason === alfred.reason) return current;
    return { ...current, stackStatus: alfred, isAskUp: alfred.state === "stood-down" ? false : current.isAskUp };
  });
  if (!wasStoodDown || handoffMemory.stoodDown || handoffMemory.rearm) return;
  const usage = await readUsage($);
  if (usage.contextTokens !== null && usage.contextWindow !== null) await stepHandoff($, usage.contextTokens, usage.contextWindow);
}
function savedStep() {
  return handoffMemory.savedStep;
}
function forgetHandoffSteps() {
  handoffMemory.rearm = false;
  handoffMemory.savedStep = null;
}

// hooks/compaction/effects.ts
async function countCompaction($, pending) {
  pending.compactionsCounted++;
  retellRecNote();
  await rearmAfterCompaction($);
  const at = await $.clock.now();
  await noteCompaction($, at);
  await markCompacted($);
  await armCacheToast($, pending);
}
async function compactNow($, pending) {
  if (pending.isCompacting) {
    toast($, "Compact is already running.");
    return;
  }
  pending.isCompacting = true;
  const seen = pending.compactionsCounted;
  try {
    const done = await $.session.compact();
    if (done.skip !== void 0) toast($, `Compact skipped: ${done.skip}`);
    else if (pending.compactionsCounted === seen) await countCompaction($, pending);
  } catch (err) {
    toast($, `Compact did not run: ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    pending.isCompacting = false;
  }
}
async function trackCompaction($, e, next, pending) {
  const compacted = await next(e);
  if (e.agentId === void 0 && e.trigger !== "precompute" && compacted.skip === void 0) {
    await countCompaction($, pending);
    readBreakdownSoon($);
  }
  return compacted;
}
async function saveThenCompact($, pending) {
  const stored = await readHandoff($);
  await dismissAsk($);
  if (!(stored.lastSave?.isOk === true && savedStep() === stored.handledStep)) {
    if (!(await startSave($, "compact")).isOk) return;
  }
  await compactNow($, pending);
}
async function runHandoffCommand($, e, pending, refresh) {
  const args = e.args.trim().toLowerCase();
  if (args === "now") {
    await saveNow($);
    return { text: `Saving a handoff to ${HANDOFF_PATH}.` };
  }
  if (args === "compact") {
    void saveThenCompact($, pending);
    return { text: `Saving a handoff to ${HANDOFF_PATH}, then compacting.` };
  }
  if (args === "later") {
    if (!(await readHandoff($)).isAskUp) return { text: "No handoff ask is up." };
    await dismissAsk($);
    return { text: "The handoff ask is down until the next step." };
  }
  const mode = MODES.find((mode2) => mode2 === args);
  if (mode !== void 0) return { text: mask(await writeUserField($, "handoff", mode)) };
  const at = /^(?:at(?:\s+(.*))?|(\d.*))$/.exec(args);
  if (at !== null) {
    const word = at[1] ?? at[2] ?? "";
    const percent = /^\d+$/.test(word) ? Number(word) : NaN;
    if (!isThreshold(percent)) return { text: `The first ask takes a whole number from 10 to 95.
${handoffUsage(sourceFileName("user", isConfigDirSet()))}` };
    return { text: mask(await writeUserField($, "handoffAt", percent)) };
  }
  await refresh();
  const state = await handoffStateLine($);
  const from = resolvedSettings()?.from;
  const sources = (await readHandoff($)).stackStatus.state === "stood-down" || from === void 0 ? "" : ` \xB7 mode from ${sourceLabel(from.handoff, "/auto-handoff", isConfigDirSet())} \xB7 first ask from ${sourceLabel(from.handoffAt, "/auto-handoff", isConfigDirSet())}`;
  return { text: mask(`${state}${sources}
${handoffUsage(sourceFileName("user", isConfigDirSet()))}`) };
}

// hooks/band/effects.ts
import { atom as atom18, read as read18, update as update18 } from "claude-code";

// hooks/kit/kit.ts
var kitPathOf = (root) => `${withoutTrailingSeparators(root)}/${KIT_FILE}`;
function wholeOf(value, min, max) {
  const count2 = typeof value === "number" ? value : typeof value === "string" && WHOLE_NUMBER.test(value) ? Number(value) : 0;
  return Number.isInteger(count2) && count2 >= min && count2 <= max ? count2 : null;
}
function valueOf(name, value) {
  if (KIT_SWITCH_NAMES.includes(name)) return value === KIT_ON || value === KIT_OFF ? value : null;
  if (name === KIT_NAMES.passScore) return wholeOf(value, PASS_SCORE_MIN, PASS_SCORE_MAX);
  if (name === KIT_NAMES.scoringRounds || name === KIT_NAMES.scoringStall) return wholeOf(value, SCORING_COUNT_MIN, SCORING_COUNT_MAX);
  if (name === KIT_NAMES.scoringEnd) return value === SCORING_END.rounds || value === SCORING_END.level ? value : null;
  return typeof value === "string" && KIT_MODEL_NAMES.includes(value) ? value : null;
}
var KNOWN_NAMES = [
  ...KIT_SWITCH_NAMES,
  KIT_NAMES.passScore,
  KIT_NAMES.scoringEnd,
  KIT_NAMES.scoringRounds,
  KIT_NAMES.scoringStall,
  ...KIT_MODEL_ROLES.map(([, name]) => name)
];
function parseKitSettings(text) {
  if (text.length > KIT_FILE_MAX_CHARS) return null;
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord2(parsed)) return null;
  const values = {};
  for (const name of KNOWN_NAMES) {
    const old = KIT_OLD_NAMES[name];
    const spelling = Object.hasOwn(parsed, name) || old === void 0 ? name : old;
    if (!Object.hasOwn(parsed, spelling)) continue;
    const value = valueOf(name, parsed[spelling]);
    if (value !== null) values[name] = value;
  }
  return values;
}
function isKitOn(values, name) {
  return values[name] === KIT_ON;
}
function kitPassScore(values) {
  if (!isKitOn(values, KIT_NAMES.scoring)) return null;
  const score = values[KIT_NAMES.passScore];
  return typeof score === "number" ? score : null;
}
function kitScoringEnd(values) {
  if (values[KIT_NAMES.scoringEnd] === SCORING_END.level) {
    const stall = values[KIT_NAMES.scoringStall];
    return { end: "level", stall: typeof stall === "number" ? stall : KIT_SCORING_STALL };
  }
  const rounds = values[KIT_NAMES.scoringRounds];
  return { end: "rounds", rounds: typeof rounds === "number" ? rounds : KIT_SCORING_ROUNDS };
}

// hooks/band/modes.ts
var plain = (seg) => ({ seg });
function scoringItem(level2, end, count2) {
  const head = `${MODE_WORDS.scoring} ${level2}`;
  if (end !== SCORING_END.level) return plain({ text: `${head} ${count2}` });
  const infinity = `${head} ${SCORING_END_WORDS.infinity}`;
  return { seg: { text: `${infinity} (${SCORING_END_WORDS.stall} ${count2})` }, short: { text: infinity } };
}
function alfredItems(stack) {
  const used = stack !== null && stack.state === "used" ? stack : null;
  if (used === null) return [];
  const items = [];
  if (used.autoRun === true) items.push(plain({ text: MODE_WORDS.autoRun, tone: "warn" }));
  if (used.autoCompact?.on === true) {
    const at = used.autoCompact.at;
    items.push(plain({ text: at === null ? MODE_WORDS.autoCompact : `${MODE_WORDS.autoCompact} ${tokensText(at)}` }));
  }
  if (used.scorer?.on === true) {
    const { level: level2, end, rounds, stall } = used.scorer;
    items.push(scoringItem(level2, end, end === SCORING_END.level ? stall ?? 0 : rounds));
  }
  return items;
}
function kitItems(kit) {
  const values = kit?.values ?? null;
  if (values === null) return [];
  const items = [];
  if (isKitOn(values, KIT_NAMES.autoRun)) items.push(plain({ text: MODE_WORDS.autoRun, tone: "warn" }));
  if (isKitOn(values, KIT_NAMES.scoring)) {
    const pass = kitPassScore(values);
    const scoring = kitScoringEnd(values);
    items.push(pass === null ? plain({ text: MODE_WORDS.scoring }) : scoringItem(pass, scoring.end, scoring.end === SCORING_END.level ? scoring.stall : scoring.rounds));
  }
  return items;
}
function fittingLine(items, separator, columns, forms = [false, true]) {
  const join = (count2, isShort) => items.slice(0, count2).flatMap(({ seg, short }, i) => {
    const item = isShort ? short ?? seg : seg;
    return i === 0 ? [item] : [{ text: separator, tone: "dim" }, item];
  });
  for (let count2 = items.length; count2 > 0; count2--) {
    for (const isShort of forms) {
      const line = join(count2, isShort);
      if (widthOf(line) <= columns) return line;
    }
  }
  return [];
}
function alfredModesLine(stack, columns) {
  return fittingLine(alfredItems(stack), MODES_JOIN, columns);
}
function kitModesLine(kit, columns) {
  return fittingLine(kitItems(kit), MODES_JOIN, columns);
}
function alfredModesShortLine(stack, columns) {
  return fittingLine(alfredItems(stack), MODES_JOIN, columns, [true]);
}
function kitModesShortLine(kit, columns) {
  return fittingLine(kitItems(kit), MODES_JOIN, columns, [true]);
}
function modelsLine(kit, columns) {
  const values = kit?.values ?? null;
  const items = values === null ? [] : KIT_MODEL_ROLES.flatMap(([role, name]) => {
    const model = values[name];
    return model === void 0 ? [] : [plain({ text: `${role} ${model}`, tone: "dim" })];
  });
  return fittingLine(items, MODELS_JOIN, columns);
}

// hooks/inspect/constants.ts
var inspectHelp = (userFile) => `Usage: /inspect [now|usage|agents|tools|cache|timeline|plan [name]|prompt] opens a tab, /inspect close closes the pane. /inspect show [n] and copy [n] act on tool failure n (1 the newest), report [n] on agent report n (1 the top), fill fills Alfred Code's resume prompt, skip leave|never answers the ask about hooks a managed plugin skips, band off|calm|full sets "band" in ${userFile}.`;
var bandHelp = (userFile) => `/inspect band off, calm or full sets "band" in ${userFile}.`;
var COPY_WHY = /* @__PURE__ */ new Map([
  ["no-surface", "no screen to copy on"],
  ["no-clipboard", "this terminal has no clipboard path"],
  ["refused", "the terminal refused it"],
  ["unanswered", "the app did not answer in time"]
]);
var COPY_WHY_UNKNOWN = "no reason given";
var TAB_NAMES = ["now", "usage", "agents", "tools", "cache", "timeline", "plan", "prompt"];
var MCP_NAME_MAX = 60;
var MCP_NAME_MIN = 8;
var MCP_LEAD = "\u2717 mcp ";
var MCP_GAP = "   ";

// hooks/inspect/commands.ts
var copyWhy = (reason) => COPY_WHY.get(reason) ?? COPY_WHY_UNKNOWN;
var ordinalOf = (word) => word === void 0 ? 1 : /^\d+$/.test(word) ? Number(word) : 0;
var outOfRange = (what, word, count2, first) => `No ${what} ${oneLine(printable(word ?? ""), 20)}: there ${count2 === 1 ? "is 1" : `are ${count2}`}, 1 the ${first}.`;

// hooks/kit/kitlines.ts
function scoringEndText(values) {
  const scoring = kitScoringEnd(values);
  return scoring.end === "level" ? `${SCORING_END_WORDS.infinity} (${SCORING_END_WORDS.stall} ${scoring.stall})` : `${SCORING_END_WORDS.rounds} ${scoring.rounds}`;
}
function kitLines2(kit, columns) {
  const values = kit.values;
  if (values === null) return [];
  const row2 = (text) => [{ text: fitLine(text, columns) }];
  const out = [];
  for (const [label, name] of KIT_SETTING_ROWS) {
    const value = values[name];
    if (value === void 0) continue;
    const isScoringOn = name === KIT_NAMES.scoring && value === KIT_ON;
    const pass = isScoringOn ? kitPassScore(values) : null;
    const end = isScoringOn ? ` \xB7 ${scoringEndText(values)}` : "";
    out.push(row2(`${label} ${value}${pass === null ? "" : ` \xB7 pass ${pass}`}${end} \xB7 from ${KIT_FILE}`));
  }
  const models = KIT_MODEL_ROLES.flatMap(([role, name]) => {
    const value = values[name];
    return value === void 0 ? [] : [`${role} ${value}`];
  });
  if (models.length > 0) out.push(row2(`models: ${models.join(" \xB7 ")}`));
  return out.length === 0 ? [] : [[{ text: KIT_SECTION_HEAD, bold: true }], ...out];
}

// hooks/plugins/constants.ts
var ENABLED_KEY = "enabledPlugins";
var CLAUDE_FOLDER = ".claude";
var INSTALLED_FILE = "plugins/installed_plugins.json";
var INSTALLED_PLUGINS_KEY = "plugins";
var PROJECT_PATH_FIELD = "projectPath";
var SCOPE_FIELD = "scope";
var EVERY_PROJECT_SCOPES = ["user", "managed"];
var ORIGIN_SEPARATOR = "@";
var UNRECORDED_ORIGINS = ["inline", "skills-dir", "synced"];
var STACK_IDS = ["alfred-code@envoydev", "alfred-tools@envoydev", "alfred-mods@envoydev"];
var PLUGINS_HEAD = "PLUGINS";
var PLUGINS_NOTE = "Set in settings files; a plugin with no entry follows its default, and --plugin-dir copies are not listed";
var SHOWN_ROWS = 12;
var ON_WORD = "on";
var OFF_WORD = "off";
var NOT_INSTALLED = "not installed here";
var ROW_JOIN2 = " \xB7 ";
var READ_EVERY_MS2 = 5e3;

// hooks/plugins/plugins.ts
function installedPathOf(location) {
  if (location.configDir !== "") return `${withoutTrailingSeparators(location.configDir)}/${INSTALLED_FILE}`;
  return location.home === "" ? null : `${withoutTrailingSeparators(location.home)}/${CLAUDE_FOLDER}/${INSTALLED_FILE}`;
}
function decided(layers) {
  const out = /* @__PURE__ */ new Map();
  for (const source of SOURCES) {
    const layer = layers[source];
    const enabled = isRecord2(layer) ? layer[ENABLED_KEY] : void 0;
    if (!isRecord2(enabled)) continue;
    for (const [id, value] of Object.entries(enabled)) if (typeof value === "boolean" && !out.has(id)) out.set(id, { isOn: value, from: source });
  }
  return out;
}
function installedPlugins(text) {
  if (text === null) return null;
  try {
    const parsed = JSON.parse(text);
    return isRecord2(parsed) && isRecord2(parsed[INSTALLED_PLUGINS_KEY]) ? parsed[INSTALLED_PLUGINS_KEY] : null;
  } catch {
    return null;
  }
}
function isInstalledHere(entries, root) {
  if (!Array.isArray(entries)) return false;
  return entries.some((entry) => isRecord2(entry) && typeof entry[SCOPE_FIELD] === "string" && (EVERY_PROJECT_SCOPES.includes(entry[SCOPE_FIELD]) || typeof entry[PROJECT_PATH_FIELD] === "string" && isFolderOf(entry[PROJECT_PATH_FIELD], root)));
}
var originOf = (id) => id.slice(id.lastIndexOf(ORIGIN_SEPARATOR) + 1);
var stackRank = (id) => {
  const at = STACK_IDS.indexOf(id);
  return at === -1 ? STACK_IDS.length : at;
};
function pluginRows(input) {
  const record = installedPlugins(input.installedText);
  const rows = [...decided(input.layers)].map(([id, { isOn, from }]) => ({
    id,
    isOn,
    from,
    isInstalled: record === null || UNRECORDED_ORIGINS.includes(originOf(id)) ? null : isInstalledHere(record[id], input.root)
  }));
  return rows.sort((a, b) => stackRank(a.id) - stackRank(b.id) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
function pluginLines(rows, columns, isConfigDirSet2 = false) {
  if (rows.length === 0) return [];
  const shown = rows.slice(0, SHOWN_ROWS).map((row2) => {
    const parts = [`${printable(row2.id)} ${row2.isOn ? ON_WORD : OFF_WORD}`, sourceFileName(row2.from, isConfigDirSet2), ...row2.isOn && row2.isInstalled === false ? [NOT_INSTALLED] : []];
    return [{ text: fitLine(parts.join(ROW_JOIN2), columns), ...row2.isOn && row2.isInstalled === false ? { tone: "warn" } : {} }];
  });
  const rest = rows.length - shown.length;
  return [
    [{ text: PLUGINS_HEAD, bold: true }],
    [{ text: fitLine(PLUGINS_NOTE, columns), tone: "dim" }],
    ...shown,
    ...rest > 0 ? [[{ text: `${rest} more`, tone: "dim" }]] : []
  ];
}

// hooks/mcp/constants.ts
var SETTLE_MS = 6e4;
var SERVER_STATE_REASONS = /* @__PURE__ */ new Set(["failed", "auth", "disabled"]);
var SERVER_OFF_REASON = "disabled";
var UNOFFERED_MESSAGE = /did not connect: not available for this account/i;
var UNOFFERED_REASON = "failed";
var POLL_MS = 5e3;
var EARLY_MS = 12e4;
var IDLE_POLL_MS = 3e4;
var INITIAL_SERVERS = [];
var TOOL_PREFIX = "mcp__";
var TOOL_SEPARATOR = "__";
var NAME_UNSAFE = /[^A-Za-z0-9_-]/g;
var PLUGIN_SEPARATOR = ":";
var ITEM_LABEL = "mcp";
var GLYPH2 = { loading: "\u25D0", connected: "\u2713", failed: "\u2717" };
var ITEM_JOIN = " \xB7 ";
var DENIED_REASON = "denied";
var FAILED_REASON_TEXT = {
  failed: "did not connect",
  auth: "waiting on a login",
  [DENIED_REASON]: "held back by a hook",
  unapproved: "not approved for this project",
  policy: "blocked by your organization's policy",
  unlisted: "not listed in /mcp"
};
var ENGINE_ORIGIN = "engine";
var CONFIG_PROJECTS_KEY = "projects";
var PROJECT_OFF_KEY = "disabledMcpServers";
var PROJECT_ON_KEY = "enabledMcpServers";
var SETTINGS_OFF_KEY = "disabledMcpjsonServers";
var SETTINGS_DENIED_KEY = "deniedMcpServers";
var SETTINGS_CONNECTORS_OFF_KEY = "disableClaudeAiConnectors";
var CONNECTOR_PREFIX = "claude.ai ";
var DENIED_NAME_FIELD = "serverName";
var DEFAULT_OFF_SERVERS = ["computer-use"];

// hooks/mcp/mcp.ts
var spelledName = (name) => name.replace(NAME_UNSAFE, "_");
function shortName(name) {
  return spelledName(name.slice(name.lastIndexOf(PLUGIN_SEPARATOR) + 1));
}
function toolServers(tools) {
  const servers = /* @__PURE__ */ new Set();
  for (const tool of tools) {
    if (!tool.mcp || !tool.name.startsWith(TOOL_PREFIX)) continue;
    const rest = tool.name.slice(TOOL_PREFIX.length);
    const end = rest.indexOf(TOOL_SEPARATOR);
    if (end > 0) servers.add(rest.slice(0, end));
  }
  return [...servers];
}
var isShownBy = (server, toolServer) => toolServer === shortName(server.name) || toolServer === spelledName(server.name);
var isTimed = (server, unreadable) => unreadable === null || server.isPassed !== true || unreadable.get(server.name) === server.since;
function settle(servers, fromTools, now, unreadable) {
  const named = /* @__PURE__ */ new Set();
  const settled = servers.flatMap((server) => {
    const shown = fromTools.filter((toolServer) => isShownBy(server, toolServer));
    for (const toolServer of shown) named.add(toolServer);
    if (server.state === "connected") return [server];
    if (shown.length > 0) return [{ name: server.name, state: "connected", since: server.since, ...server.isSeeded === true ? { isSeeded: true } : {} }];
    const isUnknown = server.state === "loading" && isTimed(server, unreadable) && now - server.since >= SETTLE_MS;
    return isUnknown ? [] : [server];
  });
  const added = fromTools.filter((toolServer) => !named.has(toolServer)).map((toolServer) => ({ name: toolServer, state: "connected", since: now, isSeeded: true }));
  return [...settled, ...added];
}
var isEngineRaise = (origin) => origin.plugin === ENGINE_ORIGIN;
var offOrReason = (refusal) => refusal.reason === UNOFFERED_REASON && UNOFFERED_MESSAGE.test(refusal.message) ? SERVER_OFF_REASON : refusal.reason;
function refusalOf(answer) {
  if (answer.value === void 0) return DENIED_REASON;
  return answer.value.isConnected ? null : offOrReason(answer.value);
}
function markLoading(servers, name, now) {
  const loading = { name, state: "loading", since: now };
  const exact = servers.findIndex((server) => server.name === name);
  const place = exact >= 0 ? exact : servers.findIndex((server) => server.isSeeded === true && isShownBy(loading, server.name));
  if (place < 0) return [...servers, loading];
  return servers.map((server, index) => index === place ? loading : server);
}
function markFailed(servers, name, reason) {
  if (reason === SERVER_OFF_REASON) return servers.filter((server) => server.name !== name);
  return servers.map((server) => server.name === name ? { name, state: "failed", reason, since: server.since } : server);
}
function isSameServers(left, right) {
  return left.length === right.length && left.every((server, index) => {
    const other = right[index];
    return other !== void 0 && server.name === other.name && server.state === other.state && server.reason === other.reason && server.since === other.since && server.isSeeded === other.isSeeded && server.isPassed === other.isPassed;
  });
}
function mcpItem(servers) {
  if (servers.length === 0) return [];
  const count2 = (state) => servers.filter((server) => server.state === state).length;
  const connected = count2("connected");
  if (count2("loading") > 0) return [{ text: `${ITEM_LABEL} ${GLYPH2.loading} ${connected}/${servers.length}`, tone: "warn" }];
  const failed = count2("failed");
  if (failed > 0) return [{ text: `${ITEM_LABEL} ${GLYPH2.failed} ${failed}${ITEM_JOIN}${GLYPH2.connected} ${connected}`, tone: "fail" }];
  return [{ text: `${ITEM_LABEL} ${GLYPH2.connected} ${servers.length}`, tone: "dim" }];
}
function serversToRead(servers, reading, unreadable) {
  return servers.filter((server) => server.state === "loading" && server.isPassed === true && !reading.has(server.name) && unreadable.get(server.name) !== server.since);
}
function markPassed(servers, name, since) {
  return servers.map((server) => server.name === name && server.state === "loading" && server.since === since ? { ...server, isPassed: true } : server);
}
function readOutcome(result) {
  if (result.isConnected) return { state: "connected" };
  const reason = offOrReason(result);
  return SERVER_STATE_REASONS.has(reason) ? { state: "failed", reason } : null;
}
function markRead(servers, name, since, outcome) {
  const isRead = (server) => server.name === name && server.state === "loading" && server.since === since;
  if (outcome.state === "failed" && outcome.reason === SERVER_OFF_REASON) return servers.filter((server) => !isRead(server));
  return servers.map((server) => {
    if (!isRead(server)) return server;
    return outcome.state === "connected" ? { name, state: "connected", since } : { name, state: "failed", reason: outcome.reason, since };
  });
}
function failedServers(servers) {
  return servers.flatMap((server) => server.state === "failed" ? [{ name: server.name, why: FAILED_REASON_TEXT[server.reason ?? ""] ?? server.reason ?? "" }] : []);
}

// hooks/inspect/tabs.ts
var TABS = [
  ["now", "Now", "n"],
  ["usage", "Usage", "u", "usage"],
  ["agents", "Agents", "a", "agents"],
  ["tools", "Tools", "t"],
  ["cache", "Cache", "k", "cache"],
  ["timeline", "Timeline", "l"],
  ["plan", "Plan", "p", "plan"],
  ["prompt", "Prompt", "m"]
];
var LABEL = 10;
function tabBar(tab, isLive2, columns) {
  const items = TABS.map(([tabName, label, hotkey, tone]) => {
    const current = tone === void 0 ? { text: ` ${label} `, bold: true } : { text: ` ${label} `, bold: true, tone };
    const button2 = { button: tone === void 0 ? { key: `tab-${tabName}`, label, hotkey } : { key: `tab-${tabName}`, label, hotkey, tone } };
    return [[tabName === tab ? current : button2, { text: " " }], label.length + (tabName === tab ? 3 : 5)];
  });
  if (isLive2) items.push([[{ text: "\u25CF live", tone: "ok" }], 6]);
  const out = [[]];
  let used = 0;
  for (const [segs, width] of items) {
    if (used > 0 && used + width > columns) {
      out.push([]);
      used = 0;
    }
    out[out.length - 1]?.push(...segs);
    used += width;
  }
  return out;
}
function skillsLine(stats) {
  const skills = Object.entries(stats).filter(([key2]) => key2.startsWith(SKILL_KEY_PREFIX));
  if (skills.length === 0) return null;
  const line = [{ text: "skills fired: ", tone: "dim" }];
  skills.forEach(([key2, stat], i) => {
    if (i > 0) line.push({ text: " \xB7 ", tone: "dim" });
    line.push({ text: `${key2.slice(SKILL_KEY_PREFIX.length)} \xD7${stat.calls}`, tone: "skill" });
  });
  return line;
}
function familySeg(model) {
  const parts = modelParts(model);
  return parts === null ? { text: modelText(model) } : { text: parts.family, tone: parts.family };
}
function agentsLines(input) {
  const counts = /* @__PURE__ */ new Map();
  for (const agent of input.agents) {
    const name = modelParts(agent.model)?.family ?? modelText(agent.model);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const order = [...FAMILIES.filter((family) => counts.has(family)), ...[...counts.keys()].filter((name) => !FAMILIES.includes(name))];
  const head = [{ text: `Agents (${input.agents.length})`, bold: true, tone: "agents" }];
  if (order.length > 0) head.push({ text: `   ${order.map((name) => `${name} ${counts.get(name)}`).join(" \xB7 ")}`, tone: "dim" });
  const root = [input.isWorking ? { text: "\u27F3 main chat", bold: true } : { text: "\u2713", tone: "ok" }];
  if (!input.isWorking) root.push({ text: " main chat" });
  if (input.session.model !== null) {
    const parts = modelParts(input.session.model);
    root.push({ text: " \xB7 " }, parts === null ? { text: input.session.model } : { text: modelText(input.session.model), tone: parts.family });
  }
  root.push({ text: ` \xB7 ${input.session.mainToolCalls} ${input.session.mainToolCalls === 1 ? "tool" : "tools"}` });
  const out = [head];
  const lanes = lanesOf(input.agents, input.now);
  if (lanes.length >= 2 && laneFit(lanes, input.columns) !== null) out.push([{ lanes, now: input.now }]);
  out.push(root);
  let reportN = 0;
  for (const node of agentTree(input.agents)) {
    const row2 = node.row;
    const line = [{ text: node.prefix, tone: "dim" }, statusGlyph(row2.status), { text: ` ${row2.type} \xB7 ` }, familySeg(row2.model)];
    if (row2.effort !== null) line.push({ text: ` \u25D1 ${row2.effort}`, tone: "dim" });
    line.push({ text: `   ${agentTime(row2, input.now)}`, tone: "dim" });
    const isCut = row2.lastStop === "max_tokens";
    if (isCut) line.push({ text: "   \u26A0 max_tokens", tone: "warn" });
    out.push(line);
    const indent = `${node.prefix.slice(0, -2)}${node.isLast ? "  " : "\u2502 "}    `;
    const doing = [{ text: indent, tone: "dim" }, { text: "doing: ", tone: "dim" }, { text: `"${row2.description}"` }];
    if (row2.task !== null) doing.push({ text: ` \xB7 task ${row2.task}` });
    out.push(doing);
    if (isLive(row2.status) && row2.action !== null) out.push([{ text: indent, tone: "dim" }, { text: `\u25B8 ${row2.action}` }]);
    if (!isLive(row2.status) && row2.report !== null) {
      reportN++;
      const isShown = input.view.expandedIds.includes(`report:${row2.id}`);
      out.push([
        { text: indent, tone: "dim" },
        { text: `result${isCut ? " (cut off)" : ""}: ${fitLine(reportLine(printable(row2.report)), Math.max(40, input.columns - [...indent].length - 30))}` },
        { text: " " },
        { button: { key: `report-${row2.id}`, label: `${isShown ? "Hide" : "Show"} report ${reportN}` } }
      ]);
      if (isShown) out.push([{ code: row2.report }]);
    }
    const used = toolSummary(row2.tools);
    const parts = [];
    if (row2.contextTokens !== null) parts.push([{ text: `ctx ${tokensText(row2.contextTokens)}` }]);
    if (used.tools.length > 0) parts.push([{ text: `tools ${used.tools.join(" \xB7 ")}` }]);
    if (used.skills.length > 0) parts.push([{ text: "skills " }, { text: used.skills.join(" \xB7 "), tone: "skill" }]);
    if (parts.length > 0) out.push([{ text: indent, tone: "dim" }, ...parts.flatMap((part, i) => i === 0 ? part : [{ text: "   " }, ...part])]);
  }
  if (input.agents.length === 0) out.push([{ text: "No agents yet.", tone: "dim" }]);
  out.push(...loopsLine(input.loops ?? [], input.now, LOOPS_NOTE));
  const skills = skillsLine(input.stats);
  if (skills !== null) out.push(skills);
  return out;
}
var BILLED = { plan: "within plan usage", credits: "on usage credits", other: "off a subscription" };
function cacheLines(input) {
  const cache2 = input.cache;
  const billing = billingOf(input.usage.rateWindows);
  const cacheState = cacheView(cache2, billing, input.now);
  const counts = cache2.sessionCounts;
  const head = counts.read + counts.write + counts.input === 0 ? [{ text: "Cache", tone: "dim", width: LABEL }, { text: "no main-loop request yet", tone: "dim" }] : [{ text: "Cache", width: LABEL }, ...cacheLine(cacheState)];
  if (!input.isWorking && cacheState.cached > 0) head.push({ text: "   " }, { button: { key: "compact", label: "Compact", tone: "cache" } });
  const out = [head];
  const reused = [
    cacheState.reuseLast === null ? null : `last request ${Math.round(cacheState.reuseLast)}%`,
    cacheState.reuseSession === null ? null : `session ${Math.round(cacheState.reuseSession)}%`
  ].filter((part) => part !== null);
  if (reused.length > 0) out.push([{ text: "Reused", width: LABEL }, { text: reused.join(" \xB7 ") }]);
  const tier = cacheState.tier;
  const source = tier.from === "pin" ? `${tier.tier}, set by ${cache2.config.pin?.from ?? ""}` : tier.from === "switch" ? `${tier.tier}, from the model switch at ${clockText(cache2.tierAt ?? 0)}` : `\u2248${tier.tier}, Claude Code's default ${BILLED[billing] ?? ""}`;
  const priced = cache2.ratePerToken !== null && cache2.rateModel !== null ? ` \xB7 rewrite priced on ${modelText(cache2.rateModel, true)}` : "";
  out.push([{ text: "Tier", width: LABEL }, { text: `${source}${priced}` }]);
  const warnAt = toastAt(cache2, billing, input.usage.contextTokens);
  if (cache2.lastRequestAt !== null && selfCompacts(cache2, billing, input.usage.contextTokens)) {
    const warn = warnAt === null ? "" : `, else a warning at \u2248${clockText(warnAt)}`;
    out.push([
      { text: "Idle", width: LABEL },
      { text: `Claude Code should compact it itself at \u2248${clockText(cache2.lastRequestAt + IDLE_COMPACT_MS)}${warn}` }
    ]);
  }
  return out;
}
function agentsSection(input) {
  const skills = skillsLine(input.stats);
  if (input.agents.length === 0 && skills === null) return [];
  const running = input.agents.filter((agent) => isLive(agent.status));
  const head = [{ text: "AGENTS", bold: true, tone: "agents" }];
  if (running.length > 0) head.push({ text: ` ${running.length} running` });
  else if (input.agents.length > 0) head.push({ text: ` none running \xB7 ${input.agents.length} done` });
  const out = [head];
  for (const row2 of running) {
    const line = [{ text: "\u27F3", bold: true }, { text: ` ${row2.type} [` }, familySeg(row2.model)];
    if (row2.effort !== null) line.push({ text: ` \u25D1 ${row2.effort}` });
    line.push({ text: "]" });
    if (row2.action !== null) line.push({ text: ` \u25B8 ${row2.action}` });
    if (row2.contextTokens !== null) line.push({ text: `   ctx ${tokensText(row2.contextTokens)}`, tone: "dim" });
    out.push(line);
  }
  if (skills !== null) out.push(skills);
  return out;
}
function numberedFailures(input) {
  const listed = numberedFailureList(input.failures).reverse();
  const width = Math.max(0, ...listed.map((entry) => String(entry.number).length));
  return listed.flatMap((entry) => failureRows(entry.failure, input.view.expandedIds, entry.number, width));
}
function numberedFailureList(failures) {
  return failures.map((failure, i) => ({ failure, number: failureNumberOf(failure, i) }));
}
function reportRows(agents) {
  return agentTree(agents).map((node) => node.row).filter((row2) => !isLive(row2.status) && row2.report !== null);
}
function paneCommands(failures, agents) {
  const out = {
    compact: "/compact",
    "handoff-save": "/auto-handoff now",
    "handoff-compact": "/auto-handoff compact",
    "handoff-dismiss": "/auto-handoff later",
    "stack-fill": "/inspect fill"
  };
  for (const { failure, number } of numberedFailureList(failures)) {
    out[`show-${failure.id}`] = `/inspect show ${number}`;
    out[`copy-${failure.id}`] = `/inspect copy ${number}`;
  }
  reportRows(agents).forEach((row2, i) => {
    out[`report-${row2.id}`] = `/inspect report ${i + 1}`;
  });
  return out;
}
function asCommands(lines, commands) {
  const isCommand = (seg) => seg !== void 0 && "button" in seg && commands[seg.button.key] !== void 0;
  return lines.map((line) => line.map((seg, i) => {
    if ("button" in seg) {
      const command = commands[seg.button.key];
      return command === void 0 ? seg : { button: { key: seg.button.key, label: command, isText: true } };
    }
    if ("text" in seg && seg.text === " " && isCommand(line[i - 1]) && isCommand(line[i + 1])) return { text: " \xB7 " };
    return seg;
  }));
}
function failureRows(failure, shown, number, width) {
  const isError = failure.outcome === "error";
  const line = [
    { text: `${String(number).padStart(width)} ` },
    { text: isError ? "\u2717 " : "\u2298 ", tone: isError ? "fail" : "warn" },
    { text: `${clockText(failure.at)} `, tone: "dim" },
    { text: failure.tool }
  ];
  if (failure.target !== "") line.push({ text: `  ${failure.target}`, tone: "dim" });
  line.push({ text: `   ${failure.reason}` });
  if (failure.count > 1) line.push({ text: ` \xD7${failure.count}`, tone: "dim" });
  const isShown = shown.includes(failure.id);
  if (isError || failure.outcome === "blocked") line.push({ text: " " }, { button: { key: `show-${failure.id}`, label: isShown ? "Hide" : "Show" } });
  if (isError) line.push({ text: " " }, { button: { key: `copy-${failure.id}`, label: "Copy" } });
  return isShown ? [line, [{ code: failure.detail }]] : [line];
}
function nowLines(input) {
  const out = [];
  if (input.rec !== void 0 && input.rec.level !== "off") out.push([REC_MARK, { text: recStatus(input.rec.level, input.rec.words).slice(REC_TEXT.length) }]);
  if (input.isWorking) out.push(workingLine({ ...input, plan: null }, false));
  if (input.plan !== null) out.push(...planSection(input.plan, input.columns));
  if (input.handoff !== void 0) out.push(...handoffLines(input.handoff, input.columns));
  if (input.stack !== void 0) out.push(...stackLines(input.stack.view, { ...input.stack, columns: input.columns }));
  if (input.kit !== void 0) out.push(...kitLines2(input.kit, input.columns));
  if (input.plugins !== void 0) out.push(...pluginLines(input.plugins, input.columns, input.isConfigDirSet));
  out.push(...agentsSection(input));
  const fresh = input.failures.filter((failure) => failure.isNew).length;
  out.push([{ text: "NEEDS A LOOK", bold: true }, ...fresh > 0 ? [{ text: `  ${fresh} new`, tone: "fail" }] : []]);
  const warning = cacheWarning(input, false);
  if (warning !== null) out.push(warning);
  const servers = failedServers(input.mcpServers ?? []);
  for (const server of servers) {
    const room = Math.max(MCP_NAME_MIN, Math.min(MCP_NAME_MAX, input.columns - MCP_LEAD.length - MCP_GAP.length - server.why.length));
    out.push([{ text: MCP_LEAD, tone: "fail" }, { text: fitLine(printable(server.name), room) }, { text: `${MCP_GAP}${server.why}` }]);
  }
  if (input.failures.length === 0 && warning === null && servers.length === 0) out.push([{ text: "Nothing needs a look.", tone: "dim" }]);
  out.push(...numberedFailures(input));
  return out;
}
function badge(model) {
  if (model === null) return { text: "model \u2014", tone: "dim" };
  const parts = modelParts(model);
  return parts === null ? { text: model } : { text: modelText(model, true), tone: parts.family };
}
function skillsRow(skills, isResumed, parts, columns) {
  if (loadedTexts(skills).length === 0 && parts.skills === void 0) return [];
  const items = skillSegs(skills, isResumed);
  if (parts.skills !== void 0) items.push({ text: `${listedText(parts.skills)} \xB7 ${tokensText(parts.skills.tokens)}` });
  return wrapRows({ text: "Skills", width: PARTS_LABEL }, { text: "", width: PARTS_LABEL }, items.map((seg) => [seg]), columns, " \xB7 ");
}
function usageLines(input) {
  const usage = input.usage;
  const head = [{ text: "Usage  ", bold: true }, badge(input.session.model)];
  const effort = effortText(input.session);
  if (effort !== null) head.push({ text: ` \u25D1 ${effort}`, tone: "dim" });
  if (usage.startedAt !== null) head.push({ text: `   session ${durationText(input.now - usage.startedAt)}`, tone: "dim" });
  const out = [head];
  const series = input.turns.flatMap((turn) => turn.contextPercent === null ? [] : [turn.contextPercent]);
  const ctx = [{ text: "Context", width: LABEL }];
  if (usage.contextPercent === null) ctx.push({ text: "\u2014", tone: "dim" });
  else {
    ctx.push(...barSegs(usage.contextPercent), percentSeg(usage.contextPercent));
    if (usage.contextTokens !== null && usage.contextWindow !== null) ctx.push({ text: `   ${tokensText(usage.contextTokens)} / ${tokensText(usage.contextWindow)}`, tone: "dim" });
    const left = turnsLeft(series, input.forecast?.at);
    if (left !== null) ctx.push({ text: `   \u2248${left} turns to ${input.forecast?.label ?? "80%"}`, tone: "dim" });
  }
  out.push(ctx);
  if (series.length > 0) out.push([{ text: "per turn", tone: "dim", width: LABEL }, { chart: series.slice(-20) }]);
  for (const rateWindow of windowsInOrder(usage.rateWindows)) {
    const line = [{ text: windowLabel(rateWindow.kind), width: LABEL }, ...barSegs(rateWindow.percentUsed), percentSeg(rateWindow.percentUsed, storedMark(usage.rateWindowsAt))];
    const reset = resetAtOf(rateWindow);
    if (reset !== null) line.push({ text: `   resets ${whenText(reset)}`, tone: "dim" });
    const pace = paceForecast(rateWindow.kind, input.pace[rateWindow.kind]?.points ?? [], reset, input.now);
    if (pace === "on-pace") line.push({ text: "   on pace", tone: "ok" });
    else if (pace !== null) line.push({ text: `   full \u2248${clockText(pace.limitAt)}`, tone: "warn" });
    out.push(line);
  }
  const cost = [usage.costUsd === null ? null : `${usdText(usage.costUsd)} session`, usage.todayUsd === null ? null : `${usdText(usage.todayUsd)} today`].filter((part) => part !== null);
  if (cost.length > 0) out.push([{ text: "Cost", width: LABEL }, { text: `${cost.join(" \xB7 ")}${usage.rateWindows.length > 0 ? ", est." : ""}` }]);
  const totals = input.totals;
  const rate = totals.stepMs > 0 ? ` \xB7 \u2248${Math.round(totals.stepOutput / (totals.stepMs / 1e3))} tok/s avg` : "";
  out.push([{ text: "Tokens", width: LABEL }, { text: `in ${tokensText(totals.input)} \xB7 out ${tokensText(totals.output)} \xB7 cache read ${tokensText(totals.cacheRead)} \xB7 cache write ${tokensText(totals.cacheWrite)}${rate}` }]);
  if (input.parts !== void 0) out.push(...partsLines(input.parts), ...skillsRow(input.session.loadedSkills, input.session.isResumed === true, input.parts, input.columns));
  const compactAt = input.session.lastCompactAt === null ? "" : `, at ${clockText(input.session.lastCompactAt)}`;
  out.push([{ text: `Compactions ${input.session.compactions}${compactAt}` }]);
  return out;
}
var COUNT_COLUMNS = [6, 5, 5, 5];
var toolRow = (cells, first, style2) => cells.map((text, i) => ({ text, width: i === 0 ? first : COUNT_COLUMNS[i - 1] ?? 5, ...i === 0 ? {} : { align: "end" }, ...style2 }));
function toolsLines(input) {
  const rows = Object.entries(input.stats).sort((left, right) => right[1].calls - left[1].calls);
  const longest = Math.max(0, ...rows.map(([key2]) => [...key2].length));
  const first = Math.max(7, Math.min(Math.max(24, longest + 1), input.columns - COUNT_COLUMNS.reduce((total, width) => total + width, 0)));
  const out = [toolRow(["Tools", "calls", "ok", "\u2717", "\u2298"], first, { bold: true })];
  if (rows.length === 0) out.push([{ text: "No tool calls yet.", tone: "dim" }]);
  for (const [key2, stat] of rows) {
    const row2 = toolRow([key2, ...[stat.calls, stat.ok, stat.failed, stat.stopped].map(String)], first, {});
    out.push(key2.startsWith(SKILL_KEY_PREFIX) ? [{ text: key2, width: first, tone: "skill" }, ...row2.slice(1)] : row2);
  }
  const named = Object.entries(input.blockers ?? {}).filter(([, count2]) => count2 > 0).sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]));
  if (named.length > 0) out.push([{ text: "Blocked by hooks" }, { text: `  ${named.map(([name, count2]) => `${name} \xD7${count2}`).join(" \xB7 ")}` }]);
  out.push([{ text: "Last failures and blocks", bold: true }]);
  if (input.failures.length === 0) out.push([{ text: "None.", tone: "dim" }]);
  out.push(...numberedFailures(input));
  out.push([{ text: "Counts Claude's tool calls; ! commands are not seen.", tone: "dim" }]);
  return out;
}
var TIMELINE_COLUMNS = [4, 8, 9, 9, 14, 8];
var NARROW_COLUMNS = [4, 7, 8, 12, 6];
var timelineRow = (cells, widths, style2, spend) => cells.map((text, i) => ({ text, width: widths[i] ?? spend, ...style2 }));
function timelineLines(turns, rows, isEstimate, columns) {
  const spend = isEstimate ? 12 : 8;
  const isNarrow = columns < TIMELINE_COLUMNS.reduce((total, width) => total + width, 0) + spend + 1;
  const widths = isNarrow ? NARROW_COLUMNS : TIMELINE_COLUMNS;
  const pick = (cells) => isNarrow ? cells.filter((_, i) => i !== 1) : cells;
  const head = pick(["#", "you", "Claude", "took", "in / out", "tools", isEstimate ? "spend, est." : "spend"]);
  const out = [[...timelineRow(head, widths, { bold: true }, spend), { text: "\u2717", bold: true }]];
  if (turns.length === 0) out.push([{ text: "No turns yet.", tone: "dim" }]);
  for (const turn of [...turns].reverse().slice(0, rows)) {
    const cells = pick([
      String(turn.turnNumber),
      turn.promptAt === null ? "\u2014" : clockText(turn.promptAt),
      clockText(turn.replyAt),
      durationText(turn.durationMs),
      `${tokensText(turn.tokensIn)} / ${tokensText(turn.tokensOut)}`,
      String(turn.toolCalls),
      turn.spendUsd === void 0 || turn.spendUsd === null ? "-" : usdText(turn.spendUsd)
    ]);
    out.push([...timelineRow(cells, widths, {}, spend), turn.toolFailures > 0 ? { text: String(turn.toolFailures), tone: "fail" } : { text: "0", tone: "dim" }]);
  }
  return out;
}

// hooks/prompt/constants.ts
var MAX_PARTS = 60;
var MAX_PART_CHARS = 4e3;
var WHITESPACE = /\s/u;
var FLUSH_MS = 250;
var EMPTY_RECORD = { startedAt: null, typedChars: null, parts: [], dropped: 0 };
var NO_TURN_TEXT = "No turn yet in this session.";
var BEFORE_FIRST_TURN = "before the first turn";
var NO_TYPED_TEXT = "no typed text";
var LEFT_OUT_TEXT2 = "left out";
var PROMPT_GROUPS = [
  { origin: "hook", title: "From hooks" },
  { origin: "plugin", title: "From plugins" },
  { origin: "engine", title: "From Claude Code" }
];

// hooks/prompt/promptlines.ts
var count = (value) => value.toLocaleString("en-US");
var charsText = (value) => `${count(value)} chars`;
var partsText = (value) => `${value} ${value === 1 ? "part" : "parts"}`;
function headerLine(record) {
  const total = record.parts.reduce((sum, part) => sum + part.chars, 0);
  const items = [
    record.startedAt === null ? BEFORE_FIRST_TURN : clockText(record.startedAt),
    ...record.typedChars === null ? [] : [record.typedChars === 0 ? NO_TYPED_TEXT : `you ${charsText(record.typedChars)}`],
    partsText(record.parts.length),
    charsText(total),
    ...record.dropped > 0 ? [`${record.dropped} dropped`] : []
  ];
  return [{ text: "Last turn", bold: true }, { text: ` \xB7 ${items.join(" \xB7 ")}` }];
}
var cutNote = (part) => part.chars > part.text.length ? `\u2026 (${charsText(part.chars)})` : "";
function blockRows(heading, part) {
  if (part.isLeftOut) return [[{ text: `${heading} \xB7 ${LEFT_OUT_TEXT2}`, bold: true }]];
  return [[{ text: `${heading} \xB7 ${charsText(part.chars)}`, bold: true }], [{ code: `${part.text}${cutNote(part)}` }]];
}
function partRows(part, columns) {
  if (part.origin === "hook") return blockRows(`${part.event ?? "hook"} \xB7 ${part.type}`, part);
  if (part.origin === "plugin") return blockRows(part.event ?? part.type, part);
  const lead = part.isLeftOut ? `${part.type} \xB7 ${LEFT_OUT_TEXT2}` : `${part.type} \xB7 ${charsText(part.chars)} \xB7 `;
  if (part.isLeftOut) return [[{ text: lead }]];
  const note = cutNote(part);
  const room = Math.max(1, columns - [...lead].length - [...note].length);
  const fitted = fitLine(part.text, room);
  const first = note !== "" && fitted.endsWith("\u2026") ? fitted.slice(0, -1) : fitted;
  return [[{ text: `${lead}${first}${note}` }]];
}
function promptLines2(record, columns) {
  const isEmpty = record.startedAt === null && record.typedChars === null && record.parts.length === 0 && record.dropped === 0;
  if (isEmpty) return [[{ text: NO_TURN_TEXT, tone: "dim" }]];
  const out = [headerLine(record)];
  for (const group of PROMPT_GROUPS) {
    const parts = record.parts.filter((part) => part.origin === group.origin);
    if (parts.length === 0) continue;
    out.push([{ text: group.title, bold: true }], ...parts.flatMap((part) => partRows(part, columns)));
  }
  return out;
}

// hooks/prompt/effects.ts
import { atom as atom14, read as read14, update as update14 } from "claude-code";

// hooks/kit/effects.ts
import { atom as atom13, read as read13, update as update13 } from "claude-code";
var INITIAL_KIT = { values: null };
var kitAtom = atom13({ plugin: "alfred-mods", key: "kit" }, INITIAL_KIT, { shape: "kit-3" });
function readKit($) {
  return read13($, kitAtom);
}
async function readKitScoreLevel($) {
  const { values } = await readKit($);
  return values === null ? null : kitPassScore(values);
}
async function refreshKit($) {
  const root = await $.session.root().catch(() => null);
  if (root === null) return;
  const path = kitPathOf(root);
  const read19 = await $.fs.read(path).then((text) => ({ text }), () => null);
  if (read19 === null && await $.fs.exists(path).catch(() => true)) return;
  const next = { values: read19 === null ? null : parseKitSettings(read19.text) };
  if (JSON.stringify(await readKit($).catch(() => null)) === JSON.stringify(next)) return;
  await update13($, kitAtom, () => next).catch(() => void 0);
}

// hooks/prompt/record.ts
function carryPart(carry, part) {
  const next = [...carry, part];
  const over = Math.max(0, next.length - MAX_PARTS);
  return { carry: next.slice(over), dropped: over };
}
function startRecord(typedChars, at, carried = []) {
  return carried.reduce(addPart, { startedAt: at, typedChars, parts: [], dropped: 0 });
}
function originOf2(kind) {
  return kind === "hook" || kind === "plugin" ? kind : "engine";
}
function cutText(text) {
  if (text.length <= MAX_PART_CHARS) return text;
  const head = text.slice(0, MAX_PART_CHARS);
  if (WHITESPACE.test(text.charAt(MAX_PART_CHARS))) return head;
  for (let at = head.length - 1; at >= 0; at--) {
    if (WHITESPACE.test(head.charAt(at))) return head.slice(0, at);
  }
  return head;
}
function partOf(type, origin, text, at) {
  const kept = text ?? "";
  return {
    type,
    origin: originOf2(origin.kind),
    event: origin.event ?? null,
    chars: kept.length,
    text: cutText(kept),
    isLeftOut: text === null,
    at
  };
}
function addPart(record, part) {
  const isHeld = record.parts.some((held) => held.type === part.type && held.chars === part.chars && held.text === part.text);
  if (isHeld) return record;
  const parts = [...record.parts, part];
  const over = Math.max(0, parts.length - MAX_PARTS);
  return { ...record, parts: parts.slice(over), dropped: record.dropped + over };
}

// hooks/prompt/effects.ts
var promptAtom = atom14({ plugin: "alfred-mods", key: "prompt" }, EMPTY_RECORD, { shape: "prompt-1" });
var promptMemory = { record: EMPTY_RECORD, flush: null, carry: [], carryDropped: 0, isTurnOpen: false };
function readPrompt($) {
  return read14($, promptAtom);
}
function dropFlush() {
  promptMemory.flush?.cancel();
  promptMemory.flush = null;
}
async function writeRecord($, record) {
  dropFlush();
  promptMemory.record = record;
  await update14($, promptAtom, () => record);
}
function dropCarry() {
  promptMemory.carry = [];
  promptMemory.carryDropped = 0;
}
function resetPrompt($, isAtPrompt = false) {
  if (!isAtPrompt) dropCarry();
  promptMemory.isTurnOpen = false;
  return writeRecord($, EMPTY_RECORD);
}
function startTurnRecord($, typedChars, now) {
  const record = startRecord(typedChars, now, promptMemory.carry);
  const dropped = promptMemory.carryDropped;
  dropCarry();
  promptMemory.isTurnOpen = true;
  return writeRecord($, { ...record, dropped: record.dropped + dropped });
}
function endTurnRecord() {
  promptMemory.isTurnOpen = false;
  dropCarry();
}
function scheduleFlush($) {
  if (promptMemory.flush !== null) return;
  promptMemory.flush = $.clock.after(FLUSH_MS, () => {
    promptMemory.flush = null;
    update14($, promptAtom, () => promptMemory.record).catch(() => void 0);
  });
}
async function recordAttachment($, e, next) {
  const result = await next(e);
  if (e.agentId !== void 0) return result;
  try {
    const now = await $.clock.now();
    const text = result.text;
    if (e.origin.kind === "hook" && e.origin.event === KIT_HOOK_EVENT) {
      $.clock.after(0, () => {
        refreshKit($).catch(() => void 0);
      });
    }
    const part = partOf(e.type, e.origin, text, now);
    promptMemory.record = addPart(promptMemory.record, part);
    if (!promptMemory.isTurnOpen) {
      const carried = carryPart(promptMemory.carry, part);
      promptMemory.carry = carried.carry;
      promptMemory.carryDropped += carried.dropped;
    }
    scheduleFlush($);
  } catch {
  }
  return result;
}

// hooks/snapshot/effects.ts
async function readLevel($) {
  return await readScoreLevel($) ?? await readKitScoreLevel($);
}
async function readSnapshot($) {
  await readTick($);
  const now = await $.clock.now();
  const [live, usage, session, turns, pace, totals, stats, failures, agents, cache2, drawing, scoreLevel, rec, handoff, stack, kit] = await Promise.all([
    readLive($),
    readUsage($),
    readSession($),
    readTurns($),
    readPace($),
    readTotals($),
    readStats($),
    readFailures($),
    readAgents($),
    readCache($),
    readPlanDrawing($, now),
    readLevel($),
    readRec($),
    readHandoff($),
    readStack($),
    readKit($)
  ]);
  const runway = runwayOf(stack, usage, session.model);
  return {
    now,
    live,
    usage,
    session,
    turns,
    pace,
    totals,
    stats,
    failures,
    agents,
    cache: cache2,
    drawing,
    scoreLevel,
    rec: recSummary(rec),
    handoff,
    stack,
    runway,
    forecast: forecastTargetOf(handoff, usage, runway),
    kit
  };
}

// hooks/plugins/effects.ts
var pluginsMemory = { rows: [], readAt: null };
async function readPluginRows($) {
  const now = await $.clock.now().catch(() => null);
  if (now !== null && pluginsMemory.readAt !== null && now - pluginsMemory.readAt < READ_EVERY_MS2) return pluginsMemory.rows;
  const path = installedPathOf(await readConfigLocation($));
  const installedText = path === null ? null : await $.fs.read(path).catch(() => null);
  const root = await readRootOrCwd($).catch(() => "");
  pluginsMemory.rows = pluginRows({ layers: await readSettingsLayers($), installedText, root });
  pluginsMemory.readAt = now;
  return pluginsMemory.rows;
}

// hooks/skip/effects.ts
import { atom as atom16, read as read16, update as update16 } from "claude-code";

// hooks/skip/skip.ts
function isAnswered(stored) {
  return typeof stored === "object" && stored !== null && typeof stored.answeredAt === "number";
}

// hooks/transcript/effects.ts
import { atom as atom15, read as read15, update as update15 } from "claude-code";

// hooks/transcript/constants.ts
var CHUNK_BYTES = 1048576;
var RUN_BYTES = 16 * 1048576;
var RUN_MS = 250;
var FIRST_TAIL_BYTES = 8 * 1048576;
var READ_EVERY_MS3 = 3e4;
var NESTED_MEMORY = "nested_memory";
var SKIP_TEXT = "hook was skipped";
var SKIP_PREFIX = "alfred-mods: its ";
var SYSTEM_TYPE = "system";
var INFORMATIONAL_SUBTYPE = "informational";
var ATTACHMENT_TYPE = "attachment";
var NEWLINE = "\n";
var TRAILING_CR = /\r$/;
var NON_ALPHANUMERIC = /[^A-Za-z0-9]/g;
var PROJECTS_FOLDER = "projects";
var TRANSCRIPT_SUFFIX = ".jsonl";
var UTF8_ONE_BYTE_MAX = 127;
var UTF8_TWO_BYTE_MAX = 2047;
var UTF8_THREE_BYTE_MAX = 65535;
var HIGH_SURROGATE_MIN = 55296;
var HIGH_SURROGATE_MAX = 56319;
var LOW_SURROGATE_MIN = 56320;
var LOW_SURROGATE_MAX = 57343;
var CONFIG_FOLDER = ".claude";
var RULE_TYPE = { user: "User", project: "Project" };

// hooks/transcript/notify.ts
function notifyAll(listeners) {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
    }
  }
}

// hooks/transcript/lines.ts
function utf8Length(text) {
  let bytes = 0;
  for (let index = 0; index < text.length; index++) {
    const unit = text.charCodeAt(index);
    if (unit <= UTF8_ONE_BYTE_MAX) bytes += 1;
    else if (unit <= UTF8_TWO_BYTE_MAX) bytes += 2;
    else if (unit >= HIGH_SURROGATE_MIN && unit <= HIGH_SURROGATE_MAX) {
      const next = text.charCodeAt(index + 1);
      if (next >= LOW_SURROGATE_MIN && next <= LOW_SURROGATE_MAX) {
        bytes += 4;
        index++;
      } else bytes += 3;
    } else if (unit <= UTF8_THREE_BYTE_MAX) bytes += 3;
  }
  return bytes;
}
function firstNewlineByte(binary) {
  return binary.indexOf(NEWLINE);
}
function derivedTranscriptPath(configFolder, root, sessionId) {
  const folder = root.replace(NON_ALPHANUMERIC, "-");
  const base = withoutTrailingSeparators(configFolder);
  return `${base}/${PROJECTS_FOLDER}/${folder}/${sessionId}${TRANSCRIPT_SUFFIX}`;
}
function ruleTypeOf(path, configFolder) {
  const file = slashed(path);
  const base = folderKey(configFolder);
  if (base === "") return RULE_TYPE.project;
  const fold = (text) => isDrive(file) || isDrive(`${base}/`) ? text.toLowerCase() : text;
  return fold(file).startsWith(`${fold(base)}/`) ? RULE_TYPE.user : RULE_TYPE.project;
}
function parseLine(line) {
  try {
    return JSON.parse(line);
  } catch {
    return void 0;
  }
}
function memoryPath(entry) {
  const attachment = entry["attachment"];
  if (!isRecord2(attachment) || attachment["type"] !== NESTED_MEMORY) return void 0;
  const path = attachment["path"];
  return typeof path === "string" ? path : void 0;
}
function isSkipNotice(entry) {
  const content = entry["content"];
  return entry["type"] === SYSTEM_TYPE && entry["subtype"] === INFORMATIONAL_SUBTYPE && typeof content === "string" && content.startsWith(SKIP_PREFIX) && content.includes(SKIP_TEXT);
}
function scanChunk(text) {
  const lastNewline = text.lastIndexOf(NEWLINE);
  if (lastNewline < 0) return { consumedBytes: 0, hasNewline: false, paths: [], isSkipNoticed: false };
  const whole3 = text.slice(0, lastNewline + 1);
  const paths = [];
  let isSkipNoticed = false;
  for (const raw of whole3.split(NEWLINE)) {
    const line = raw.replace(TRAILING_CR, "");
    const holdsMemory = line.includes(NESTED_MEMORY);
    const holdsSkip = line.includes(SKIP_TEXT);
    if (!holdsMemory && !holdsSkip) continue;
    const entry = parseLine(line);
    if (!isRecord2(entry)) continue;
    if (holdsMemory && entry["type"] === ATTACHMENT_TYPE) {
      const path = memoryPath(entry);
      if (path !== void 0) paths.push(path);
    }
    if (holdsSkip && isSkipNotice(entry)) isSkipNoticed = true;
  }
  return { consumedBytes: utf8Length(whole3), hasNewline: true, paths, isSkipNoticed };
}

// hooks/transcript/effects.ts
var INITIAL_READER = { sessionId: null, offset: 0, isInLongLine: false, startedAtTail: false, hasReachedEnd: false };
var FROM_START = { offset: 0, isInLongLine: false, startedAtTail: false, hasReachedEnd: false };
var readerAtom = atom15({ plugin: "alfred-mods", key: "transcript" }, INITIAL_READER, { shape: "transcript-2" });
function readReader($) {
  return read15($, readerAtom);
}
function updateReader($, change) {
  return update15($, readerAtom, change);
}
var readerMemory = {
  generation: 0,
  lastRunAt: null,
  lastTurnCount: null,
  running: null,
  wasRead: false,
  startedAtTail: false,
  hasReachedEnd: false,
  isKnown: false,
  note: null,
  listeners: []
};
function transcriptState() {
  return {
    isKnown: readerMemory.isKnown,
    note: readerMemory.note,
    isCountedInFull: readerMemory.isKnown && readerMemory.hasReachedEnd && !readerMemory.startedAtTail
  };
}
function onSkipNotice(listener) {
  readerMemory.listeners = [listener];
}
async function resetTranscript($) {
  readerMemory.generation++;
  readerMemory.lastRunAt = null;
  readerMemory.lastTurnCount = null;
  readerMemory.wasRead = false;
  readerMemory.startedAtTail = false;
  readerMemory.hasReachedEnd = false;
  readerMemory.isKnown = false;
  readerMemory.note = null;
  await updateReader($, () => INITIAL_READER);
}
async function configFolderOf($) {
  const { configDir, home } = await readConfigLocation($);
  if (configDir !== "") return configDir;
  return home === "" ? "" : `${home}/${CONFIG_FOLDER}`;
}
async function pathOf($, folder, root, sessionId) {
  try {
    const given = (await $.session.info()).transcriptPath;
    if (given !== "") return { path: given, isDerived: false };
  } catch {
  }
  return folder === "" ? null : { path: derivedTranscriptPath(folder, root, sessionId), isDerived: true };
}
function startOf(size) {
  return size > FIRST_TAIL_BYTES ? { offset: size - FIRST_TAIL_BYTES, isInLongLine: true } : { offset: 0, isInLongLine: false };
}
async function readRun($) {
  const generation = readerMemory.generation;
  const sessionId = await $.session.id();
  const isCurrent = async () => {
    const currentId = await $.session.id();
    return generation === readerMemory.generation && sessionId === currentId;
  };
  const root = await readRootOrCwd($);
  const configFolder = await configFolderOf($);
  const found = await pathOf($, configFolder, root, sessionId);
  const markMissing = async () => {
    if (!await isCurrent()) return;
    readerMemory.isKnown = false;
    readerMemory.note = readerMemory.wasRead ? "unread" : "not-found";
  };
  const markUnread = async () => {
    if (!await isCurrent()) return;
    readerMemory.isKnown = false;
    readerMemory.note = "unread";
  };
  if (found === null) return markMissing();
  if (!await $.fs.exists(found.path)) {
    if (found.isDerived || readerMemory.wasRead) return markMissing();
    if (!await isCurrent()) return;
    readerMemory.isKnown = true;
    readerMemory.note = null;
    return;
  }
  let size;
  try {
    size = (await $.fs.stat(found.path)).size;
  } catch {
    return markUnread();
  }
  const saved = await readReader($);
  const isSame = saved.sessionId === sessionId;
  const start = startOf(size);
  let { offset, isInLongLine, startedAtTail, hasReachedEnd } = isSame ? saved.offset <= size ? saved : FROM_START : { ...start, startedAtTail: start.offset > 0, hasReachedEnd: false };
  const startedAt = await $.clock.now();
  let bytesRead = 0;
  let isPartialTail = false;
  try {
    while (offset < size && bytesRead < RUN_BYTES && await $.clock.now() - startedAt < RUN_MS) {
      const length = Math.min(CHUNK_BYTES, size - offset);
      const entries = [];
      let isSkipNoticed = false;
      if (isInLongLine) {
        const binary = atob((await $.fs.read(found.path, { as: "bytes", offset, length })).base64);
        const newline = firstNewlineByte(binary);
        offset += newline < 0 ? binary.length : newline + 1;
        isInLongLine = newline < 0;
      } else {
        const scan = scanChunk(await $.fs.read(found.path, { offset, length }));
        if (!scan.hasNewline && length < CHUNK_BYTES) {
          isPartialTail = true;
          break;
        }
        offset += scan.hasNewline ? scan.consumedBytes : length;
        isInLongLine = !scan.hasNewline;
        isSkipNoticed = scan.isSkipNoticed;
        for (const path of scan.paths) {
          const entry = ruleEntry(path, ruleTypeOf(path, configFolder), root, linkEnds());
          if (entry !== null) entries.push(entry);
        }
      }
      bytesRead += length;
      const currentId = await $.session.id();
      if (generation !== readerMemory.generation || currentId !== sessionId) return;
      if (entries.length > 0) await addPathRules($, entries);
      if (!await isCurrent()) return;
      await updateReader($, () => ({ sessionId, offset, isInLongLine, startedAtTail, hasReachedEnd }));
      if (isSkipNoticed) notifyAll(readerMemory.listeners);
    }
  } catch {
    return markUnread();
  }
  if (!await isCurrent()) return;
  hasReachedEnd = hasReachedEnd || isPartialTail || offset >= size;
  await updateReader($, () => ({ sessionId, offset, isInLongLine, startedAtTail, hasReachedEnd }));
  readerMemory.startedAtTail = startedAtTail;
  readerMemory.hasReachedEnd = hasReachedEnd;
  readerMemory.wasRead = true;
  readerMemory.isKnown = true;
  readerMemory.note = null;
}
function readTranscriptIfDue($, now) {
  if (readerMemory.running !== null) return Promise.resolve();
  const generation = readerMemory.generation;
  const run = (async () => {
    try {
      const turnCount = (await readSession($)).turnCount;
      const isDue = readerMemory.lastRunAt === null || now - readerMemory.lastRunAt >= READ_EVERY_MS3 || turnCount !== readerMemory.lastTurnCount;
      if (!isDue) return;
      readerMemory.lastRunAt = now;
      readerMemory.lastTurnCount = turnCount;
      await readRun($);
    } catch {
      if (generation !== readerMemory.generation) return;
      readerMemory.isKnown = false;
      readerMemory.note = "unread";
    }
  })().finally(() => {
    readerMemory.running = null;
  });
  readerMemory.running = run;
  return run;
}

// hooks/skip/effects.ts
var skipAtom = atom16({ plugin: "alfred-mods", key: "skip" }, INITIAL_SKIP_ASK, { shape: "skip-1" });
function readSkipAsk($) {
  return read16($, skipAtom);
}
function updateSkipAsk($, change) {
  return update16($, skipAtom, change);
}
function closeAsk($) {
  return updateSkipAsk($, (current) => current.isAskUp ? { ...current, isAskUp: false } : current);
}
async function raiseAsk($) {
  if ((await readSkipAsk($)).isSkipped) return;
  if (isAnswered(await $.store.get(SKIP_ASK_KEY).catch(() => null))) return;
  await updateSkipAsk($, () => ({ isSkipped: true, isAskUp: true }));
}
function watchSkipNotices($, isLeftOut) {
  if (isLeftOut) return;
  onSkipNotice(() => {
    raiseAsk($).catch(() => void 0);
  });
}
async function leaveOutSkipped($) {
  let reason;
  try {
    reason = (await $.config.set({ key: OPTION_KEY, value: true })).deny;
  } catch (err) {
    reason = err instanceof Error ? err.message : String(err);
  }
  if (reason !== void 0) {
    const text = `Could not leave out the skipped hooks: ${reason}. Set '${OPTION_TITLE}' in /config.`;
    toast($, text);
    return text;
  }
  await closeAsk($);
  return LEFT_OUT_TEXT;
}
async function neverAskSkip($) {
  const isStored = await $.clock.now().then((answeredAt) => $.store.set(SKIP_ASK_KEY, { answeredAt })).then(() => true, () => false);
  await closeAsk($);
  return isStored ? NEVER_TEXT : NEVER_UNSAVED_TEXT;
}

// hooks/mcp/effects.ts
import { atom as atom17, read as read17, update as update17 } from "claude-code";

// hooks/mcp/off.ts
var namesIn = (value) => Array.isArray(value) ? value.filter((name) => typeof name === "string") : [];
function projectEntry(configText2, root) {
  if (configText2 === null) return null;
  let parsed;
  try {
    parsed = JSON.parse(configText2);
  } catch {
    return null;
  }
  if (!isRecord2(parsed) || !isRecord2(parsed[CONFIG_PROJECTS_KEY])) return null;
  const found = Object.entries(parsed[CONFIG_PROJECTS_KEY]).filter(([key2, entry]) => isRecord2(entry) && isFolderOf(key2, root)).sort(([a], [b]) => folderKey(b).length - folderKey(a).length)[0];
  return found !== void 0 && isRecord2(found[1]) ? found[1] : null;
}
function offServerNames(input) {
  const entry = projectEntry(input.configText, input.root);
  const optedIn = new Set(namesIn(entry?.[PROJECT_ON_KEY]));
  const optedOut = namesIn(entry?.[PROJECT_OFF_KEY]).filter((name) => !DEFAULT_OFF_SERVERS.includes(name));
  const off = /* @__PURE__ */ new Set([...optedOut, ...DEFAULT_OFF_SERVERS.filter((name) => !optedIn.has(name))]);
  for (const layer of Object.values(input.layers)) {
    if (!isRecord2(layer)) continue;
    for (const name of namesIn(layer[SETTINGS_OFF_KEY])) off.add(name);
    const denied = Array.isArray(layer[SETTINGS_DENIED_KEY]) ? layer[SETTINGS_DENIED_KEY] : [];
    for (const rule of denied) if (isRecord2(rule) && typeof rule[DENIED_NAME_FIELD] === "string") off.add(rule[DENIED_NAME_FIELD]);
  }
  return off;
}
function offServerPrefixes(layers) {
  return Object.values(layers).some((layer) => isRecord2(layer) && layer[SETTINGS_CONNECTORS_OFF_KEY] === true) ? [CONNECTOR_PREFIX] : [];
}
function withoutOff(servers, off, fromTools, offPrefixes = []) {
  const spelledOff = new Set([...off].map(spelledName));
  const spelledPrefixes = offPrefixes.map(spelledName);
  const isNamedOff = (server) => off.has(server.name) || offPrefixes.some((prefix) => server.name.startsWith(prefix)) || server.isSeeded === true && (spelledOff.has(server.name) || spelledPrefixes.some((prefix) => server.name.startsWith(prefix)));
  const isOff = (server) => isNamedOff(server) && !fromTools.some((toolServer) => isShownBy(server, toolServer));
  return servers.some(isOff) ? servers.filter((server) => !isOff(server)) : servers;
}

// hooks/mcp/effects.ts
var mcpAtom = atom17({ plugin: "alfred-mods", key: "mcp" }, INITIAL_SERVERS, { shape: "mcp-3" });
var mcpMemory = {
  lastReadAt: null,
  isReading: false,
  last: [],
  reading: /* @__PURE__ */ new Set(),
  unreadable: /* @__PURE__ */ new Map(),
  isReadOff: false
};
function readMcp($) {
  return read17($, mcpAtom);
}
var baseOf = (servers) => servers.length > 0 ? servers : mcpMemory.last;
async function updateMcp($, change) {
  const current = await read17($, mcpAtom);
  if (current.length > 0) mcpMemory.last = current;
  const base = baseOf(current);
  if (isSameServers(base, change(base))) return;
  await update17($, mcpAtom, (servers) => {
    mcpMemory.last = change(baseOf(servers));
    return mcpMemory.last;
  });
}
async function keepMcp($) {
  if (mcpMemory.last.length === 0 || (await read17($, mcpAtom)).length > 0) return;
  await update17($, mcpAtom, (servers) => servers.length > 0 ? servers : mcpMemory.last);
}
async function trackMcpConnect($, e, next) {
  if (!isEngineRaise(next.origin)) return next(e);
  const now = await $.clock.now();
  await updateMcp($, (servers) => markLoading(servers, e.server, now));
  const answer = await next(e);
  const refusal = refusalOf(answer);
  await updateMcp($, (servers) => refusal === null ? markPassed(servers, e.server, now) : markFailed(servers, e.server, refusal)).catch(() => void 0);
  return answer;
}
async function readOffServers($) {
  const root = await readRootOrCwd($).catch(() => "");
  const layers = await readSettingsLayers($);
  return { names: offServerNames({ configText: await readConfigTextCached($), root, layers }), prefixes: offServerPrefixes(layers) };
}
async function refreshMcp($, now) {
  mcpMemory.lastReadAt = now;
  const names = await $.tool.list().then(toolServers, () => []);
  const { names: off, prefixes } = await readOffServers($);
  await updateMcp($, (servers) => withoutOff(settle(servers, names, now, mcpMemory.isReadOff ? null : mcpMemory.unreadable), off, names, prefixes));
  readServerStates($, baseOf(await read17($, mcpAtom)));
}
function readServerStates($, servers) {
  if (mcpMemory.isReadOff) return;
  for (const server of serversToRead(servers, mcpMemory.reading, mcpMemory.unreadable)) {
    mcpMemory.reading.add(server.name);
    void readServerState($, server).finally(() => mcpMemory.reading.delete(server.name));
  }
}
async function readServerState($, server) {
  let outcome;
  try {
    outcome = readOutcome(await $.mcp.connect(server.name));
  } catch {
    outcome = null;
  }
  if (outcome === null) {
    mcpMemory.unreadable.set(server.name, server.since);
    return;
  }
  await updateMcp($, (servers) => markRead(servers, server.name, server.since, outcome)).catch(() => void 0);
}
function seedMcp($, now, isLeftOut) {
  mcpMemory.isReadOff = isLeftOut;
  return refreshMcp($, now);
}
async function pollMcpIfDue($, now, startedAt) {
  if (mcpMemory.isReading || mcpMemory.lastReadAt !== null && now - mcpMemory.lastReadAt < POLL_MS) return;
  mcpMemory.isReading = true;
  try {
    const isHot = now - startedAt < EARLY_MS || (await readMcp($)).some((server) => server.state === "loading");
    if (mcpMemory.lastReadAt === null || now - mcpMemory.lastReadAt >= (isHot ? POLL_MS : IDLE_POLL_MS)) await refreshMcp($, now);
  } catch {
  } finally {
    mcpMemory.isReading = false;
  }
}

// hooks/inspect/effects.ts
async function openInspect($, tab) {
  const opening = $.ui.open({ id: "inspect", title: "Inspect", closeOnEscape: true });
  await updateView($, (view) => ({ ...view, tab }));
  if (tab === "usage" && await isBreakdownStale($)) readBreakdownSoon($);
  const opened = await opening;
  if (!opened.isPlaced) return opened;
  if (tab === "now" || tab === "tools") {
    await markFailuresSeen($);
  }
  return opened;
}
async function showPaneOn($, tab, tabs) {
  const isOpen = (await $.ui.panes().catch(() => [])).some((pane) => pane.id === "inspect");
  if (isOpen && tabs.includes((await readView($)).tab)) return "";
  const opened = await openInspect($, tab);
  return opened.isPlaced ? "" : ` The pane is open but not drawn: ${opened.reason}.`;
}
async function runBandCommand($, word, refresh) {
  const mode = BAND_MODES.find((bandMode) => bandMode === word);
  if (mode !== void 0) return writeUserField($, "band", mode);
  await refresh();
  const resolved = resolvedSettings();
  return `Band: ${resolved?.values.band ?? DEFAULTS.band} - from ${sourceLabel(resolved?.from.band ?? "default", "/band", isConfigDirSet())}. ${bandHelp(sourceFileName("user", isConfigDirSet()))}`;
}
async function runSkipCommand($, word) {
  if (word === SKIP_WORDS.leave) return leaveOutSkipped($);
  if (word === SKIP_WORDS.never) return neverAskSkip($);
  return SKIP_USAGE;
}
async function runFailureCommand($, action, word) {
  const list = numberedFailureList(await readFailures($));
  const newest = list[list.length - 1];
  if (newest === void 0) return `No tool failure to ${action}.`;
  const wanted = word === void 0 ? newest.number : ordinalOf(word);
  const failure = list.find((entry) => entry.number === wanted)?.failure;
  const oldest = list[0]?.number ?? newest.number;
  if (failure === void 0) {
    const range = oldest === newest.number ? `the pane lists failure ${oldest}` : `the pane lists failures ${oldest} to ${newest.number}`;
    return `No failure ${oneLine(printable(word ?? ""), 20)}: ${range}.`;
  }
  const name = `failure ${wanted} (${failure.tool}${failure.target === "" ? "" : `  ${oneLine(printable(failure.target), 40)}`})`;
  if (action === "copy") {
    if (failure.outcome !== "error") return `Nothing to copy: ${name} was ${failure.outcome}, not an error.`;
    const done = await $.ui.copy({ text: failure.detail });
    return done.isCopied ? `Copied the error of ${name}.` : `Not copied: ${copyWhy(done.reason)}.`;
  }
  if (failure.outcome !== "error" && failure.outcome !== "blocked") return `Nothing to show: ${name} was ${failure.outcome}.`;
  return runToggleCommand($, failure.id, name, "now", ["now", "tools"]);
}
async function runReportCommand($, word) {
  const list = reportRows(await readAgents($));
  if (list.length === 0) return "No agent report to show.";
  const ordinal = ordinalOf(word);
  const row2 = list[ordinal - 1];
  if (row2 === void 0) return outOfRange("report", word, list.length, "top");
  return runToggleCommand($, `report:${row2.id}`, `report ${ordinal} (${row2.type} \xB7 ${oneLine(printable(row2.description), 40)})`, "agents", ["agents"]);
}
async function runToggleCommand($, id, name, tab, tabs) {
  const isShown = (await readView($)).expandedIds.includes(id);
  await toggleExpanded($, id);
  if (isShown) return `Hid ${name}.`;
  return `Showing ${name} in the inspect pane.${await showPaneOn($, tab, tabs)}`;
}
async function openInspectFromBand($) {
  const opened = await openInspect($, "now");
  if (!opened.isPlaced) toast($, `Inspect pane not drawn: ${opened.reason}`);
}
async function toggleExpanded($, id) {
  await updateView($, (view) => ({ ...view, expandedIds: view.expandedIds.includes(id) ? view.expandedIds.filter((expandedId) => expandedId !== id) : [...view.expandedIds, id] }));
}
async function runInspectCommand($, e, refresh) {
  const words = e.args.trim().split(/\s+/);
  const word = (words[0] ?? "").toLowerCase();
  if (word === "close") return { text: await closePane($, "inspect", "inspect pane") };
  if (word === "band") return { text: mask(await runBandCommand($, (words[1] ?? "").toLowerCase(), refresh)) };
  if (word === "show" || word === "copy") return { text: mask(await runFailureCommand($, word, words[1])) };
  if (word === "report") return { text: mask(await runReportCommand($, words[1])) };
  if (word === "fill") return { text: await fillStackPrompt($) };
  if (word === "skip") return { text: mask(await runSkipCommand($, (words[1] ?? "").toLowerCase())) };
  const tab = TAB_NAMES.find((name) => name === (word === "" ? "now" : word));
  if (tab === void 0) return { text: inspectHelp(sourceFileName("user", isConfigDirSet())) };
  if (tab === "plan") {
    const name = words[1] ?? null;
    const good = (await readPlans($)).planFiles.filter((planFile) => planFile.value !== null).map((planFile) => planFile.name).sort();
    if (name !== null && !good.includes(name)) {
      const asked = oneLine(printable(name), 40);
      return { text: good.length === 0 ? `No plan named ${asked}. ${noPlanFileText(planSourcesInForce())}` : `No plan named ${asked}. Plans: ${good.join(", ")}.` };
    }
    await updateView($, (view) => view.pinnedPlan === name ? view : { ...view, pinnedPlan: name });
  }
  const opened = await openInspect($, tab);
  return { text: opened.isPlaced ? "Opened the inspect pane." : `The inspect pane is open but not drawn: ${opened.reason}.` };
}
async function drawInspectPane($, e, pending) {
  const snapshot = await readSnapshot($);
  const { now, live: counts, failures: rows, drawing, usage, handoff, session, runway } = snapshot;
  const shown = await readView($);
  const [blockers, parts, loops, plugins, mcpServers] = await Promise.all([
    readBlockers($),
    readParts($),
    readLoops($),
    shown.tab === "now" ? readPluginRows($) : void 0,
    shown.tab === "now" ? readMcp($) : void 0
  ]);
  const input = {
    now,
    columns: e.props.bodyColumns,
    isWorking: counts.turnId !== null,
    live: counts,
    usage,
    session,
    turns: snapshot.turns,
    newFailures: rows.filter((failure) => failure.isNew).length,
    pace: snapshot.pace,
    failures: rows,
    stats: snapshot.stats,
    totals: snapshot.totals,
    view: shown,
    agents: snapshot.agents,
    cache: snapshot.cache,
    plan: drawing.band,
    isPlanInvalid: drawing.invalid,
    score: drawing.score,
    isPlanScore: drawing.isPlanScore,
    scoreLevel: snapshot.scoreLevel,
    blockers,
    parts,
    loops,
    rec: snapshot.rec,
    forecast: snapshot.forecast,
    handoff: handoffViewOf(handoff, usage, counts.turnId !== null, runway),
    stack: { view: snapshot.stack, prompt: stackPrompt(), runway, sessionModel: session.model },
    kit: snapshot.kit,
    plugins,
    isConfigDirSet: isConfigDirSet(),
    ...mcpServers === void 0 ? {} : { mcpServers }
  };
  const bar = tabBar(shown.tab, counts.turnId !== null, e.props.bodyColumns);
  const body = shown.tab === "usage" ? usageLines(input) : shown.tab === "agents" ? agentsLines(input) : shown.tab === "cache" ? cacheLines(input) : shown.tab === "tools" ? toolsLines(input) : shown.tab === "timeline" ? timelineLines(input.turns, Math.max(3, e.props.scroll.bodyRows - 1 - bar.length), usage.rateWindows.length > 0, e.props.bodyColumns) : shown.tab === "plan" ? planLines(drawing.shown, drawing.scores, { invalid: drawing.invalid, others: drawing.others, otherScores: drawing.otherScores, updatedAt: drawing.updatedAt, now, columns: e.props.bodyColumns }, plansPlaces(planSourcesInForce())) : shown.tab === "prompt" ? promptLines2(await readPrompt($), e.props.bodyColumns) : nowLines(input);
  const press = {
    "tab-now": () => openInspect($, "now"),
    "tab-usage": () => openInspect($, "usage"),
    "tab-agents": () => openInspect($, "agents"),
    "tab-tools": () => openInspect($, "tools"),
    "tab-cache": () => openInspect($, "cache"),
    compact: () => compactNow($, pending),
    "handoff-save": () => saveNow($),
    "stack-fill": async () => toast($, await fillStackPrompt($)),
    "handoff-compact": () => saveThenCompact($, pending),
    "handoff-dismiss": () => dismissAsk($),
    "tab-timeline": () => openInspect($, "timeline"),
    "tab-plan": () => openInspect($, "plan"),
    "tab-prompt": () => openInspect($, "prompt")
  };
  for (const row2 of rows) {
    press[`show-${row2.id}`] = () => toggleExpanded($, row2.id);
    press[`copy-${row2.id}`] = () => $.ui.copy({ text: row2.detail, surface: e.surface });
  }
  for (const agent of input.agents) {
    if (agent.report !== null) press[`report-${agent.id}`] = () => toggleExpanded($, `report:${agent.id}`);
  }
  const isMain = e.surface === "terminal" && e.viewport?.isFullscreen === false;
  const lines = isMain ? asCommands([...bar, ...body], paneCommands(rows, input.agents)) : [...bar, ...body];
  return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: settlePresses($, press), columns: e.props.bodyColumns });
}

// hooks/band/effects.ts
var INITIAL_BAND_SETTING = { mode: "calm" };
var bandSettingAtom = atom18({ plugin: "alfred-mods", key: "band" }, INITIAL_BAND_SETTING, { shape: "band-1" });
function readBandSetting($) {
  return read18($, bandSettingAtom);
}
function updateBandSetting($, change) {
  return update18($, bandSettingAtom, change);
}
var bandMemory = { isUnder: false, columns: null, hasFooter: false, hasStatusLine: false };
async function applyBandSetting($) {
  const values = settingsInForce();
  const mode = values.band;
  const isOpen = values.bandRows;
  const isUnder = values.bandPlace === "under";
  bandMemory.isUnder = isUnder;
  const next = { mode, ...isOpen ? { isToolsOpen: true } : {}, ...isUnder ? { isUnder: true } : {} };
  await updateBandSetting($, (setting) => setting.mode === mode && setting.isToolsOpen === true === isOpen && setting.isUnder === true === isUnder ? setting : next);
  return mode;
}
var isPassingAbove = (surface) => bandMemory.isUnder && surface === "terminal" && bandMemory.hasFooter;
async function readBandInput($, at) {
  const snapshot = await readSnapshot($);
  const [setting, parts, account, mcp, skipAsk2] = await Promise.all([readBandSetting($), readParts($), readAccount($), readMcp($), readSkipAsk($)]);
  const transcript = transcriptState();
  const { drawing, handoff } = snapshot;
  return {
    now: snapshot.now,
    columns: at.columns,
    ...at.maxRows === void 0 ? {} : { maxRows: at.maxRows },
    isWorking: at.isWorking,
    live: snapshot.live,
    usage: snapshot.usage,
    session: snapshot.session,
    turns: snapshot.turns,
    newFailures: snapshot.failures.filter((failure) => failure.isNew).length,
    pace: snapshot.pace,
    agents: snapshot.agents,
    cache: snapshot.cache,
    plan: drawing.band,
    isPlanInvalid: drawing.invalid,
    score: drawing.score,
    isPlanScore: drawing.isPlanScore,
    scoreLevel: snapshot.scoreLevel,
    rec: snapshot.rec,
    forecast: snapshot.forecast,
    handoffAskStep: handoff.isAskUp ? handoff.handledStep : null,
    isSkipAskUp: skipAsk2.isAskUp,
    runway: snapshot.runway,
    account: { org: account.org, kind: account.kind },
    mcp: mcpItem(mcp),
    alfredModes: alfredModesLine(snapshot.stack, at.columns - SOURCE_LABEL_CELLS),
    kitModes: kitModesLine(snapshot.kit, at.columns - SOURCE_LABEL_CELLS),
    alfredModesShort: alfredModesShortLine(snapshot.stack, at.columns - SOURCE_LABEL_CELLS),
    kitModesShort: kitModesShortLine(snapshot.kit, at.columns - SOURCE_LABEL_CELLS),
    models: modelsLine(snapshot.kit, at.columns - SOURCE_LABEL_CELLS),
    mode: setting.mode,
    totals: snapshot.totals,
    stats: snapshot.stats,
    isToolsOpen: setting.isToolsOpen === true,
    skillListing: parts.skills ?? null,
    rules: {
      always: parts.rules ?? [],
      byPath: snapshot.session.pathRuleKeys ?? [],
      isTracked: transcript.isKnown || !at.isLeftOut,
      isSinceResume: !transcript.isCountedInFull,
      ...transcript.note === null ? {} : { note: transcript.note }
    },
    ...at.under === void 0 ? {} : { under: at.under }
  };
}
function bandButtons($, pending) {
  return settlePresses($, {
    inspect: () => openInspectFromBand($),
    compact: () => compactNow($, pending),
    handoff: () => saveNow($),
    [ASK_BUTTONS.leave.key]: () => leaveOutSkipped($),
    [ASK_BUTTONS.never.key]: () => neverAskSkip($)
  });
}
async function drawBandAbove($, e, next, pending, isLeftOut) {
  if (isPassingAbove(e.surface)) {
    await readBandSetting($);
    if (bandMemory.columns !== e.props.bodyColumns) {
      bandMemory.columns = e.props.bodyColumns;
      $.ui.invalidate("ui.render");
    }
    return next(e);
  }
  if (e.props.hasSurvey) {
    setBandShown(false);
    return next(e);
  }
  const lines = bandLines(await readBandInput($, { columns: e.props.bodyColumns, maxRows: e.props.maxRows, isWorking: e.props.isWorking, isLeftOut }));
  setBandShown(lines.length > 0 && e.props.isCollapsed === false);
  if (lines.length === 0) return next(e);
  return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: bandButtons($, pending), columns: e.props.bodyColumns });
}
async function drawBandUnder($, e, next, pending, isLeftOut) {
  const setting = await readBandSetting($);
  const viewport = e.viewport;
  if (setting.isUnder !== true || e.surface !== "terminal" || viewport === void 0) return next(e);
  if (!bandMemory.hasFooter) {
    bandMemory.hasFooter = true;
    $.ui.invalidate("ui.render");
  }
  const columns = Math.min(viewport.columns - 5, bandMemory.columns ?? Infinity);
  const isPinned = isStatusLinePinned();
  const maxRows = underRows(viewport, { hasStatusLine: bandMemory.hasStatusLine, isPinned });
  const under = { buttons: viewport.isFullscreen === true ? "click" : "text" };
  const lines = bandLines(await readBandInput($, { columns, maxRows, isWorking: e.props.isWorking, under, isLeftOut }));
  setBandShown(lines.length > 0);
  const beneath = await next(e);
  if (lines.length === 0) return beneath;
  return drawUnder($.ui.resolve(e), e, beneath, lines, { noColor: await isNoColor($), press: bandButtons($, pending), columns });
}
async function drawSpinner($, e, next) {
  const text = spinnerSuffix({
    requestId: e.requestId ?? "",
    live: await readLive($),
    percent: (await readUsage($)).contextPercent,
    agents: await readAgents($)
  });
  const word = mask(e.props.word);
  const message = e.props.message === null ? null : mask(e.props.message);
  const props = word === e.props.word && message === e.props.message ? e.props : { ...e.props, word, message };
  if (text === null) return props === e.props ? next(e) : next({ ...e, props });
  return next({ ...e, props: { ...props, suffix: `${e.props.suffix} ${mask(printable(text))}` } });
}
function drawBandAboveFailed($, e, next) {
  if (isPassingAbove(e.surface)) return next(e);
  setBandShown(false);
  return drawNote($.ui.resolve(e), bandFailed(next.error.kind));
}
async function drawBandUnderFailed($, e, next) {
  if (!bandMemory.isUnder || e.surface !== "terminal") return next(e);
  setBandShown(false);
  return drawUnderNote($.ui.resolve(e), await next(e), bandFailed(next.error.kind));
}
async function resetBandFooter($) {
  bandMemory.hasFooter = false;
  bandMemory.columns = null;
  const statusLine = await $.settings.read({ key: "statusLine" }).catch(() => null);
  bandMemory.hasStatusLine = statusLine !== null && statusLine !== void 0;
}

// hooks/apply/effects.ts
async function applySettings($, isStart = false) {
  await applyRec($);
  const level2 = recInForce()?.level ?? "off";
  if (noteRecLevel(level2, isStart)) toast($, recStatus(level2, recWordCount()));
  await applyQuiet($);
  await applyBandSetting($);
  await applyHandoffSetting($);
  await guessEffort($);
  await syncStatusLine($);
}
function loadAndApply($, isStart = false) {
  return loadSettings($, isStart, () => applySettings($, isStart));
}
function reloadSettingsSoon($, e, next) {
  $.clock.after(0, () => {
    loadAndApply($).catch(() => void 0);
  });
  return next(e);
}
function answerRec($, e) {
  return runRecCommand($, e, () => loadAndApply($));
}
function answerInspect($, e) {
  return runInspectCommand($, e, () => loadAndApply($));
}
function answerHandoff($, e, pending) {
  return runHandoffCommand($, e, pending, () => loadAndApply($));
}
function drawRecPaneSynced($, e) {
  return drawRecPane($, e, () => syncStatusLine($));
}

// hooks/setup/constants.ts
var SLASH = {
  init: "/alfred-mods:init",
  configure: "/alfred-mods:configure",
  update: "/alfred-mods:update"
};
var CHOICE_ORDER = [".alfred-mods", ".alfred", "default"];
var FOLDER_VALUES_HINT = `[${CHOICE_ORDER.join("|")}]`;
var SETUP_USAGE = `Usage: ${SLASH.init} ${FOLDER_VALUES_HINT} | ${SLASH.configure} ${FOLDER_VALUES_HINT} | ${SLASH.update}`;
var SETUP_PANE_ID = "alfred-mods-setup";
var SETUP_PANE_TITLE = "Plans folder";
var CHOICE_NOTES = {
  ".alfred-mods": "claude-kit's plan files - recommended",
  ".alfred": `Alfred Code's plans in ${ALFRED_PLANS_DIR}/`,
  default: "Claude Code's own task list - no plan files"
};
var LIVES = {
  ".alfred-mods": `claude-kit's plan files are read from ${PLANS_ROOTS[".alfred-mods"]}/`,
  ".alfred": `Alfred Code's plans are read from ${ALFRED_PLANS_DIR}/`,
  default: "The plan row shows Claude Code's own task list, and no plan file is read"
};
var MOVES_NOTE = " - /alfred-mods:update moves the files";
var NOW_MARK = " (now)";
var ASK_QUESTION = "Which plans should alfred-mods show?";
var ASK_HEADER = "Plans";
var ASK_LABELS = {
  ".alfred-mods": "claude-kit (.alfred-mods, recommended)",
  ".alfred": "Alfred Code (.alfred)",
  default: "default (Claude Code's task list)"
};
var BUTTON_KEY_PREFIX = "choose-";
var PANE_HEADING = "Plans folder";
var PANE_HELP = "A press writes plansFolder in .claude/settings.json and runs the update.";
var PANE_HELP_TYPED = "Type a line to write plansFolder in .claude/settings.json and run the update.";

// hooks/update/constants.ts
var MOVE_CAP = 50;
var LIVE_PLAN_MS = 24 * 36e5;
var STATUS_LIVE_MS = LIVE_PLAN_MS;
var STATUS_CAP = 100;
var RM_TIMEOUT_MS = 3e3;
var RM_ARGV = ["rm", "-f", "--"];
var GITIGNORE_FILE = ".gitignore";
var OLD_INSTALL_PREFIX = "session-inspector@";
var ENABLED_PLUGINS_KEY = "enabledPlugins";
var WRITABLE_SOURCES = ["user", "project", "local"];
var LOCKED_SOURCES = ["policy", "flag"];
var OLD_STATUS_DIR2 = ".claude/session-inspector/status";
var NEW_STATUS_DIR = ".alfred/state/sessions/status";
var MORE_LINE = `more to move - run ${SLASH.update} again`;
var DONE_LINE = "update done";
var NOTHING_LINE = "nothing to update";
var NOT_UTF8_REASON = "not UTF-8 text";
var UNCHECKED_DESTINATION_REASON = "could not check the destination";
var UNCHECKED_COPY_REASON = "could not check the copy";
var PROBE_PREFIX = ".alfred-mods-probe-";
var PROBE_NAME_TRIES = 2;
var PROBE_TEXT = "probe\n";
var UNREAD_NOTE = "could not read it";
var CHANGED_REASON = "it changed while the update ran; run /alfred-mods:update again";
var UNREADABLE_PLAN_NOTE = "it does not read as a plan; fix or remove it";
var LIST_SEPARATOR = ", ";
var REGEX_SPECIALS = /[.*+?^${}()|[\]\\]/g;
var JSON_SUFFIX = ".json";
var REASON_MAX = 60;
var FILE_NOUN = { one: "file", many: "files" };
var PLAN_FILE_NOUN = { one: "plan or scores file", many: "plan and scores files" };
var STATUS_FILE_NOUN = { one: "status file", many: "status files" };
var MORE_STATUS_NOUN = { one: "more old status file", many: "more old status files" };
var OLD_COPY_NOUN = { one: "old copy", many: "old copies" };

// hooks/update/enabled.ts
function switchOffPlugin(text, key2) {
  if (text === null || text.trim() === "") return { why: "parse" };
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { why: "parse" };
  }
  if (!isRecord2(parsed)) return { why: "parse" };
  const enabled = parsed[ENABLED_PLUGINS_KEY];
  if (!isRecord2(enabled) || enabled[key2] !== true) return { why: "key" };
  const quoted = JSON.stringify(key2).replace(REGEX_SPECIALS, "\\$&");
  const found = [...text.matchAll(new RegExp(`(${quoted}\\s*:\\s*)true(?![\\w$])`, "g"))];
  const only = found.length === 1 ? found[0] : void 0;
  if (only?.index === void 0) return { why: "key" };
  return { text: `${text.slice(0, only.index)}${only[1] ?? ""}false${text.slice(only.index + only[0].length)}` };
}

// hooks/update/update.ts
function liveReason(plan, mtimeMs, now) {
  const isInWindow = now - mtimeMs < LIVE_PLAN_MS;
  if (plan === null) return isInWindow ? "writing" : "unreadable";
  return !isPlanDone(plan) && isInWindow ? "writing" : null;
}
var trimmedLine = (line) => line.trim().replace(/^\//, "").replace(/\/$/, "");
function coversRoot(gitignore, root) {
  const parts = root.split("/");
  const covered = parts.map((_, i) => parts.slice(0, i + 1).join("/"));
  return gitignore.split("\n").some((line) => !line.trim().startsWith("#") && covered.includes(trimmedLine(line)));
}
function gitignoreAppend(gitignore, root) {
  const ending = gitignore.includes("\r\n") ? "\r\n" : "\n";
  return `${gitignore}${gitignore === "" || gitignore.endsWith("\n") ? "" : ending}${root}/${ending}`;
}
var isUtf8Text = (text, size) => new TextEncoder().encode(text).length === size;
function oldInstallKeys(enabled) {
  if (!isRecord2(enabled)) return [];
  return Object.entries(enabled).filter(([key2, value]) => key2.startsWith(OLD_INSTALL_PREFIX) && value === true).map(([key2]) => key2);
}
function moveQueue(chosenNames, byFolder) {
  const queue = [];
  const clashed = [];
  for (const [newest] of candidatesByName(byFolder)) {
    if (newest === void 0) continue;
    if (chosenNames.has(newest.name)) clashed.push(newest);
    else queue.push(newest);
  }
  return { queue: queue.sort((first, second) => first.mtimeMs - second.mtimeMs), clashed, listed: byFolder.flat() };
}
var spellingOf = (path) => path.replace(/\\/g, "/").toLowerCase();
function folderRelation(source, chosen) {
  if (source === void 0 || chosen === void 0) return "unknown";
  return spellingOf(source) === spellingOf(chosen) ? "same" : "distinct";
}
var isSeparateCopy = (source, destination, destinationSize, sourceSize) => source !== void 0 && destination !== void 0 && spellingOf(source) !== spellingOf(destination) && destinationSize === sourceSize;
var probeName = (now, token) => `${PROBE_PREFIX}${now}-${token}`;
var copyPath = (root, kind, name) => `${root}/${kind}/${name}${JSON_SUFFIX}`;
var folderPathOf = (path) => path.slice(0, path.lastIndexOf("/"));
var folderOf2 = (root) => `${root}/`;
var countOf2 = (count2, noun) => `${count2} ${count2 === 1 ? noun.one : noun.many}`;
var movedLine = (count2, root) => `moved ${countOf2(count2, PLAN_FILE_NOUN)} to ${folderOf2(root)}`;
var ignoredLine = (count2, root, folder) => `${countOf2(count2, PLAN_FILE_NOUN)} in ${folderOf2(root)} ${count2 === 1 ? "is" : "are"} not shown under plansFolder "${folder}" - ${SLASH.init} ${FILE_PLANS_FOLDER} moves ${count2 === 1 ? "it" : "them"}`;
var copiedLine = (count2, root, from) => `copied ${countOf2(count2, FILE_NOUN)} to ${folderOf2(root)} - remove the ${count2 === 1 ? OLD_COPY_NOUN.one : OLD_COPY_NOUN.many} in ${from.map(folderOf2).join(LIST_SEPARATOR)} by hand`;
var leftInPlaceLine = (name) => `left in place: ${name} - its writer still uses it; run ${SLASH.update} after it finishes`;
var notMovedLine = (name, root, kind) => `not moved: ${name} - its copy did not read back equal; check ${folderOf2(`${root}/${kind}`)}`;
var notMovedReasonLine = (name, reason) => `not moved: ${name} - ${reason}`;
var notUtf8Line = (name) => notMovedReasonLine(name, NOT_UTF8_REASON);
var copyFailureLine = (result, name, root, kind) => {
  if (result === "differs") return notMovedLine(name, root, kind);
  return notMovedReasonLine(name, result === "unchecked" ? UNCHECKED_DESTINATION_REASON : UNCHECKED_COPY_REASON);
};
var unreadablePlanLine = (name) => `left in place: ${name} - ${UNREADABLE_PLAN_NOTE}`;
var unreadPlanLine = (name) => `left in place: ${name} - ${UNREAD_NOTE}`;
var probeLeftLine = (paths) => `could not remove ${paths.join(LIST_SEPARATOR)} - delete ${paths.length === 1 ? "it" : "them"} by hand`;
function leftLine(reason, name) {
  if (reason === "writing") return leftInPlaceLine(name);
  return reason === "unreadable" ? unreadablePlanLine(name) : unreadPlanLine(name);
}
var changedLine = (name) => notMovedReasonLine(name, CHANGED_REASON);
var sameFolderLine = (folder, chosen) => `not moved: ${folderOf2(folder)} is the same folder as ${folderOf2(chosen)}`;
var unknownFolderLine = (folder, chosen) => `not moved: ${folderOf2(folder)} - could not tell if it is the same folder as ${folderOf2(chosen)}`;
var keptBothLine = (name) => `kept both: ${name} (the newer one shows)`;
var gitignoreLine = (root) => `added ${folderOf2(root)} to .gitignore`;
var earlierChoicesLine = (fields, userFile) => `wrote your earlier choices to ${userFile}: ${fields.join(LIST_SEPARATOR)}`;
var oldInstallLine = (key2) => `an old session-inspector install is still on - claude plugin uninstall ${key2}`;
var turnedOffLine = (file, key2) => `turned off the old session-inspector install in ${file} - claude plugin uninstall ${key2} removes its files`;
var statusRemovedLine = (count2) => `removed ${countOf2(count2, STATUS_FILE_NOUN)} from Alfred Code 3.12.1 or older`;
var statusByHandLine = (count2) => `${countOf2(count2, STATUS_FILE_NOUN)} from Alfred Code 3.12.1 or older in ${folderOf2(OLD_STATUS_DIR2)} - delete ${count2 === 1 ? "it" : "them"} by hand`;
var oldStackLine = () => `this session's Alfred Code still writes ${folderOf2(OLD_STATUS_DIR2)} - update Alfred Code to 3.13 or later`;
var isOldStack = (o) => o.oldFiles.some((file) => file.name === o.own) && !o.isOwnInNew;
var statusLines = (o) => isOldStack(o) ? [oldStackLine()] : [];
function statusPlan(o) {
  if (isOldStack(o) || !o.hasNewFolder) return { removable: [], recent: 0, waiting: 0 };
  const isRecent = (file) => o.now - file.mtimeMs < STATUS_LIVE_MS;
  const eligible = o.oldFiles.filter((file) => !isRecent(file)).map((file) => file.name);
  return { removable: eligible.slice(0, STATUS_CAP), recent: o.oldFiles.filter(isRecent).length, waiting: Math.max(0, eligible.length - STATUS_CAP) };
}
var statusHeldLines = (recent, waiting) => [
  ...recent > 0 ? [`${countOf2(recent, STATUS_FILE_NOUN)} from Alfred Code 3.12.1 or older changed in the last 24 hours - left in place`] : [],
  ...waiting > 0 ? [`${countOf2(waiting, MORE_STATUS_NOUN)} - run ${SLASH.update} again`] : []
];
var statusResultLines = (removed, left) => [
  ...removed > 0 ? [statusRemovedLine(removed)] : [],
  ...left > 0 ? [statusByHandLine(left)] : []
];
var gitignoreByHandLine = (root) => `could not update .gitignore - add ${folderOf2(root)} by hand`;
var failureLine = (reason) => `[could not update: ${reason}]`;
var closeReport = (lines) => lines.length === 0 ? [NOTHING_LINE] : [...lines, DONE_LINE];

// hooks/update/effects.ts
var isJsonFile = (entry) => entry.kind === "file" && entry.name.endsWith(JSON_SUFFIX);
async function listKind($, root, kind) {
  const dir = `${root}/${kind}`;
  const entries = await $.fs.list(dir).catch(() => []);
  return entries.filter(isJsonFile).map((entry) => {
    const path = `${dir}/${entry.name}`;
    return { name: entry.name.slice(0, -JSON_SUFFIX.length), kind, root, path, mtimeMs: originalMtime(path, entry.mtimeMs, entry.size), diskMtimeMs: entry.mtimeMs, size: entry.size };
  });
}
async function realFolder($, path) {
  const stat = await $.fs.stat(path, { resolve: true }).catch(() => null);
  return stat === null ? { isThere: false, real: void 0 } : { isThere: true, real: stat.realPath };
}
async function queueOf($, kind, chosenRoot, others) {
  const chosenFolder = `${chosenRoot}/${kind}`;
  const chosenReal = await realFolder($, chosenFolder);
  const chosen = new Set((await listKind($, chosenRoot, kind)).map((file) => file.name));
  const byFolder = [];
  const skipped = [];
  const lines = [];
  for (const root of others) {
    const folder = `${root}/${kind}`;
    const source = chosenReal.isThere ? await realFolder($, folder) : null;
    const relation = source === null || !source.isThere ? "distinct" : folderRelation(source.real, chosenReal.real);
    if (relation === "distinct") {
      byFolder.push(await listKind($, root, kind));
      continue;
    }
    skipped.push(...await listKind($, root, kind));
    lines.push(relation === "same" ? sameFolderLine(folder, chosenFolder) : unknownFolderLine(folder, chosenFolder));
  }
  return { queue: moveQueue(chosen, byFolder), skipped, lines };
}
async function destinationBlock($, destination) {
  const exists = await $.fs.exists(destination).then((found) => found, () => null);
  if (exists === null) return "unchecked";
  return exists ? "exists" : null;
}
async function copyFile($, copy, text) {
  const blocked = await destinationBlock($, copy.destination);
  if (blocked !== null) return blocked;
  try {
    await $.fs.write(copy.destination, text);
    if (await $.fs.read(copy.destination) !== text) return "differs";
  } catch {
    return "differs";
  }
  const stat = await $.fs.stat(copy.destination).catch(() => null);
  if (stat === null) return "unstatted";
  noteMovedFiles([{ path: copy.destination, mtimeMs: copy.file.mtimeMs, copyMtimeMs: stat.mtimeMs, copySize: stat.size }]);
  return "copied";
}
async function unchangedSince($, checked) {
  const kept = [];
  for (const file of checked) {
    const stat = await $.fs.stat(file.path).catch(() => null);
    if (stat !== null && stat.size === file.size && stat.mtimeMs === file.diskMtimeMs) kept.push(file);
  }
  return kept;
}
async function removeSources($, chosenRoot, sources, probes, extras) {
  if (sources.length === 0 && probes.length === 0 && extras.length === 0) return [];
  const paths = [...sources.map((file) => file.path), ...probes, ...extras];
  const ran = await $.process.run([...RM_ARGV, ...paths], { timeoutMs: RM_TIMEOUT_MS }).catch(() => null);
  if (ran !== null && ran.exitCode === 0) return sources.length === 0 ? [] : [movedLine(sources.length, chosenRoot)];
  const staying = /* @__PURE__ */ new Set();
  for (const path of paths) if (await $.fs.exists(path).then((found) => found, () => true)) staying.add(path);
  const kept = sources.filter((file) => staying.has(file.path));
  const keptProbes = probes.filter((path) => staying.has(path));
  return [
    ...kept.length < sources.length ? [movedLine(sources.length - kept.length, chosenRoot)] : [],
    ...kept.length > 0 ? [copiedLine(kept.length, chosenRoot, [...new Set(kept.map((file) => folderPathOf(file.path)))])] : [],
    ...keptProbes.length > 0 ? [probeLeftLine(keptProbes)] : []
  ];
}
async function freeProbeName($, folder, makeName) {
  for (let tries = 0; tries < PROBE_NAME_TRIES; tries++) {
    const name = makeName();
    if (!await $.fs.exists(`${folder}/${name}`).then((found) => found, () => true)) return name;
  }
  return null;
}
async function canRemove($) {
  return (await $.process.run([...RM_ARGV], { timeoutMs: RM_TIMEOUT_MS }).catch(() => null))?.exitCode === 0;
}
async function probeFolders($, chosenRoot, makeName, equal, isBroken, canRm) {
  const out = { proven: [], kept: [], lines: [], probes: [], isBroken };
  if (equal.length === 0) return out;
  const kind = equal[0]?.kind ?? "";
  const name = isBroken || !await canRm() ? null : await freeProbeName($, `${chosenRoot}/${kind}`, makeName);
  const probe = `${chosenRoot}/${kind}/${name ?? ""}`;
  if (name === null || !await $.fs.write(probe, PROBE_TEXT).then(() => true, () => false)) {
    out.isBroken = true;
    out.kept.push(...equal);
    return out;
  }
  out.probes.push(probe);
  for (const folder of new Set(equal.map((file) => folderPathOf(file.path)))) {
    const inFolder = equal.filter((file) => folderPathOf(file.path) === folder);
    const isHere = await $.fs.exists(`${folder}/${name}`).then((found) => found, () => null);
    if (isHere === false) out.proven.push(...inFolder);
    else out.kept.push(...isHere === null ? inFolder : []);
    if (isHere === true) out.lines.push(sameFolderLine(folder, `${chosenRoot}/${kind}`));
  }
  return out;
}
async function isSeparate($, source, destination) {
  const sourceStat = await $.fs.stat(source.path, { resolve: true }).catch(() => null);
  const destinationStat = await $.fs.stat(destination, { resolve: true }).catch(() => null);
  if (sourceStat === null || destinationStat === null) return false;
  return isSeparateCopy(sourceStat.realPath, destinationStat.realPath, destinationStat.size, source.size);
}
async function ignoredRoots($, folder) {
  const seen = /* @__PURE__ */ new Set();
  const isSeen = async (path) => {
    const { real } = await realFolder($, path);
    if (real === void 0) return false;
    const isKnown = seen.has(real);
    seen.add(real);
    return isKnown;
  };
  for (const kind of [PLANS_SUBFOLDER, SCORES_SUBFOLDER]) await isSeen(`${PLANS_ROOTS[FILE_PLANS_FOLDER]}/${kind}`);
  const lines = [];
  for (const old of PLANS_FOLDERS.filter((value) => value !== FILE_PLANS_FOLDER)) {
    const root = PLANS_ROOTS[old];
    let count2 = 0;
    for (const kind of [PLANS_SUBFOLDER, SCORES_SUBFOLDER]) if (!await isSeen(`${root}/${kind}`)) count2 += (await listKind($, root, kind)).length;
    if (count2 > 0) lines.push(ignoredLine(count2, root, folder));
  }
  return lines;
}
async function moveFiles($, folder, extras, canRm) {
  const chosenRoot = PLANS_ROOTS[folder];
  if (folder !== FILE_PLANS_FOLDER) return [...await ignoredRoots($, folder), ...await removeSources($, chosenRoot, [], [], extras)];
  const others = plansRoots(folder).slice(1);
  const now = await $.clock.now();
  const { queue: plans, skipped: skippedPlans, lines: planFolderLines } = await queueOf($, PLANS_SUBFOLDER, chosenRoot, others);
  const { queue: scores, lines: scoresFolderLines } = await queueOf($, SCORES_SUBFOLDER, chosenRoot, others);
  const copies = [];
  const equal = [];
  const live = /* @__PURE__ */ new Map();
  const unreadScores = /* @__PURE__ */ new Set();
  const held = /* @__PURE__ */ new Set();
  const clashes = /* @__PURE__ */ new Set();
  const notMoved = [...planFolderLines, ...scoresFolderLines];
  const texts = /* @__PURE__ */ new Map();
  const probes = [];
  const makeProbeName = () => probeName(now, Math.random().toString(36).slice(2));
  let isProbeBroken = false;
  let hasMore = false;
  const isFull = () => copies.length + equal.length >= MOVE_CAP;
  const textOf = async (file) => {
    if (!texts.has(file.path)) texts.set(file.path, await $.fs.read(file.path).catch(() => null));
    return texts.get(file.path) ?? null;
  };
  const liveOf = async (file) => {
    const text = await textOf(file);
    return text === null ? "unread" : liveReason(parsePlan(text), file.mtimeMs, now);
  };
  const ownPlanLiveOf = async (file) => {
    const own = [...plans.listed, ...skippedPlans].find((plan) => plan.root === file.root && plan.name === file.name);
    return own === void 0 ? null : liveOf(own);
  };
  const refusalOf2 = async (file) => {
    const stat = await $.fs.stat(file.path).catch(() => null);
    return stat !== null && stat.size === file.size && stat.mtimeMs === file.diskMtimeMs ? notUtf8Line(file.name) : changedLine(file.name);
  };
  const attempt = async (kind, file, text) => {
    if (!isUtf8Text(text, file.size)) {
      notMoved.push(await refusalOf2(file));
      return false;
    }
    const copy = { file, destination: copyPath(chosenRoot, kind, file.name) };
    const result = isFull() ? await destinationBlock($, copy.destination) ?? "waiting" : await copyFile($, copy, text);
    if (result === "copied") copies.push(copy);
    else if (result === "waiting") hasMore = true;
    else if (result === "exists") clashes.add(file.name);
    else notMoved.push(copyFailureLine(result, file.name, chosenRoot, kind));
    return result === "copied";
  };
  const settleClashes = async (kind, clashed, isStaying) => {
    const candidates = [];
    for (const file of clashed) {
      const text = await textOf(file);
      if (text === null) {
        if (kind === SCORES_SUBFOLDER) unreadScores.add(file.name);
        else if (!live.has(file.name)) live.set(file.name, "unread");
        continue;
      }
      const destination = copyPath(chosenRoot, kind, file.name);
      const isEqual = isUtf8Text(text, file.size) && !await isStaying(file) && await $.fs.read(destination).catch(() => null) === text && await isSeparate($, file, destination);
      if (isEqual) candidates.push(file);
      else clashes.add(file.name);
    }
    return candidates;
  };
  const proveEqual = async (candidates) => {
    const proved = await probeFolders($, chosenRoot, makeProbeName, candidates, isProbeBroken, canRm);
    for (const file of proved.proven) {
      if (isFull()) hasMore = true;
      else equal.push(file);
    }
    for (const file of proved.kept) clashes.add(file.name);
    notMoved.push(...proved.lines);
    probes.push(...proved.probes);
    isProbeBroken = proved.isBroken;
  };
  for (const file of plans.queue) {
    const text = await textOf(file);
    const reason = await liveOf(file);
    if (reason !== null) live.set(file.name, reason);
    else if (text !== null && !await attempt(PLANS_SUBFOLDER, file, text)) held.add(file.name);
  }
  await proveEqual(await settleClashes(PLANS_SUBFOLDER, plans.clashed, async (file) => await liveOf(file) !== null));
  for (const file of plans.clashed) if (!equal.includes(file)) held.add(file.name);
  for (const file of scores.queue) {
    const reason = await ownPlanLiveOf(file);
    if (reason !== null) live.set(file.name, reason);
    if (live.has(file.name) || held.has(file.name)) continue;
    const text = await textOf(file);
    if (text !== null) await attempt(SCORES_SUBFOLDER, file, text);
  }
  await proveEqual(await settleClashes(SCORES_SUBFOLDER, scores.clashed, async (file) => held.has(file.name) || await ownPlanLiveOf(file) !== null));
  const removed = await removeSources($, chosenRoot, await unchangedSince($, [...copies.map((copy) => copy.file), ...equal]), probes, extras);
  const shown = [...clashes].filter((name) => !live.has(name));
  const unreadNames = [...unreadScores].filter((name) => live.get(name) !== "unread");
  const left = [...[...live].map(([name, reason]) => leftLine(reason, name)), ...unreadNames.map((name) => leftLine("unread", name))];
  return [...left, ...shown.map(keptBothLine), ...notMoved, ...removed, ...hasMore ? [MORE_LINE] : []];
}
async function ignoreRoot($, folder) {
  if (folder !== FILE_PLANS_FOLDER || !await $.fs.exists(GITIGNORE_FILE)) return [];
  const root = PLANS_ROOTS[folder];
  const text = await $.fs.read(GITIGNORE_FILE).catch(() => null);
  if (text === null) return [gitignoreByHandLine(root)];
  if (coversRoot(text, root)) return [];
  const isWritten = await $.fs.write(GITIGNORE_FILE, gitignoreAppend(text, root)).then(() => true, () => false);
  return [isWritten ? gitignoreLine(root) : gitignoreByHandLine(root)];
}
async function keepEarlierChoices($) {
  const resolved = resolvedSettings();
  if (resolved === null) return [];
  const lines = [];
  const written = [];
  for (const field of FIELDS) {
    if (resolved.from[field] !== "legacy" || resolved.values[field] === DEFAULTS[field]) continue;
    const answer = await writeUserFieldResult($, field, resolved.values[field]);
    if (answer.ok) written.push(field);
    else lines.push(answer.text);
  }
  return [...written.length === 0 ? [] : [earlierChoicesLine(written, sourceFileName("user", isConfigDirSet()))], ...lines];
}
async function settingsPathOf($, source) {
  return source === "user" ? userSettingsPath($) : sourceFileName(source);
}
async function switchOff($, source, key2) {
  const path = await settingsPathOf($, source);
  if (path === null) return null;
  const text = await $.fs.read(path).catch(() => null);
  const next = switchOffPlugin(text, key2);
  if ("why" in next) return null;
  return await $.fs.write(path, next.text).then(() => true, () => false) ? path : null;
}
async function oldInstalls($) {
  const found = /* @__PURE__ */ new Map();
  for (const source of [...WRITABLE_SOURCES, ...LOCKED_SOURCES]) {
    const enabled = await $.settings.read({ key: ENABLED_PLUGINS_KEY, source }).catch(() => void 0);
    for (const key2 of oldInstallKeys(enabled)) found.set(key2, [...found.get(key2) ?? [], source]);
  }
  const lines = [];
  for (const [key2, sources] of found) {
    let isOn = sources.some((source) => LOCKED_SOURCES.some((locked) => locked === source));
    for (const source of WRITABLE_SOURCES.filter((writable) => sources.includes(writable))) {
      const written = await switchOff($, source, key2);
      if (written === null) isOn = true;
      else lines.push(turnedOffLine(source === "user" ? written : sourceFileName(source), key2));
    }
    if (isOn) lines.push(oldInstallLine(key2));
  }
  return lines;
}
async function oldStatusFacts($) {
  const own = `${await $.session.id()}${JSON_SUFFIX}`;
  const oldFiles = (await $.fs.list(OLD_STATUS_DIR2).catch(() => [])).filter(isJsonFile).map((file) => ({ name: file.name, mtimeMs: file.mtimeMs }));
  const now = await $.clock.now();
  const hasNewFolder = await $.fs.list(NEW_STATUS_DIR).then(() => true, () => false);
  const isOwnInNew = await $.fs.exists(`${NEW_STATUS_DIR}/${own}`).catch(() => false);
  return { oldFiles, now, own, hasNewFolder, isOwnInNew };
}
async function oldStatusResult($, paths) {
  let left = 0;
  for (const path of paths) if (await $.fs.exists(path).then((found) => found, () => true)) left++;
  return statusResultLines(paths.length - left, left);
}
var reasonOf = (error) => oneLine(error instanceof Error ? error.message : "unknown error", REASON_MAX);
async function runUpdate($, folder) {
  const lines = [];
  let rmRuns = null;
  const canRm = () => rmRuns ??= canRemove($);
  try {
    const status2 = await oldStatusFacts($);
    const plan = statusPlan(status2);
    const statusPaths2 = plan.removable.map((name) => `${OLD_STATUS_DIR2}/${name}`);
    lines.push(...await moveFiles($, folder, statusPaths2.length > 0 && await canRm() ? statusPaths2 : [], canRm));
    lines.push(...await ignoreRoot($, folder));
    lines.push(...await keepEarlierChoices($));
    lines.push(...await oldInstalls($));
    lines.push(...statusLines(status2), ...await oldStatusResult($, statusPaths2), ...statusHeldLines(plan.recent, plan.waiting));
  } catch (error) {
    return [...lines, failureLine(reasonOf(error))];
  }
  return closeReport(lines);
}

// hooks/setup/setup.ts
function parseFolderValue(args) {
  const words = args.trim().toLowerCase().split(/\s+/).filter((word2) => word2 !== "");
  const word = words[0];
  if (word === void 0) return { ok: true, folder: null };
  const folder = PLANS_FOLDERS.find((known) => known === word);
  return folder === void 0 || words.length > 1 ? { ok: false } : { ok: true, folder };
}
var hasNoValue = (args) => args.trim() === "";
function choiceLines(now) {
  return CHOICE_ORDER.map((folder) => `${SLASH.init} ${folder} (${CHOICE_NOTES[folder]})${folder === now ? NOW_MARK : ""}`);
}
function askLabels(now) {
  return CHOICE_ORDER.map((folder) => `${ASK_LABELS[folder]}${folder === now ? NOW_MARK : ""}`);
}
function answeredFolder(answer, now) {
  const picked = askLabels(now).indexOf(answer);
  if (picked >= 0) return CHOICE_ORDER[picked] ?? null;
  const typed = parseFolderValue(answer);
  return typed.ok ? typed.folder : null;
}
function livesLine(folder, file, isHint) {
  return `${LIVES[folder]} (plansFolder "${folder}" in ${file})${isHint ? ` - ${SLASH.configure} changes it` : ""}`;
}
function shadowLine(inForce, file) {
  return `plansFolder is "${inForce}" in ${file}, which wins over the value written`;
}
function configuredLine(folder) {
  return `plansFolder is "${folder}"${folder === FILE_PLANS_FOLDER ? MOVES_NOTE : ""}`;
}
function setupPaneLines(now, report, isTyped) {
  const choices = isTyped ? choiceLines(now).map((line) => [{ text: line }]) : CHOICE_ORDER.map((folder) => [
    { button: { key: `${BUTTON_KEY_PREFIX}${folder}`, label: `${folder}${folder === now ? NOW_MARK : ""}` } },
    { text: `  ${CHOICE_NOTES[folder]}`, tone: "dim" }
  ]);
  const help = isTyped ? PANE_HELP_TYPED : PANE_HELP;
  const out = [[{ text: PANE_HEADING, bold: true }], ...choices, [{ text: help, tone: "dim" }]];
  if (report.length > 0) out.push([{ text: "" }], ...report.map((line) => [{ text: line }]));
  return out;
}
var unplacedLine = (reason) => `The pane is open but not drawn: ${reason}.`;

// hooks/setup/effects.ts
var setupMemory = { report: [], chosen: null };
async function chooseFolder($, written, pending) {
  const result = await writeProjectField($, "plansFolder", written);
  if (!result.ok) return { ok: false, why: result.why };
  if (result.shadow === null) {
    queuePlanReload($, pending);
    return { ok: true, folder: written, first: livesLine(written, sourceFileName("project"), false), isShadowed: false };
  }
  const folder = plansFolderInForce().folder;
  return { ok: true, folder, first: shadowLine(folder, sourceFileName(result.shadow)), isShadowed: true };
}
async function pressChoice($, written, pending) {
  const chosen = await chooseFolder($, written, pending);
  if (!chosen.ok) setupMemory.report = [chosen.why];
  else {
    setupMemory.chosen = chosen.folder;
    setupMemory.report = [chosen.first, ...await runUpdate($, chosen.folder)];
    queuePlanReload($, pending);
  }
  $.ui.invalidate("ui.render");
}
function currentFolder() {
  const inForce = plansFolderInForce();
  return setupMemory.chosen ?? (inForce.from === "default" ? null : inForce.folder);
}
async function offerChoices($) {
  setupMemory.report = [];
  setupMemory.chosen = null;
  const text = choiceLines(currentFolder()).join("\n");
  const opened = await $.ui.open({ id: SETUP_PANE_ID, title: SETUP_PANE_TITLE, closeOnEscape: true }).catch(() => void 0);
  return opened === void 0 || opened.isPlaced ? text : `${text}
${unplacedLine(opened.reason)}`;
}
async function closeSetupPane($) {
  const panes = await $.ui.panes().catch(() => []);
  if (panes.some((pane) => pane.id === SETUP_PANE_ID)) await $.ui.close({ id: SETUP_PANE_ID }).catch(() => void 0);
}
async function writeFolder($, verb, folder, pending) {
  const chosen = await chooseFolder($, folder, pending);
  if (!chosen.ok) return chosen.why;
  await closeSetupPane($);
  if (verb === "init") {
    const lines = [chosen.first, ...await runUpdate($, chosen.folder)];
    queuePlanReload($, pending);
    return lines.join("\n");
  }
  return chosen.isShadowed ? chosen.first : configuredLine(chosen.folder);
}
async function keepFolder($, verb) {
  const inForce = plansFolderInForce();
  if (inForce.from === "default") return null;
  await closeSetupPane($);
  const line = livesLine(inForce.folder, sourceFileName(inForce.from, isConfigDirSet()), verb === "init");
  return verb === "init" ? [line, ...await runUpdate($, inForce.folder)].join("\n") : line;
}
async function askedFolder($, now) {
  try {
    return await $.ui.ask(ASK_QUESTION, { header: ASK_HEADER, options: askLabels(now) });
  } catch {
    return null;
  }
}
async function askFolder($, verb, pending) {
  setupMemory.chosen = null;
  const now = currentFolder();
  const answer = await askedFolder($, now);
  if (answer === null) return (verb === "init" ? await keepFolder($, verb) : null) ?? offerChoices($);
  const folder = answeredFolder(answer, now);
  if (folder === null) return SETUP_USAGE;
  return (folder === now ? await keepFolder($, verb) : null) ?? writeFolder($, verb, folder, pending);
}
async function runFolderCommand($, verb, args, pending) {
  const value = parseFolderValue(args);
  if (!value.ok) return { text: SETUP_USAGE };
  await loadAndApply($);
  return { text: value.folder === null ? await askFolder($, verb, pending) : await writeFolder($, verb, value.folder, pending) };
}
function runInitCommand($, e, pending) {
  return runFolderCommand($, "init", e.args, pending);
}
function runConfigureCommand($, e, pending) {
  return runFolderCommand($, "configure", e.args, pending);
}
async function runUpdateCommand($, e) {
  if (!hasNoValue(e.args)) return { text: SETUP_USAGE };
  await loadSettings($);
  return { text: (await runUpdate($, plansFolderInForce().folder)).join("\n") };
}
async function drawSetupPane($, e, pending) {
  const press = {};
  for (const folder of CHOICE_ORDER) press[`${BUTTON_KEY_PREFIX}${folder}`] = () => pressChoice($, folder, pending);
  const isMain = e.surface === "terminal" && e.viewport?.isFullscreen === false;
  return drawLines($.ui.resolve(e), e, setupPaneLines(currentFolder(), setupMemory.report, isMain), { noColor: await isNoColor($), press: settlePresses($, press), columns: e.props.bodyColumns });
}

// hooks/status/effects.ts
function readStatusFile2($, keep = false) {
  return readStatusFile($, keep, (read19) => followStatusFile($, read19.text, read19.id, read19.inWindow));
}
function readStatusAfterStartOver2($, pending) {
  const follow = (read19) => followStatusFile($, read19.text, read19.id, read19.inWindow);
  return readStatusAfterStartOver($, follow, async (read19) => {
    await follow(read19);
    if (read19.exists) queuePlanReload($, pending);
  });
}
function readStatusAfterPrompt2($, running) {
  return readStatusAfterPrompt($, running, (read19) => followStatusFile($, read19.text, read19.id, read19.inWindow));
}

// hooks/lifecycle/constants.ts
var TICK_MS = 1e3;
var FILE_POLL_MS = 3e4;
var KEEP_WINDOW_MS = 1e4;

// hooks/lifecycle/effects.ts
var conversationMemory = { id: null, starting: null };
var tickMemory = { minute: -1, startedAt: 0 };
async function readStartFacts($) {
  await readModelAndVersion($);
  await guessEffort($);
  await followModel($);
  await readPlace($).catch(() => void 0);
  await seedRateWindows($).catch(() => void 0);
  await resetBandFooter($);
  readBreakdownSoon($);
}
async function runTick($) {
  const rows = await readAgents($);
  const anyLive = rows.some((row2) => isLive(row2.status));
  const now = await $.clock.now();
  if (anyLive) await refreshLiveAgents($, rows, now);
  await dropPassedWindows($, now);
  const switchedTo = await followModel($);
  if (switchedTo !== null) await forfeitCacheFor($, switchedTo);
  await rereadEffortIfDue($, now);
  const isWarm = needsTick(await readCache($), billingOf((await readUsage($)).rateWindows), now);
  const minute = Math.floor(now / 6e4);
  const isNewMinute = minute !== tickMemory.minute && (await readBandSetting($)).mode === "full";
  tickMemory.minute = minute;
  if (isTodayStale(now)) {
    try {
      await refreshUsage($, await readTodayUsd($, now));
    } catch {
    }
  }
  const isBusy = anyLive || (await readLive($)).turnId !== null;
  if (isBusy && isMidTurnReadDue(now)) {
    try {
      await refreshUsageMidTurn($);
      await syncStatusLine($);
    } catch {
    }
  }
  if (isBusy || isWarm || isNewMinute) await bumpTick($);
  await syncStatusLine($);
  await readTranscriptIfDue($, now);
  await pollMcpIfDue($, now, tickMemory.startedAt);
}
async function resetState($, isAtPrompt) {
  forgetTurnSpend();
  await resetStats($);
  await resetFailures($);
  await resetTurns($);
  await resetLive($);
  await resetUsage($);
  await resetTotals($);
  await resetSession($);
  await resetView($);
  await resetPace($);
  await resetAgents($);
  await resetCache($);
  await resetTick($);
  await resetPlans($);
  await resetCredit($);
  await resetTasks($);
  await resetRec($);
  await resetQuiet($);
  await resetHandoff($);
  await resetStack($);
  await resetBlockers($);
  await resetParts($);
  await resetLoops($);
  await resetPrompt($, isAtPrompt);
  forgetBreakdown();
  await resetTranscript($);
}
function startOver($, source, calls, pending) {
  const run = (conversationMemory.starting ?? Promise.resolve()).catch(() => void 0).then(async () => {
    conversationMemory.id = await $.session.id();
    const isClear = source === "clear" || source === null && await $.session.turns() <= 1;
    openKeepWindow(await $.clock.now() + KEEP_WINDOW_MS);
    pending.cacheToast?.cancel();
    pending.cacheToast = null;
    calls.clear();
    forgetRecNote();
    forgetHandoffSteps();
    await resetState($, source === "prompt");
    await keepMcp($);
    await loadAndApply($);
    await refreshAccount($, true);
    await refreshKit($);
    if (!isClear) await markResumed($);
    await readStatusAfterStartOver2($, pending);
    if (isClear) await fillResumePrompt($);
    const now = await $.clock.now();
    await restartPlanWatch($, now);
    await seedSessionTimes($);
    schedulePlanReload($, pending);
    await setCostBaseline($, await refreshUsage($, await readTodayUsd($, now)));
    await readStartFacts($);
  });
  const starting = run.finally(() => {
    if (conversationMemory.starting === starting) conversationMemory.starting = null;
  });
  conversationMemory.starting = starting;
  return starting;
}
async function followConversation($, by, calls, pending) {
  if (conversationMemory.starting !== null) return conversationMemory.starting;
  if (conversationMemory.id === null) return;
  const id = await $.session.id();
  if (conversationMemory.starting !== null) return conversationMemory.starting;
  if (id !== conversationMemory.id) await startOver($, by, calls, pending);
}
async function followSessionStart($, e, next, calls, pending) {
  notePermissionMode(e.permission_mode);
  if (e.source === "clear" || e.source === "resume" || e.source === "fork") {
    await startOver($, e.source, calls, pending);
    const cost = e.estimated_cache_write_usd;
    const tokens = e.context_tokens ?? 0;
    if (e.source !== "clear" && cost !== void 0 && tokens > 0) {
      const model = e.model ?? null;
      await takeResumeRate($, cost, tokens, model);
    }
  }
  await readCacheConfig($);
  if (e.source !== "startup") return next(e);
  const result = await next(e);
  await readStatusFile2($).catch(() => void 0);
  return result;
}
async function startSession($, e, next, calls, pending, isLeftOut) {
  const started = await next(e);
  await $.command.register({ name: "inspect", description: "Session metrics, agents, tool failures, cache, the timeline, the plan and the last prompt in a pane", argumentHint: "[now|usage|agents|tools|cache|timeline|plan [name]|prompt|close|show [n]|copy [n]|report [n]|fill|band off|calm|full]" });
  await $.command.register({ name: "rec", description: 'Recording mode: set "rec" in ~/.claude/settings.json, show the level, test it, or edit your private words', argumentHint: "[on|strict|off|test|words [close]]" });
  await $.command.register({ name: "auto-handoff", description: "Save a handoff now, set the handoff mode or first ask in ~/.claude/settings.json, or show them", argumentHint: "[ask|auto|off|at <percent>|now|compact|later]" });
  watchSkipNotices($, isLeftOut);
  await readRecHome($);
  await loadAndApply($, true);
  await refreshAccount($, true);
  tickMemory.startedAt = await $.clock.now();
  await seedMcp($, tickMemory.startedAt, isLeftOut).catch(() => void 0);
  await refreshKit($);
  await rememberStartRoot($);
  await readStatusFile2($);
  forgetMidTurnRead();
  conversationMemory.id = await $.session.id();
  $.clock.every(TICK_MS, () => {
    followConversation($, null, calls, pending).then(() => runTick($)).catch(() => void 0);
  });
  const now = await $.clock.now();
  try {
    await pruneCost($, now);
    await pruneStoredTimes($, now);
    await seedSessionTimes($);
    forgetStoredWindows();
    const isFresh = (await readUsage($)).readingAt === 0;
    const reading = await refreshUsage($, await readTodayUsd($, now));
    await setCostBaseline($, reading);
    await readStartFacts($);
    if (isFresh && await $.session.turns().catch(() => 0) > 0) await markResumed($);
    await readCacheConfig($);
    await armCacheToast($, pending);
  } finally {
    await startPlanWatch($, now);
    $.clock.every(FILE_POLL_MS, () => {
      loadAndApply($).catch(() => void 0).then(() => readStatusFile2($)).catch(() => void 0).then(() => queuePlanReload($, pending));
      pollPlace($).catch(() => void 0);
    });
    schedulePlanReload($, pending);
  }
  return started;
}

// hooks/turn/effects.ts
async function trackTurnStart($, e, next) {
  const now = await $.clock.now();
  await openLoopSlice($, e.agentId ?? "main", now);
  if (e.agentId !== void 0) {
    await updateAgentRow($, e.agentId, (agentRow) => ({ ...agentRow, status: "running", endedAt: null }));
    const row2 = (await readAgents($)).find((agentRow) => agentRow.id === e.agentId);
    if (row2 !== void 0) await addStepMark($, stepMarkOf(row2));
  }
  if (e.agentId === void 0) {
    const promptAt = await takeWaitingPrompt($, e.text);
    await startTurnRecord($, e.text.length, now);
    await startMainTurn($, e.turnId, now, promptAt);
  }
  return next(e);
}
async function* trackTurnStep($, e, next, pending) {
  if (e.agentId !== void 0) {
    const step2 = yield* next(e);
    try {
      await trackAgentStep($, e, step2);
    } catch {
    }
    return step2;
  }
  let startedAt = null;
  try {
    startedAt = await $.clock.now();
  } catch {
  }
  try {
    await setStepModel($, e.model, e.effort === void 0 ? null : String(e.effort));
  } catch {
  }
  const step = yield* next(e);
  try {
    const output = step.usage?.output_tokens;
    if (output !== void 0 && startedAt !== null) {
      const ms = await $.clock.now() - startedAt;
      await addStepTotals($, output, ms);
    }
    const stepUsage = step.usage;
    const at = startedAt;
    if (stepUsage !== null && at !== null && stepUsage.input_tokens + stepUsage.cache_read_input_tokens + stepUsage.cache_creation_input_tokens > 0) {
      await addCacheRequest($, stepUsage, at);
      await armCacheToast($, pending);
    }
  } catch {
  }
  try {
    await refreshUsageMidTurn($);
    await syncStatusLine($);
  } catch {
  }
  return step;
}
async function trackTurnEnd($, e, next, pending) {
  let done;
  try {
    done = await next(e);
  } finally {
    if (e.agentId === void 0) endTurnRecord();
  }
  await closeLoopSlices($, pending, [e.agentId ?? "main"], await $.clock.now(), false);
  if (e.agentId !== void 0 && !(await readAgents($)).some((agentRow) => agentRow.id === e.agentId)) {
    const id = e.agentId;
    if ((await readLoops($)).some((loop) => loop.id === id)) await finishLoop($, id);
    return done;
  }
  if (e.agentId !== void 0) {
    const now = await $.clock.now();
    const reason = e.reason;
    const answer = e.answer;
    await updateAgentRow($, e.agentId, (row2) => ({
      ...row2,
      status: statusAt(reason, row2.isTeammate),
      endedAt: now,
      report: answer === "" ? row2.report : answer.slice(0, AGENT_REPORT_MAX)
    }));
  }
  const turnUsage = e.usage;
  if (turnUsage !== void 0) await addTurnTotals($, turnUsage);
  if (e.agentId === void 0) {
    const tokensIn = turnUsage === void 0 ? 0 : turnUsage.input_tokens + turnUsage.cache_read_input_tokens + turnUsage.cache_creation_input_tokens;
    await endMainTurn($, e.turnId, e.durationMs, e.reason, { tokensIn, tokensOut: turnUsage?.output_tokens ?? 0 });
    await readCacheConfig($);
    await armCacheToast($, pending);
    schedulePlanReload($, pending);
    $.clock.after(0, () => {
      refreshAccount($, false).catch(() => void 0);
      refreshKit($).catch(() => void 0);
    });
  }
  return done;
}
async function trackMeasure($, e, next) {
  const measured = await next(e);
  await recordMeasure($, e, await $.clock.now());
  await stepHandoff($, e.context.tokens, e.context.window);
  await syncStatusLine($);
  return measured;
}
async function trackPrompt($, e, next, calls, pending) {
  await followConversation($, "prompt", calls, pending).catch(() => void 0);
  if (e.origin.kind !== "composer" && e.origin.kind !== "bridge") return next(e);
  const at = await $.clock.now();
  const key2 = fingerprint(e.text);
  await addWaitingPrompt($, at, key2);
  const taken = takeRecNote();
  let entered;
  try {
    entered = await next(taken === null ? e : { ...e, context: [...e.context ?? [], taken.text] });
  } catch (error) {
    if (taken !== null) giveBackRecNote(taken);
    throw error;
  }
  if (entered.drop !== void 0 && taken !== null) giveBackRecNote(taken);
  const settled = entered.drop === void 0 ? fingerprint(entered.text) : null;
  if (settled !== key2) await settleWaitingPrompt($, at, key2, settled);
  return entered;
}
async function trackSpawn($, e, next) {
  const spawned = await next(e);
  if (spawned.deny !== void 0) return spawned;
  const row2 = await recordSpawn($, e, spawned);
  if (row2 !== null) {
    await addStepMark($, stepMarkOf(row2));
    await claimLoop($, row2.id);
  }
  return spawned;
}

// hooks/register.ts
export const register = (on, options) => {
  const isLeftOut = options.leave_out_skipped_hooks === true;
  const calls = /* @__PURE__ */ new Map();
  const pending = {
    cacheToast: null,
    isCompacting: false,
    compactionsCounted: 0,
    planReload: null,
    planRead: Promise.resolve(),
    timeWrites: Promise.resolve()
  };
  on("agent.spawn", ($, e, next) => trackSpawn($, e, next)).catch(($, e, next) => next(e));
  on("tool.call", ($, e, next) => trackToolCall2($, e, next, calls, pending)).catch(($, e, next) => next(e));
  on("tool.check", ($, e, next) => noteToolCheck($, e, next, calls)).catch(($, e, next) => next(e));
  if (!isLeftOut) {
    on("classic.UserPromptSubmit", ($, e, next) => notePromptMode($, e, next)).catch(($, e, next) => next(e));
    on("classic.PostToolUseFailure", ($, e, next) => noteToolFailure($, e, next, calls)).catch(($, e, next) => next(e));
    on("classic.PostToolUse", ($, e, next) => noteToolDuration($, e, next, calls)).catch(($, e, next) => next(e));
    on("classic.PermissionRequest", ($, e, next) => notePermissionRequest($, e, next, calls)).catch(($, e, next) => next(e));
    on("classic.PermissionDenied", ($, e, next) => notePermissionDenied2($, e, next, calls)).catch(($, e, next) => next(e));
    on("skill.prompt", ($, e, next) => trackSkillPrompt($, e, next, calls)).catch(($, e, next) => next(e));
    on("classic.SessionStart", ($, e, next) => followSessionStart($, e, next, calls, pending)).catch(($, e, next) => next(e));
    on("classic.InstructionsLoaded", ($, e, next) => trackRuleLoad($, e, next)).catch(($, e, next) => next(e));
    on("classic.ConfigChange", ($, e, next) => reloadSettingsSoon($, e, next)).catch(($, e, next) => next(e));
    on("prompt.attachment", ($, e, next) => recordAttachment($, e, next)).catch(($, e, next) => next(e));
  }
  on("session.start", ($, e, next) => startSession($, e, next, calls, pending, isLeftOut)).catch(($, e, next) => next(e));
  on("prompt.submit", ($, e, next) => readStatusAfterPrompt2($, trackPrompt($, e, next, calls, pending))).catch(($, e, next) => next(e));
  on("turn.start", ($, e, next) => trackTurnStart($, e, next)).catch(($, e, next) => next(e));
  on("turn.step", async function* ($, e, next) {
    return yield* trackTurnStep($, e, next, pending);
  });
  on("turn.complete", ($, e, next) => trackTurnEnd($, e, next, pending)).catch(($, e, next) => next(e));
  on("session.measure", ($, e, next) => trackMeasure($, e, next)).catch(($, e, next) => next(e));
  if (!isLeftOut) {
    on("session.compact", ($, e, next) => trackCompaction($, e, next, pending)).catch(($, e, next) => next(e));
    on("classic.PostModelSwitch", ($, e, next) => trackModelSwitch($, e, next, pending)).catch(($, e, next) => next(e));
    on("classic.PreModelSwitch", ($, e, next) => trackModelSwitchAsk($, e, next, pending)).catch(($, e, next) => next(e));
    on("mcp.connect", ($, e, next) => trackMcpConnect($, e, next)).catch(($, e, next) => next(e));
  }
  on("command.run", { command: "effort" }, ($, e, next) => trackEffortCommand($, e, next)).catch(($, e, next) => next(e));
  on("command.run", { command: "inspect" }, ($, e) => answerInspect($, e)).catch(($, e, next) => ({ text: commandFailed("/inspect", next.error.kind) }));
  on("command.run", { command: "rec" }, ($, e) => answerRec($, e)).catch(($, e, next) => ({ text: commandFailed("/rec", next.error.kind) }));
  on("command.run", { command: "alfred-mods:init" }, ($, e) => runInitCommand($, e, pending)).catch(($, e, next) => ({ text: commandFailed("/alfred-mods:init", next.error.kind) }));
  on("command.run", { command: "alfred-mods:configure" }, ($, e) => runConfigureCommand($, e, pending)).catch(($, e, next) => ({ text: commandFailed("/alfred-mods:configure", next.error.kind) }));
  on("command.run", { command: "alfred-mods:update" }, ($, e) => runUpdateCommand($, e)).catch(($, e, next) => ({ text: commandFailed("/alfred-mods:update", next.error.kind) }));
  on("command.run", { command: "auto-handoff" }, ($, e) => answerHandoff($, e, pending)).catch(($, e, next) => ({ text: commandFailed("/auto-handoff", next.error.kind) }));
  on("ui.render", { component: "AbovePrompt" }, ($, e, next) => drawBandAbove($, e, next, pending, isLeftOut)).catch(($, e, next) => drawBandAboveFailed($, e, next));
  on("ui.render", { component: "PromptHint" }, ($, e, next) => drawBandUnder($, e, next, pending, isLeftOut)).catch(($, e, next) => drawBandUnderFailed($, e, next));
  on("ui.render", { component: "Spinner" }, ($, e, next) => drawSpinner($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : next({ ...e, props: { ...e.props, word: SPINNER_WORD, message: null } }));
  on("ui.render", { component: "UserMessage" }, ($, e, next) => maskUserMessage($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "AssistantMessage" }, ($, e, next) => maskAssistantMessage($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "CommandOutput" }, ($, e, next) => maskCommandOutput($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "ToolUse" }, ($, e, next) => drawToolUse($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "ToolResult" }, ($, e, next) => drawToolResult($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "ToolGroup" }, ($, e, next) => drawToolGroup($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : drawNote($.ui.resolve(e), REC_HIDDEN));
  on("ui.render", { component: "AskUserQuestion" }, ($, e, next) => maskQuestions($, e, next)).catch(($, e, next) => recLevel() === "off" ? next(e) : next({ ...e, props: { ...e.props, questions: neutralDialog(e.props.questions) } }));
  on("ui.render", { component: "Pane", requestId: "inspect" }, ($, e) => drawInspectPane($, e, pending)).catch(($, e, next) => drawNote($.ui.resolve(e), paneFailed(next.error.kind, next.error.message, recLevel() !== "off")));
  on("ui.render", { component: "Pane", requestId: "rec" }, ($, e) => drawRecPaneSynced($, e)).catch(($, e, next) => drawNote($.ui.resolve(e), paneFailed(next.error.kind, next.error.message, recLevel() !== "off")));
  on("ui.render", { component: "Pane", requestId: "alfred-mods-setup" }, ($, e) => drawSetupPane($, e, pending)).catch(($, e, next) => drawNote($.ui.resolve(e), paneFailed(next.error.kind, next.error.message, recLevel() !== "off")));
};
