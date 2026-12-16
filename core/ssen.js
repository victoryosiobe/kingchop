const {
  hRefine,
  hEscaper,
  hAdvancedEnclosersExtract,
  hReplaceInArrOnce,
} = require("../utils/helper");

const toSubSentence = function (text = "") {
  let status = false;
  const statusLog = [];
  this.gravity = false; //turn off if on. We don't need it
  this.detectNumberedLists = false; //turn off
  const sen = this.toSentence(text);
  if (this.returnStatusPass()) {
    text = sen.value;
    if (sen.status === true) status = true; //if sentence array was produced, this is also part of this method. Not just the sub-sentence-processor. Hence, it influences decisions
  } else text = sen;
  const processSubSentenceTokens = (text) => {
    const stepsRes = {};
    // ADD TRAILING DELIMITERS FINDER TOO
    const senDelimitersReg = /(\.+|\!+|\?+)\s+|(\.+|\!+|\?+)$/g; // match delimiters when space comes after, plus delimiters at end of string, with nothing after.
    const sSenDelimitersReg = /([:;,])+|(\s[-—·]+)/g;
    const senDelimitersInQuotesReg = /(\.+|\!+|\?+)\s*(”|")$/g; // Matches trailing sentence-ending punctuation (. ! ?) inside a closing double quote (" or ”) at the end of the string
    const enclosersReg = this.enclosersStyle();
    const maskIdenti = "&∆×§§§§§§§§§§§§§§@@§§§§§§§§§§§§§§§§×∆&";
    const splitIdenti = "§§§§§§§§§§§↑↑↑↑↑←@→↑↑↑↑↑§§§§§§§§§§§";

    let maskIdentiTextState,
      splitIdentiTextState,
      maskIdentiEscapeValue,
      splitIdentiEscapeValue;
    const masterState = [];

    function storeState(match, startIndex) {
      const index = text.indexOf(match, startIndex);
      startIndex = index + match.length;
      masterState.push([match, index]);
      return startIndex;
    }

    const section1 = () => {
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
    }; //escape layer

    const section2 = () => {
      //masking level
      if (enclosersReg.test(text)) {
        if (this.actOnEnclosers === false) {
          let startIndex = 0;
          const extractedEnclosers = hAdvancedEnclosersExtract(text);
          if (extractedEnclosers) {
            extractedEnclosers.map((v) => {
              startIndex = storeState(v, startIndex);
              text = text.replace(
                v,
                () => splitIdenti + maskIdenti + splitIdenti,
              ); //Replacing the extractedEnclosers with maskIdenti here. //we would split on this identifier in section3. Early split identifications.
            });
            //if ran, proceed to run the other, below.  if fail, other runs regardless.
            //all enclosers found here have now been masked
            //sooo, setting startIndex back to zero
            startIndex = 0;
          }

          text = text.replace(enclosersReg, (match) => {
            let identiCopy = maskIdenti;
            if (match.endsWith('"') || match.endsWith("”")) {
              senDelimitersInQuotesReg.lastIndex = 0; //reset regex state for correct testing
              if (senDelimitersInQuotesReg.test(match)) {
                identiCopy = maskIdenti + splitIdenti; //we would split on this identifier in section3. Early split identifications.
                startIndex = storeState(match, startIndex);
                return identiCopy;
              }
            }
            return match; //bail out
          });
        } else {
          //even if actOnEnclosers is diasbled, enforce boundaries around basic enclosers search.
          text = text.replace(
            enclosersReg,
            (match) => splitIdenti + match + splitIdenti,
          );

          text = text.replace(enclosersReg, (match) => {
            if (match.endsWith('"') || match.endsWith("”")) {
              senDelimitersInQuotesReg.lastIndex = 0; //reset regex state for correct testing
              if (senDelimitersInQuotesReg.test(match)) {
                return match + splitIdenti; //we would split on this identifier in section3. Early split identifications.
              }
            }
            return match; //bail out
          });
        }
      }
      //this removes unnecessary subIdenti e.g "(zombie virus), but was spreading slowly." The enclosers are highlighted and split boundaries placed, in front and end, so it may split into: ["(zombie virus)", "," , "but was spreading slowly."].
      //above fns creates the mess, so...
      const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const ssDelimiterSource = sSenDelimitersReg.source;
      const sDelimiterSource = senDelimitersReg.source;
      const modHelpReg = new RegExp(
        `${escapeRegExp(splitIdenti)}(?=${ssDelimiterSource}|${sDelimiterSource})`,
        "g",
      );

      text = text.replace(modHelpReg, "");
    };

    const section3 = () => {
      //split layer
      const step1 = (() => {
        const m1 = sSenDelimitersReg.test(text);
        if (this.showDelimiters === true) {
          if (m1)
            text = text.replace(
              sSenDelimitersReg,
              (match) => hRefine(match) + splitIdenti,
            );
          text = text.split(splitIdenti); //split on the identifier. Put here because there may be a splitIdenti from elsewhere not only for sSenDelimitersReg. If no split an array of full text is returned
        } else {
          if (m1) text = text.replace(sSenDelimitersReg, () => splitIdenti);
          text = text.split(splitIdenti); //split on the identifier. Put here because there may be a splitIdenti from elsewhere not only for sSenDelimitersReg. If no split an array of full text is returned
        }
        text = hRefine(text); // clean up
        stepsRes.m1 = m1;
      })();
    }; //split layer

    const section4 = () => {
      //decyrption layer
      if (masterState.length !== 0) {
        masterState.sort((a, b) => a[1] - b[1]); //arrange based on index number (ascending order)
        for (let i = 0; i < masterState.length; i++) {
          text = hReplaceInArrOnce(text, maskIdenti, masterState[i][0]);
        }
      }
    }; //decryption layer

    const section5 = () => {
      //unescaped layer
      const step1 = (() =>
        maskIdentiTextState
          ? (text = hEscaper(text, maskIdentiEscapeValue, "end").text)
          : void 0)();
      const step2 = (() =>
        splitIdentiTextState
          ? (text = hEscaper(text, splitIdentiEscapeValue, "end").text)
          : void 0)();
    }; //unescape layer

    (() => {
      section1();
      section2();
      section3();
      section4();
      section5();
    })();
    return { value: text, status: stepsRes.m1 };
    //we break on :|;|,|""|''|``|()|“”|„„|«»|‘’|‚‚|‹›|′′|″″|{}|[]|||
  }; //UPHEADEND

  (() => {
    const para = this.passParaCore(text, true);
    text = para.value;
    const paraStat = para.status;
    statusLog.push(paraStat);
    if (paraStat) {
      const pileUpArrays = text.map((v) => {
        const res = processSubSentenceTokens(v);
        statusLog.push(res.status);
        return res.value;
      });
      text = pileUpArrays.flat();
    } else {
      const res = processSubSentenceTokens(text);
      statusLog.push(res.status);
      text = res.value;
    }
    text = hRefine(text);
  })();

  status = statusLog.some((v) => v === true);
  return this.returnMan(text, status);
};

module.exports = toSubSentence;
