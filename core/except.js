const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\\-]/g, "\\$&");

const clean = (v) =>
  [...new Set([].concat(v ?? []))].filter(
    (e) => typeof e === "string" && e.trim() !== "",
  );

let EXCEPTIONS = new Set([
  // titles
  "Dr",
  "Mr",
  "Mrs",
  "Ms",
  "Mme",
  "Mlle",
  "M",
  "Mgr",
  "Prof",
  "Sr",
  "Jr",
  "St",
  "Pst",
  "Rev",
  "Engr",
  "Barr",
  "Alh",
  "Chf",
  "Gov",
  "Pres",
  "Capt",
  "Lt",
  "Sgt",
  "Cpl",
  "Maj",
  "Cmdr",
  "Adm",
  "Supt",
  "Insp",
  "Dj",
  "Po",
  // latin / common
  "etc",
  "vs",
  "viz",
  "cf",
  "al",
  "approx",
  "e.g",
  "i.e",
  // references
  "pp",
  "Vol",
  "Ch",
  "Eq",
  "Dept",
  // company / places
  "Inc",
  "Ltd",
  "Corp",
  "Bros",
  "Ave",
  "Blvd",
  "Rd",
  "Hwy",
]);

let DELIMITERS = new Set(["."]);

let EXCEPTIONSARR = [];
let REGEX;
let frozen = false;

// exceptionsList(options, true) -> regex
// exceptionsList(options)       -> exceptions array
const exceptionsList = function (internal) {
  if (!frozen) {
    frozen = true;

    if (this.useExceptions === null) EXCEPTIONS = new Set();
    else if (this.useExceptions !== undefined)
      EXCEPTIONS = new Set(clean(this.useExceptions));
    else if (this.addExcepts !== undefined)
      clean(this.addExcepts).forEach((e) => EXCEPTIONS.add(e));

    if (this.useDelimiters !== undefined)
      DELIMITERS = new Set(clean(this.useDelimiters));
    else if (this.addDelimiters !== undefined)
      clean(this.addDelimiters).forEach((d) => DELIMITERS.add(d));

    // Kingchop supplies the delimiter, so strip any the user attached ("Dr." -> "Dr"),
    const dels = [...DELIMITERS].sort((a, b) => b.length - a.length);
    const strip = (e) => {
      let prev;
      do {
        prev = e;
        for (const d of dels) if (e.endsWith(d)) e = e.slice(0, -d.length);
        e = e.trimEnd();
      } while (e !== prev);
      return e;
    };

    EXCEPTIONSARR = [...new Set([...EXCEPTIONS].map(strip))].filter(Boolean);
    REGEX = buildRegex();
  }

  return internal === true ? REGEX : EXCEPTIONSARR;
};

function buildRegex() {
  if (EXCEPTIONSARR.length === 0 || DELIMITERS.size === 0) return undefined;

  const byLen = (a, b) => b.length - a.length;
  const exc = [...EXCEPTIONSARR].sort(byLen).map(escapeRe).join("|");
  const del = [...DELIMITERS].sort(byLen).map(escapeRe).join("|");

  // case sensitive. and must be standalone: start/whitespace/delimiter before,
  // delimiter after (optional whitespace between).
  return new RegExp(`(?<=^|\\s|${del})(?:${exc})\\s*(?:${del})`, "g");
}

module.exports = exceptionsList;
