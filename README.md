[![Latest NPM Version](https://badgen.net/npm/v/kingchop)](https://www.npmjs.org/package/kingchop)
[![NPM Downloads](https://img.shields.io/npm/dt/kingchop.svg?style=flat)](#)
[![NPM Dependents](https://badgen.net/npm/dependents/kingchop)](#)

[![Watchers On GitHub](https://badgen.net/github/watchers/victoryosiobe/kingchop)](#)
[![Contributors On GitHub](https://badgen.net/github/contributors/victoryosiobe/kingchop)](#)
[![License](https://badgen.net/github/license/victoryosiobe/kingchop)](#)
[![Stars On GitHub](https://badgen.net/github/stars/victoryosiobe/kingchop)](#)
[![Issues On GitHub](https://badgen.net/github/issues/victoryosiobe/kingchop)](#)
[![Open Issues](https://badgen.net/github/open-issues/victoryosiobe/kingchop)](#)
[![Closed Issues](https://badgen.net//github/closed-issues/victoryosiobe/kingchop)](#)

[![Language](https://img.shields.io/badge/JavaScript-yellow?style=for-the-badge&logo=JavaScript&logoColor=white)](#)
[![Support Via Kofi](https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/victoryosiobe)

## **Quick Links**

- [Kingchop ⚔️](#kingchop)
- [Why Use Kingchop?](#why-should-i-use-kingchop)
- [How To Use?](#how-to-use)
- [Parameters](#parameters)
  - [Options](#options)
- [Methods](#methods)
- [Error codes](#error-codes)
- [Extras](#extras)
- [Coming Soon](#coming-soon)
- [Thanks](#thanks)
- [Support](#support)
- [Change Log](./CHANGELOG.md)

# **KINGCHOP**

**Kingchop** is an english-based javaScript library for tokenizing text. It uses static rules for tokenizing, with adjustable outputs.

## **Why Use Kingchop?**

Kingchop is built for **flexibility**, **stability**, **ease** and **simplicity** unlike other solutions; not just another bloat to `node_modules` or a regular tokenizer.

Got tired of searching for solutions to tokenize sentences into arrays, so I built this.

With kingchop, urls, ellips like `...`, `..........`, enclosers like ``( ), ' ', ` `, " "`` are handled properly. No more worries with words containing apostrophes, like **don't**, **couldn’t**.

Kingchop is also able to handle multiple lines of text (paragraphs), and delimiters like `.!?`.

In this text `Anyone??? I just need assistance... .. Okay good!!! !  Hold on tight, let me go get the glue. What a sticky situation!`, if tokenizing into sentence, by default, Kingchop returns,

```node.js
[
  'Anyone??? I just need assistance.....',
  'Okay good!!!!',
  'Hold on tight, let me go get the glue.',
  'What a sticky situation!'
]
```

Slightly different? Because, Kingchop tries to [correct](#correct) the text by removing redundant space characters, especially between delimiters.

It is easy to tweak output with Kingchop. How? Through Parameters!

You decide output to be in lowercase, or if delimiters like `.!?` should be in the output, or if text inputed should be corrected, and a lot more...

## **How To Use?**

You have to install Kingchop. In a cli, do:

```bash
npm install kingchop
```

If you use yarn, then:

```bash
yarn add kingchop
```

If you're experiencing an error, related to SYMLINK, do:

```bash
yarn add kingchop --no-bin-links
```

To fire up Kingchop after installing in your specified directory, you should simply run:

```node.js
const Kingchop = require('kingchop');
const chopper = new Kingchop();
```

**OR**

```node.js
import Kingchop from 'kingchop'
const chopper = new Kingchop();
```

## **Parameters**

Kingchop is class based, which means you should require or import it as above, then initialize the class as an instance with, `new Kingchop()`.

**Example:**

```node.js
const string = `Tech! Tech! Tech! Don't you want to become a doctor son? Treat people.....you know? These jargons you're writing there, will not get you money. Quit playing around.`;
const chopper = new Kingchop();
console.log(chopper.toSentence(string)); //results below
/*[
  'Tech! Tech! Tech!',
  "Don't you want to become a doctor son?",
  'Treat people.....you know?',
  "These jargons you're writing there, will not get you money.",
  'Quit playing around.'
]*/
```

Doing just that, you use the default settings of Kingchop.

For settings or options change, you initialize with a parameter, an object.

## **Options**

**The kingchop class takes in only a parameter, an object.**

```node.js
//after importing or requiring Kingchop

const chopper = new Kingchop({...});
```

The object can take in multiple options.

```node.js
//after importing or requiring Kingchop, and preparing your string

const chopper = new Kingchop({ lowercase: true, addToExceptions: ['org', 'inc', 'co'], ...});
```

**_Below are the default settings, with purposes, usage, accepted values and examples:_**

### **lowercase OR lowcase**

**Default**: `false`.

**Purpose**: To change the input to lowercase text, resulting in lowercase output.

**Value**: It accepts two values, `true` or `false`. With `false`, no lowercasing is done.

**Usage**:

```node.js
//after importing or requiring kingchop.

const string = `Do you know about KINGCHOP? And do you know what it can do?`
const chopper = new Kingchop({ lowercase: true });
console.log(chopper.toSentence(string)); //[ 'do you know about kingchop?', 'and do you know what it can do?' ]

const chopper2 = new Kingchop({ lowercase: false });
console.log(chopper2.toSentence(string)); //[ 'Do you know about KINGCHOP?', 'And do you know what it can do?' ]

```

---

### **addExceptions OR addToExceptions**

**Default**: `null`.

**Purpose**: Exceptions are words, or abrevations that end with the delimiter `.`. This option adds more exceptions to the existing exceptions after filtering duplicates.

**Example**: in the string, 'Prof. Victory Osiobe', Prof there, is in the existing exceptions list. This list offset the rules, causing any found in text to be ignored plus the delimiter surrounding them.

**More**: Do not add the delimiter to the exception, as Kingchop takes care of that. You are allowed to add arbitrary exceptions, including ones with apostrophes too. For less false rates, exceptions are case sensitive.

**Value**: it accepts a string or an array of exceptions, with `null` it's default.

**Usage**:

```node.js
//after importing or requiring kingchop.
let string = `You should use inc. in place of co. in the header of that website. I'm referring to the website with the org. domain. Then you inform Dr. Jarvis, Prof. Einstein, and Mr. Telsa about the change.`;
const chopper = new Kingchop({ addExceptions: ['org', 'inc', 'co'] });
console.log(chopper.toSentence(string)); //results below
/*[
  'You should use inc. in place of co. in the header of that website.',
  "I'm referring to the website with the org. domain.",
  'Then you inform Dr. Jarvis, Prof. Einstein, and Mr. Telsa about the change.'
]*/
```

**Note**: this just adds more exceptions to existing exceptions, it doesn't turn off the use of existing exceptions. And you can find the existing exceptions list over [here.](./core/except.js)

---

### **useExceptions**

**Default**: `undefined`.

**Purpose**: use only provided exceptions (no addition to existing exceptions).

**More**: whatever is added to list is regarded case sensitive.

**Value**: it accepts a string or an array of exceptions, with `null`, defaults to no exceptions.

**Usage**:

```node.js
//after importing or requiring kingchop.

let string = `You should use co. or inc. in place of org. in the header of that website. I'm referring to the website with the etc. domain. Then you inform Dr. Jarvis, Prof. Einstein, and Mr. Telsa about the change.`;
const chopper = new Kingchop({ useExceptions: ['org', 'inc', 'co'] });
console.log(chopper.toSentence(string)); // results below
/*[
  'You should use co. or inc. in place of org. in the header of that website.',
  "I'm referring to the website with the etc. domain.",
  'Then you inform Dr. Jarvis, Prof. Einstein, and Mr.',
  'Telsa about the change.'
]
*/
```

**Note**: the output you see is caused by the effect of the default [gravity](#gravity) option.

Without gravity:

```node.js
//after importing or requiring kingchop.

let string = `You should use co. or inc. in place of org. in the header of that website. I'm referring to the website with the etc. domain. Then you inform Dr. Jarvis, Prof. Einstein, and Mr. Telsa about the change.`;
const chopper = new Kingchop({ useExceptions: ['org', 'inc', 'co'], gravity: false });
console.log(chopper.toSentence(string)); // results below
/*[
  'You should use co. or inc. in place of org. in the header of that website.',
  "I'm referring to the website with the etc.",
  'domain.',
  'Then you inform Dr.',
  'Jarvis, Prof.',
  'Einstein, and Mr.',
  'Telsa about the change.'
]*/
```

This option just uses provided exceptions. **You can totally stop the use of existing exceptions, by using null for this option.**

---

### **actOnEnclosers**

**Default**: `false`.

**Purpose**: to make match and enforce use of delimiters within enclosers like (), [], {}, <>.

**More**: This method allows for splitting within enclosers like brackets.

**Value**: it accepts two values, `true` or `false`. With `false`, kingchop becomes enclosers aware, and skips splits within. With `true`, this drops enclosers awareness and splits within them.

**Usage**:

```node.js
//after importing or requiring kingchop.

const string =`I feel it's harder to convert DC to AC, (through a standard inverter. Unlike AC to DC that requires diodes and capacitors) Oh well, I need a rest from these eletronics.`
const chopper = new Kingchop({ actOnEnclosers: false });
console.log(chopper.toSentence(string)); //I feel it's harder to convert DC to AC, (through an standard inverter. Unlike AC to DC that requires diodes and capacitors) Oh well, I need a rest from these eletronics.

const chopper2 = new Kingchop({ actOnEnclosers: true });
console.log(chopper2.toSentence(string)); //results below
/*[
  "I feel it's harder to convert DC to AC, (through a standard inverter.",
  'Unlike AC to DC that requires diodes and capacitors) Oh well, I need a rest from these eletronics.'
]*/

```

**Note**: it's however difficult to detect enclosers such as `"", ''`, (i.e starts and ends with same character). Although `“”` is detected, `‘’` which is multipurpose adds an extra layer of difficulty, because it can be used as quotes, used to indicate shorten words, like: `don’t, ol’, rock ’n’ roll`. This creates a lot of imbalances.

The extraction function built at **v1.0.6**, for enclosers of different opening and closing characters (safe-enclosers), like `(), [], {}`, is being utilized.

Due to this update, Kingchop can handle nests of safe-enclosers detected. However, multipurpose quotes and same char enclosers, `‘’, '', ""`, remain a problem.

A decision was made to only detect safe-enclosers, and this function would revert to default method if imbalances in the safe-enclosers are found.

The issue where enclosers of same characters (for start and end, like `'', "", ```) can't be accurately detected, and may not be resolved. TLDR; No function has been implemented yet. :(

---

### **showDelimiters OR showDelimeters**

**Default**: `true`.

**Purpose**: In some solutions, splits are performed on delimiters like '!?.', so those delimiters don't make it to the results. Well, this option if `true`, leaves the delimiters in results, instead of removing them.

**Value**: it accepts two values, `true` or `false`. With `true` as default, it leaves the delimiters in the output. With `false`, removes the delimiters.

**Usage**:

```node.js
//after importing or requiring Kingchop.
const string = `You're a great progra!mmer. You don't have to feel it!!`;
const chopper = new Kingchop({ showDelimiters: false });
console.log(chopper.toSentence(string)); //[ "You're a great progra!mmer", "You don't have to feel it" ]

const chopper2 = new Kingchop({ showDelimiters: true });
console.log(chopper2.toSentence(string)); //[ "You're a great progra!mmer.", "You don't have to feel it!!" ]
```

**Note**: this is possible using identifiers, so we act on them, not the text itself. It is possible for identifiers to be inputed, so an advanced escaper function has been built to escape in-use identifiers found in text.

---

### **correct**

**Default**: `true`.

**Purpose**: With this, strings like:

```
hello            ! How are you  ?       ?
```

OR

```
He has the.          domain.
```

Will be transformed to:

```
hello! How are you??
```

OR

```
He has the. domain.
```

It corrects spaces from delimiters.

**Value**: it accepts two values, `true` or `false`. With `true` as default, Kingchop tries to correct the text. With `false`, text remains as inputed.

**More**: If you need to use this elsewhere, say, to correct text without Kingchop's other functions, check the [Extras](#extras) section.

**Example Of Usage**:

```node.js
//after importing or requiring Kingchop.

const string = `You're a great programmer          . You don't have to feel it     !            !`;
const chopper = new Kingchop({ correct: false });
console.log(chopper.toSentence(string)); //["You're a great programmer          .", "You don't have to feel it     !            !"];

const chopper2 = new Kingchop({ correct: true });
console.log(chopper2.toSentence(string)); //[ "You're a great programmer.", "You don't have to feel it!!" ]
```

---

### **returnStatus**

**Default**: `false`.

**Purpose**: when text is passed in, with standard methods, tells if any operations were done on it by Kingchop.

**More**: it returns the output of Kingchop in an object. It only returns 2 properties in this object: value, and status.`{value: 'is whatever was processed by Kingchop', status: true or false (if anything was done, 'true', if not, 'false')}`.

**Value**: it accepts two values, `true` or `false`. With `true`, Kingchop returns an object with 2 properties, value and status. With `false`, only processed text is returned.

**Example Of Usage**:

```node.js
//after importing or requiring kingchop.

const string = `Kingchop is very fast. It can return results in an average of less than 3 milli seconds.`;
const chopper = new Kingchop({ returnStatus: true });
const refinedText = chopper.toSentence(string);
console.log(refinedText); //results below
/*{
  value: [
    'Kingchop is very fast.',
    'It can return results in an average of less than 3 milli seconds.'
  ],
  status: true
}*/

console.log(refinedText.value); //results below
/*[
  'Kingchop is very fast.',
  'It can return results in an average of less than 3 milli seconds.'
]*/

console.log(refinedText.status); //true

const chopper2 = new Kingchop({ returnStatus: false });
console.log(chopper2.toSentence(string)); //results below
/*[
  'Kingchop is very fast.',
  'It can return results in an average of less than 3 milli seconds.'
]*/
```

---

### **gravity**

**Default**: `true`, `30`.

**Purpose**: this option tries to make a “close guess” on what could be a sentence with the length of the input. It is implemented for the `toSentence()` method.

**More**: when `true`, the tokenizer uses the total text length to compute a minimum scale length, which decides how short a sentence can be. After splitting into arrays, any array at or below that length is joined to the one before it.

`true` is the default. It "guesses" whether an array is a sentence, using `Math.log` to slow the scale change.

`Math.log` keeps the scale almost the same on small and large text. Instead of a straight percentage, it flattens the growth of the scale as text length increases.

For example, a scale of 20/100 on small text means arrays of 30 chars or less are not sentences. On large text, a plain percentage could reach 90/100 and wrongly reject long sentences as "not a sentence". `Math.log` pulls that down to about 25/100.

With `false`, `gravity` is disabled. With `true`, or a number (which also counts as true), lets you tune the text gravity. Default is 30. Allowed values are > 0 and < 100; anything outside throws an error.

Higher number = less sensitive to short sentences. Lower = more sensitive.

**Note**: `gravity` becomes inert if showDelimiters is `false`, as it may alter the original structure of the text.

**Value**: it accepts three values, `true` or `false` or numbers of range > 0 to < 100.

**Example of Usage**:

```node.js
//after importing or requiring Kingchop.

const string = `Okay. Okay. I understood what you said. It is just that I can't do it right now. I promise I will attend to it.`;
const chopper = new Kingchop({ gravity: false });
console.log(chopper.toSentence(string)); // results below
/*['Okay.',
   'Okay.',
   'I understood what you said.',
   "It is just that I can't do it right now.",
   'I promise I will attend to it.'
  ]
*/
const chopper2 = new Kingchop({ gravity: true });
console.log(chopper2.toSentence(string)); //results below
/*['Okay. Okay. I understood what you said.',
  "It is just that I can't do it right now.",
  'I promise I will attend to it.']
*/
const chopper3 = new Kingchop({ gravity: 10 });
console.log(chopper3.toSentence(string)); //results below
/*[
  "Okay. Okay. I understood what you said. It is just that I can't do it right now.",
  'I promise I will attend to it.'
  ]
*/
const chopper4 = new Kingchop({ gravity: 99 });
console.log(chopper4.toSentence(string)); //results below
/*['Okay.',
   'Okay.',
   'I understood what you said.',
   "It is just that I can't do it right now.",
   'I promise I will attend to it.'
]
*/
```

---

### **detectNumberedLists**

**Default**: `true`.

**Purpose**: If you pass in a numbered list as text, this option recognizes the `.` after a leading number (at the start of the text or a paragraph) as a list marker rather than a sentence delimiter.

**Value**: Accepts `true` (default) or `false`. With `true`, the delimiter after a leading number is ignored. With `false`, it is treated as a normal delimiter.

**Usage**:

```js
// After importing or requiring Kingchop.
const string = `1. Water and minerals are necessary for life itself.`;

const chopper = new Kingchop({ gravity: false, detectNumberedLists: true });
console.log(chopper.toSentence(string)); //1. Water and minerals are necessary for life itself.

const chopper2 = new Kingchop({ gravity: false, detectNumberedLists: false });
console.log(chopper2.toSentence(string)); //[ '1.', 'Water and minerals are necessary for life itself.' ]
```

**Note**: Detection applies only to the number at the start of each line or paragraph.

---

## **Methods**

**All methods listed, take in 1 parameter, a string. Outside that, expect an error.**

**They're all designed to handle paragraph texts (text with line breaks).**

### **`toSentence(<string>)`**

This method splits strings into arrays, sentence arrays. It's a standard method of **kingchop**.

**Example Of Usage**:

```node.js
//after importing or requiring Kingchop, and preparing your string.
const string = `Okay. Okay. I understood what you said.
                It is just that I can't do it right now. I promise I will attend to it.`
const chopper = new Kingchop();
console.log(chopper.toSentence(string));
/*[
    'Okay. Okay. I understood what you said.',
    "It is just that I can't do it right now.",
    'I promise I will attend to it.'
  ]*/
```

**Note**:

All options of kingchop apply to the `toSentence()` method

---

### **`toParagraph(<string>)`**

This method splits detected paragraphs in text into array. It's a standard method of **kingchop**.

**Example Of Usage**:

```node.js
//after importing or requiring Kingchop.
const string = `Do you know that the toWord() method was launched at version 1.0.4 of the Kingchop library?

                No I didn't.

                Go check it out! Saves me a lotta stress.

                Alright, but have all the coming soon been released?

                Na! Not so. Some of them have been released, and more have been added.

                Cool!`
const chopper = new Kingchop();
console.log(chopper.toParagraph(string));
/*[
  'Do you know that the toWord() method was launched at version 1.0.4 of the Kingchop library?',
  "No I didn't.",
  'Go check it out! Saves me a lotta stress.',
  'Alright, but have all the coming soon been released?',
  'Na! Not so. Some of them have been released, and more have been added.',
  'Cool!'
]*/
```

**Note**:

The following options do not apply to the `toParagraph()` method:

- addToExceptions
- useExceptions
- actOnEnclosers
- showDelimiters
- detectNumberedLists

---

### **`toWord(<string>)`**

This method splits words in text into array. It's a standard method of **kingchop**.

`toWord()` is able to return words like don't, doesn't, and anything with single quotes, together. This is largely unconsidered in some solutions.

**Example Of Usage**:

```node.js
//after importing or requiring Kingchop.
const string = `Don't you love the cake?
                No, I honestly dislike cakes.
                But, dude, I stayed all night making this.
                Hehe, I won't pity, you could eat ’em all if you wish. Because right now, I feel like sticking some explosives in it.`
const chopper = new Kingchop();
console.log(chopper.toWord(string));
/*[
  "Don't",   'you',        'love',    'the',
  'cake',    '?',          'No',      ',',
  'I',       'honestly',   'dislike', 'cakes',
  '.',       'But',        ',',       'dude',
  ',',       'I',          'stayed',  'all',
  'night',   'making',     'this',    '.',
  'Hehe',    ',',          'I',       "won't",
  'pity',    ',',          'you',     'could',
  'eat',     '’',          'em',      'all',
  'if',      'you',        'wish',    '.',
  'Because', 'right',      'now',     ',',
  'I',       'feel',       'like',    'sticking',
  'some',    'explosives', 'in',      'it',
  '.'
]*/
```

**Note**:

The following options do not apply to the `toWord()` method:

- addToExceptions
- useExceptions
- actOnEnclosers
- showDelimiters
- correct
- gravity
- detectNumberedLists

The **showDelimiters** option which is by default `true`, causes all non-words to stay in results. Caution: If set to `false`, it removes all non-words only for the `toWord()` method, except single quotes that gives words like, don't, doesn’t..., their meaning.

Apart from numbers, numbers and words (together), and single quotes (like, ' or ’), other characters, even in sequence, are chopped character by character.

---

### **`toSubSentence(<string>)`**

This method splits sub sentences in text into array. Sub sentences delimiters are `:,;` and some others. Sentence delimiters are used too. Yes, enclosers are counted as sub sentences. It's a standard method of **kingchop**.

**Example Of Usage**:

```node.js
//after importing or requiring Kingchop.
const string = `I have ordered Dr. gamma to pull over right away, He's going to spread the virus (zombie virus), Hurry!`
const chopper = new Kingchop();
console.log(chopper.toSubSentence(string));
/*[
  'I have ordered Dr. gamma to pull over right away,',
  "He's going to spread the virus",
  '(zombie virus),',
  'Hurry!'
]*/
```

**Note**:

The following option do not apply to the `toSubSentence()` method:

- gravity
- detectNumberedLists

## **Error Codes**

Kingchop returns verbose errors when things don't go well. You get error codes, reasons for error, correction to errors, and a link to this document for more information.

**Before proceeding, please, read the documentation to know what you should do.**

**Example**:

```node.js
const Kingchop = require('kingchop');
let string = `Kingchop demo!`;
const chopper = new Kingchop({ returnStatus: 'wrong value' });
console.log(chopper.toSentence(string));
//When you run the code above. You would get this.

Error:
KINGCHOP ERROR!
ERROR CODE: E01.
REASON: Invalid Parameter Value.
CAUSE: You inputed: "wrong value" (string), in the returnStatus option of the Kingchop instance.
CORRECTION: Required value is true or false.
MORE INFO: For more information, check the documentation of Kingchop at: https://github.com/victoryosiobe/kingchop#README.md.
```

**These are the existing error codes of kingchop:**

**E01**: Indicates an option value of the kingchop initializer or instance is invalid.

**E02**: Indicates argument(s) of a method was invalid.

**E03**: Indicates there are unrequired number of arguments for the Kingchop initializer or instance **OR** a method.

## **Extras**

### `correctText(<string>)` **\*Experimental**

The `correctText()` method, takes in a string as a parameter and tries to correct the text by removing unnecessary spaces between words and delimiters, and, delimiters and delimiters.

**For example**: It can turn this string `how would you do that                .par.     .    !     !`, to `how would you do that.par..!!`

**Example of Usage**:

```node.js
const Kingchop = require('kingchop');
const string = `how would you do that                .par.     .    !     !`;
const chopper = new Kingchop();
console.log(chopper.correctText(string)); // 'how would you do that.par..!!'
```

**More Info**: If you enable the `returnStatus` option, correctText will return output in the `returnStatus` format. The method is meant for the processes of Kingchop, but you can use it if you need to.

## **Coming Soon**

1. **Sub Word Tokenization** — with a light weight model, and zero dependencies.
2. **Word Ranking.**
3. **Sentence Ranking.**
4. **Proper Handling Of Emojis.**

<!-- 5. **Update on `correctText` method to correct typos in texts too.** -->

## **Thanks**

**Thank you for your contributions to open source.**

## **Support**

**Support this project via [![Kofi](https://img.shields.io/badge/Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/victoryosiobe)**
