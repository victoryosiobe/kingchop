const exceptsCoreBefore = "(\\.\\s*|!\\s*|\\?\\s*)?";
const exceptsCoreAfter = "(\\s*\\.|\\s*\\!|\\s*\\?)";

let EXCEPTIONS = new Set([
  "Dr",
  "etc",
  "Jr",
  "M",
  "Mgr",
  "p",
  "Mr",
  "Mrs",
  "Ms",
  "Mme",
  "Mlle",
  "Prof",
  "Sr",
  "St",
  "pp",
  "Pst",
  "Dj",
  "Po",
]);

let EXCEPTIONSARR = [];

let frozen = false;

const exceptionsList = function (internal = false) {
  if (frozen === false) {
    frozen = true;
    //////initialization code.
    if (this.addExcepts) {
      if (Array.isArray(this.addExcepts))
        this.addExcepts.map((e) => EXCEPTIONS.add(e));
      else EXCEPTIONS.add(this.addExcepts);
    } else if (this.useExceptions) {
      if (
        !Array.isArray(this.useExceptions) &&
        typeof this.useExceptions === "string"
      )
        this.useExceptions = [this.useExceptions];
      EXCEPTIONS = new Set(this.useExceptions ?? []);
    } else if (this.useExceptions === null) EXCEPTIONS = new Set();

    EXCEPTIONS.forEach((e) => EXCEPTIONSARR.push(e));
  }
  if (internal) return forCores(); // runs after init by flow, populates all the exceptions into regex.
  if (internal === undefined) return EXCEPTIONSARR;
};

function forCores() {
  if (EXCEPTIONSARR.length === 0) return undefined;
  let copyEXCEPTIONSARR = EXCEPTIONSARR;
  let exceptsBuild = copyEXCEPTIONSARR
    .reduce((acc, value) => acc + value + "|", "")
    .slice(0, -1);
  let exceptsBuiltReg = new RegExp(
    `(?<!([^\\s]))(${exceptsCoreBefore}(${exceptsBuild})${exceptsCoreAfter})`,
    "gi",
  ); //in the string, 'kingchop.', p is part of exceptions, so we lookbehind for any word behind, so breaking and replacing can be done properly. This means all exceptions most look out for a word behind them. If . or space or nothing is behind, this matches successfully.
  return exceptsBuiltReg;
}

module.exports = exceptionsList;
