"use strict";

const SAFE = {
  "(": ")",
  "[": "]",
  "{": "}",
  "<": ">",
  "“": "”",
  "«": "»",
  "‹": "›",
};
const MULTI = {
  "‘": "’",
  '"': '"',
  "'": "'",
  "`": "`",
  "*": "*",
  "„": "„",
  "′": "′",
  "″": "″",
};
const ALL = { ...SAFE, ...MULTI };

const blank = (m) => " ".repeat(m.length); // same length, so indices stay valid
const APOSTROPHE = /(?<=[\p{L}\p{N}])['’](?=[\p{L}\p{N}])/gu; // don't, o’clock
const OPERATORS = /(?<![^\s])[<>*]=?(?![^\s])|=>|->|<-|<=|>=/g; // a < b, 2 * 3, =>, ->

function makeScan(pairs) {
  const closers = new Set(Object.values(pairs));
  return (str) => {
    const masked = str.replace(APOSTROPHE, blank).replace(OPERATORS, blank);
    const stack = [];
    const result = [];
    let start = -1;
    for (let i = 0; i < masked.length; i++) {
      const c = masked[i];
      if (c === stack[stack.length - 1]) {
        // closes current group (incl. symmetric quotes)
        stack.pop();
        if (!stack.length) result.push(str.slice(start, i + 1));
      } else if (pairs[c]) {
        // opens a group
        if (!stack.length) start = i;
        stack.push(pairs[c]);
      } else if (closers.has(c)) {
        return null; // stray or wrong-type closer
      }
    }
    return stack.length ? null : result; // unclosed -> null
  };
}

const scanSafe = makeScan(SAFE);
const scanAll = makeScan(ALL);

const hAreEnclosersBalanced = (str) => scanAll(str) !== null;

function hAdvancedEnclosersExtract(str) {
  const r = scanSafe(str);
  return r && r.length ? r : null;
}

function fixshortFormQuotes(textOrig, modText, arr) {
  const holder = [];
  arr.map((value) => {
    const modI = modText.indexOf(value);
    const modI_Last = modI + value.length;
    holder.push(textOrig.slice(modI, modI_Last));
  });
  return holder;
  /*The modified text and the original text have the same length,
    just that the short form single quotes are replaced with space.
    We put the original text into an array, but based on indexes
    provided by the array values to get accurate positions of
    the values in the original string.*/
}

function hRefine(text) {
  if (Array.isArray(text))
    return text.map((e) => (e = e.trim())).filter((e) => e !== "");
  else if (typeof text === "string") return text.trim();
}

function hParaCore(text) {
  const regPara = /\n/gm;
  if (regPara.test(text)) {
    text = text.split(regPara);
    text = hRefine(text);
  }
  return text;
}

function hPassPCore(text) {
  text = hParaCore(text);
  if (Array.isArray(text)) return { value: text, status: true };
  else return { value: text, status: false };
}

function hAttachEnclosers(text) {
  let i = 0;
  const openErs = "[\\(\\[\\{“‘«‹<]"; //the opening character of the enclosers, you can add more
  const closeErs = "[\\)\\]\\}”’»›>]"; //the closing ones
  if (Array.isArray(text)) {
    while (i < text.length) {
      const currValue = text[i];
      const next = hNextValueFn(text, i);
      const nextValue = next.value;
      const nextIndex = next.index;
      let openEnFind = currValue.match(openErs);
      if (openEnFind) {
        openEnFind = openEnFind.pop(); //pick the last
        if (currValue.lastIndexOf(openEnFind)) {
          text[i] = currValue + nextValue;
          if (nextIndex) text.splice(nextIndex, 1);
          //e back to same position in next loop
        }
      } else i++;
    }
    //Spaces are missing after joining together next array-value. fix it
  }
}

function hNextValueFn(t, i) {
  return t[i + 1]
    ? { value: t[i + 1], index: i + 1 }
    : { value: "", index: void 0 };
}

function hEscaper(text, lookOut, mode, prevIndexes) {
  if (mode === "begin") {
    let escaperValue;
    if (Array.isArray(text)) {
      //input may be array
      const jText = text.join(" ");
      if (jText.indexOf(lookOut) === -1) return { text: text, status: false };
      escaperValue = checkErs(jText);
      const valueEscaped = lookOut[0] + escaperValue + lookOut.slice(1);
      text = text.map((v) => v.replaceAll(lookOut, (_) => valueEscaped));
    } else {
      if (text.indexOf(lookOut) === -1) return { text: text, status: false }; //indexof is better, lookOut may have different definition if turned to regex
      escaperValue = checkErs(text);
      const valueEscaped = lookOut[0] + escaperValue + lookOut.slice(1);
      text = text.replaceAll(lookOut, (_) => valueEscaped);
    }
    return { text: text, status: true, escaper: escaperValue };
  } else if (mode === "end") {
    if (Array.isArray(text)) text = text.map((v) => v.replaceAll(lookOut, ""));
    else text = text.replaceAll(lookOut, "");
    return { text: text };
  }

  function checkErs(text) {
    const randMaxValue = 20;
    let escaperValue = randoMan(randMaxValue);
    while (text.indexOf(escaperValue) !== -1) {
      escaperValue = randoMan(randMaxValue);
    }
    return escaperValue;
  }
}

// function matchedIndexes(text, regex) {
//   let matches = [];
//   let match;
//   while ((match = regex.exec(text)) !== null) matches.push(match.index);
//   if (!matches[0]) matches = null;
//   return matches;
// }
//
// function removeSecondCharOnIndex(str, lookOut, index) {
//   let str2 = str.slice(index);
//   str2 = str2.replace(lookOut);
//   return str.slice(0, index) + str2;
// }
//
function randoMan(max) {
  let holder = "";
  const list = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  if (!max) max = 1;
  const count = Math.floor(Math.random() * max) + 1;
  for (let i = 0; i < count; i++) {
    holder += list[Math.floor(Math.random() * list.length)];
  }
  return holder;
}

function hReduceArrFromStart(arr, count) {
  if (count === 0) return arr;
  if (count > arr.length) return [];
  arr.splice(0, count);
  return arr;
}

function hReplaceInArrOnce(arr, identi, replacer) {
  //identi and replacer must be string
  //arr must be 1 level arr
  //function stops and returns after doing a single replace
  //
  const i = arr.findIndex((v) => v.includes(identi));
  if (i !== -1) arr[i] = arr[i].replace(identi, () => replacer);
  return arr;
}

module.exports = {
  hAdvancedEnclosersExtract,
  hAreEnclosersBalanced,
  hRefine,
  hParaCore,
  hPassPCore,
  hAttachEnclosers,
  hNextValueFn,
  hEscaper,
  hReduceArrFromStart,
  hReplaceInArrOnce,
};
