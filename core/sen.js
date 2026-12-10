const {
  hEscaper,
  hRefine,
  hAdvancedEnclosersExtract,
} = require("../utils/helper");
const toSentence = function (text = "") {
  const originText = text;
  let status = false;
  const statusLog = [];
  if (this.correct) text = this.publicMethods(text, "correctText"); //correct text from here
  const processSentenceTokens = (text) => {
    const stepsRes = {};
    const masterState = [];
    const senDelimitersReg = /(\.+|\!+|\?+)\s+|(\.+|\!+|\?+)$/g; // match delimiters when space comes after, plus delimiters at end of string, with nothing after.
    const enclosersReg = this.enclosersStyle(); // /\s\([^\)]+\)|\s\'.+\'|\s\".+\"|\s\*.+\*|\s\{.+\}|\s\<.+\>|\s\[.+\]|\s\`.+\`|\s\″.+\″|\s\′.+\′|\s\‘.+\’|\s\„.+\„|\s\“.+\”|\s\‹.+\›|\s\«.+\»/gm //test01 Experiment
    const senDelimitersInQuotesReg = /(\.+|\!+|\?+)\s*(”|")$/g; // Matches trailing sentence-ending punctuation (. ! ?) inside a closing double quote (" or ”) at the end of the string
    const ellipsReg = /(?<!\s)\.{3,}(?!\s|$)/g; // Matches 3+ periods (ellipsis) embedded in text, requiring no space before and no space/end-of-string after
    const numbListFormReg = /^\s*\d+\s*\.\s+/g; //matches digits followed by period on every line beginning. passParaCore already makes sure that only 1 sentence is processed at a time. Then it aggregates it. Else, I would have added a multiline Regex flag.
    const exceptionsListReg = this.exceptionsListReg(true);
    const maskIdenti = "&∆×§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§×∆&";
    const splitIdenti = "-&∆×§§§§-§§§§§§§§§+§§§§§§§§§§-§§§§§§§×∆&-";

    let maskIdentiTextState,
      splitIdentiTextState,
      maskIdentiEscapeValue,
      splitIdentiEscapeValue;

    function storeState(match, startIndex) {
      const index = text.indexOf(match, startIndex);
      startIndex = index + match.length;
      masterState.push([match, index]);
      return startIndex;
    }

    const section1 = (() => {
      //escape layer; for maskIdenti that may be found in text
      const step1 = (() => {
        maskIdentiTextState = hEscaper(text, maskIdenti, "begin"); //Escapes maskIdenti if found in text.
        if (maskIdentiTextState.status === false) maskIdentiTextState = false;
        else {
          text = maskIdentiTextState.text;
          maskIdentiEscapeValue = maskIdentiTextState.escaper;
        }
      })();
      const step2 = (() => {
        splitIdentiTextState = hEscaper(text, splitIdenti, "begin"); //Escapes splitIdenti if found in text.
        if (splitIdentiTextState.status === false) splitIdentiTextState = false;
        else {
          text = splitIdentiTextState.text;
          splitIdentiEscapeValue = splitIdentiTextState.escaper;
        }
      })();
    })(); //escape layer

    const section2 = (() => {
      //encryption layer
      const step1 = (() => {
        if (numbListFormReg.test(text)) {
          //test if match on numbListForm: It checks if sentence starts with numbers, followed by a fullstop
          let startIndex = 0;
          text = text.replace(numbListFormReg, (match) => {
            startIndex = storeState(match, startIndex);
            return maskIdenti;
          });
        }
      })();
      const step2 = (() => {
        if (exceptionsListReg !== undefined) {
          if (exceptionsListReg.test(text)) {
            //test if match on numbListForm: It checks if sentence starts with numbers, followed by a fullstop
            let startIndex = 0;
            text = text.replace(exceptionsListReg, (match) => {
              startIndex = storeState(match, startIndex);
              return maskIdenti;
            });
          }
        }
      })();
      const step3 = (() => {
        if (enclosersReg.test(text) && this.actOnEnclosers === false) {
          let startIndex = 0;
          const extractedEnclosers = hAdvancedEnclosersExtract(text);
          if (extractedEnclosers) {
            extractedEnclosers.map((v) => {
              startIndex = storeState(v, startIndex);
              text = text.replace(v, maskIdenti); //Replacing the extractedEnclosers with maskIdenti here
            });
            //if ran, proceed to run the other, below.  if fail, other runs regardless.
            //all enclosers found here have now been masked
            //sooo, setting startIndex back to zero
            startIndex = 0;
          }

          //default encloser search
          text = text.replace(enclosersReg, (match) => {
            let identiCopy = maskIdenti;
            if (match.endsWith('"') || match.endsWith("”")) {
              senDelimitersInQuotesReg.lastIndex = 0; //reset regex state for correct testing
              if (senDelimitersInQuotesReg.test(match)) {
                identiCopy = maskIdenti + splitIdenti; //we would split on this identifier in section3. Early split identifications.
              }
            }
            startIndex = storeState(match, startIndex);
            return identiCopy;
          });
        }
      })();
      const step4 = (() => {
        if (ellipsReg.test(text)) {
          let startIndex = 0;
          text = text.replace(ellipsReg, (match) => {
            startIndex = storeState(match, startIndex);
            return maskIdenti;
          });
        }
      })();
    })(); //encryption layer

    const section3 = (() => {
      //split layer, turns text to arr regardless if split value found or not.
      const step1 = (() => {
        const m1 = senDelimitersReg.test(text);
        if (this.showDelimiters === true) {
          if (m1)
            text = text.replace(
              senDelimitersReg,
              (match) => hRefine(match) + splitIdenti,
            );
          text = text.split(splitIdenti); //split on the identifier. Put here because there may be a splitIdenti from eslewhere not only for senDelimitersReg. If no split an array of full text is returned
        } else {
          if (m1) text = text.replace(senDelimitersReg, splitIdenti);
          text = text.split(splitIdenti); //split on the identifier. Put here because there may be a splitIdenti from eslewhere not only for senDelimitersReg. If no split an array of full text is returned
        }
        text = hRefine(text); // clean up
        stepsRes.m1 = m1;
      })();
    })(); //split layer, turns text to arr regardless if split value found or not.

    const section4 = (() => {
      //decyrption layer
      if (masterState.length !== 0) {
        masterState.sort((a, b) => a[1] - b[1]); //arrange based on index number (ascending order)
        for (let i = 0; i < text.length; i++) {
          //after split layer text is now array regardless of a split or not
          const encryptMatch = text[i].match(new RegExp(maskIdenti, "g"));
          if (!encryptMatch) continue;
          for (let j = 0; j < encryptMatch.length; j++)
            text[i] = text[i].replace(maskIdenti, masterState.shift()[0]);
        }
      }
    })(); //decryption layer

    const section5 = (() => {
      //unescaped layer
      const step1 = (() =>
        maskIdentiTextState
          ? (text = hEscaper(text, maskIdentiEscapeValue, "end").text)
          : void 0)();
      const step2 = (() =>
        splitIdentiTextState.text
          ? (text = hEscaper(text, splitIdentiEscapeValue, "end").text)
          : void 0)();
    })(); //unescape layer

    if (
      this.showDelimiters === false &&
      text.length === 1 &&
      Array.isArray(text)
    )
      return { value: originText, status: false }; //enforced here, due to side effect of showDelimiters requirements, causing text passed through to be modified by removing the delimiter at end of text and falsely reporting no operation was done on text. Solution, confirm no operation was done with the showDelimiters option turned on, then staticly report false, returning the original text. stepRes.m1 will tick true, but the presenter, renturnMan also does a similar check like this, stringifying single value arrarys, and staticly returning false, this is intended. issue arrised from enforcing consistency with showDelimiters turned on, previously, it would not chop of the last delimeter, because of the previous rule behind the regex (>=v2.0.4). This solution is whole and complete.
    else return { value: text, status: stepsRes.m1 };
  };
  (() => {
    const para = this.passParaCore(text);
    text = para.value;
    const paraStat = para.status;
    statusLog.push(paraStat);
    if (paraStat) {
      const pileUpArrays = text.map((v) => {
        const res = processSentenceTokens(v);
        statusLog.push(res.status);
        return res.value;
      });
      text = pileUpArrays.flat();
    } else {
      const res = processSentenceTokens(text);
      statusLog.push(res.status);
      text = res.value;
    }
    text = hRefine(text);
  })();

  if (this.gravity && this.showDelimiters !== false) {
    const res = this.gravityFn(text, this.gravity);
    text = res.value;
    statusLog.push(res.status);
  }

  status = statusLog.some((v) => v === true);
  return this.returnMan(text, status);
};

module.exports = toSentence;
