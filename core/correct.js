const { hRefine } = require("../utils/helper");

const correctText = function (text = "") {
  let status = false;
  text = hRefine(text);

  const stepsRes = {};

  function step1() {
    // Handles spaces between a word and a delimiter (e.g. "hello            ! How" -> "hello! How")
    // Skips cases like "hi .hi" where a non-space character immediately follows the delimiter
    const regSpaceBeforeDelimiters = /(?<=\w)\s+([.!?])(?!\S)/gm;
    const m1 = regSpaceBeforeDelimiters.test(text);
    if (m1) {
      text = text.replace(regSpaceBeforeDelimiters, "$1");
    }
    stepsRes.m1 = m1;
  }

  function step2() {
    // Handles spaces behind a delimiter that a word follows
    const regSpaceBeforeDelimitersWithWord = /(?<=\w)\s{2,}(?=[.!?]\s*\w)/gm;
    const m2 = regSpaceBeforeDelimitersWithWord.test(text);
    if (m2) {
      text = text.replace(regSpaceBeforeDelimitersWithWord, "");
    }
    stepsRes.m2 = m2;
  }

  function step3() {
    // Handles spaces between repeated delimiters (e.g. "?       ?" -> "??")
    // Skips cases like "hi. .hi" where a non-space character touches the second delimiter
    const regSpaceBetweenDelimiters = /([.!?])\s+(?=\1+(?!\S))/gm;
    const m3 = regSpaceBetweenDelimiters.test(text);
    if (m3) {
      text = text.replace(regSpaceBetweenDelimiters, "$1");
    }
    stepsRes.m3 = m3;
  }

  function step4() {
    // Handles excess spaces after a delimiter before the next character
    const regSpaceBeforeWords = /(?<=[.!?])\s{2,}(?=\S)/gm;
    const m4 = regSpaceBeforeWords.test(text);
    if (m4) {
      text = text.replace(regSpaceBeforeWords, " ");
    }
    stepsRes.m4 = m4;
  }

  function step5() {
    // Handles trailing delimiters, even when mixed and spaced out
    const regTrailingDelimiters =
      /\s*((?:\.(?:\s|[.!?])+|\!(?:\s|[.!?])+|\?(?:\s|[.!?])+))$/g;
    const m5 = regTrailingDelimiters.test(text);
    if (m5) {
      text = text.replace(regTrailingDelimiters, (match) =>
        match.replace(/\s+/g, ""),
      );
    }
    stepsRes.m5 = m5;
  }

  (function executeSteps() {
    step1();
    step2();
    step3();
    step4();
    step5();
  })();

  status =
    stepsRes.m1 || stepsRes.m2 || stepsRes.m3 || stepsRes.m4 || stepsRes.m5;
  return this.returnMan(text, status);
};

module.exports = correctText;
