const constructorCheck = function (args) {
  if (args.length > 1) {
    this.errGen(
      "E03",
      `The top-level arguments of the Kingchop initializer is invalid`,
      `The arguments of the Kingchop initializer was more than 1`,
      `The Kingchop initializer only accepts a value, an object of options, not multiple arguments`,
    );
  }

  if (!this.options) return;

  const ec = "E01";
  const r = `Invalid Parameter Value`;
  const ca = `You inputed:`;
  const ca2 = `option of the Kingchop instance`;
  const cList = `Required value is null or a string with values or an array with values`;
  const cBool = `Required value is true or false`;
  const cGravity = `${cBool} OR the number of percentage to work with. It must not be 0 or lesser, or 100 or greater in value. It must be between, 1...99`;

  const fail = (key, value, expected) =>
    this.errGen(
      ec,
      r,
      `${ca} "${value}" (${typeof value}), in the ${key} ${ca2}`,
      expected,
    );

  const isList = (v) => Array.isArray(v) || v === null || typeof v === "string";
  const isBool = (v) => typeof v === "boolean";
  const isGravity = (v) =>
    isBool(v) ||
    (typeof v === "number" && Number.isFinite(v) && v >= 1 && v <= 99);

  const rules = [
    [["addExceptions", "addToExceptions", "useExceptions"], isList, cList],
    [
      [
        "showDelimiters",
        "showDelimeters",
        "lowercase",
        "lowcase",
        "actOnEnclosers",
        "correct",
        "returnStatus",
        "detectNumberedLists",
      ],
      isBool,
      cBool,
    ],
    [["gravity"], isGravity, cGravity],
  ];

  for (const [keys, valid, expected] of rules) {
    for (const key of keys) {
      const value = this.options[key];
      if (value !== undefined && !valid(value)) fail(key, value, expected);
    }
  }
};

module.exports = constructorCheck;
