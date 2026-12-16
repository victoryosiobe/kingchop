**Init Log at v1.0.5.......**

# 2.0.6

- Added the `detectNumberedLists` option.
- Error reporting in general revisted, especially for the `gravity` option.
- Updated `README.md`.

# 2.0.5

- Fixed inconsistencies in the `showDelimiters` option affecting the `toSentence` and `toSubSentence` method.
- Aliased `showDelimeters` to `showDelimiters` for backward compatibility, spelling corrected across codebase.
- Aliased `addToExceptions` to `addExceptions` for consistency.
- Fixed bug with `actOnEnclosers` on `toSubSentence`, advanced enclosers extractor enforced.
- A few helper functions optimized.
- Resolved all inconsistencies of exceptions; `null` value issue with `useExceptions`, strings causing false fatal error and producing unintended exceptions (literal characters) for both `addExceptions` and `useExceptions`.
- Tweaked the `correctText` method.
- `toParagraph` method enforces use of the `correct` option.
- Narrowed to case sensitivity on `exceptions`, post-delimiter only detection, and modified the list. Now, only `.` is recognized as delimiter for exceptions.
- Fixed bug resulting in corruption of output with identifiers, affecting the `toSubSentence`, and `toSentence` method.
- Literal string replacement enforced.
- `README.md` synced with changes.

# v2.0.4

- Critical crash on quotes with delimiters fixed.
- Fixed enclosers issue with output text corrupting with `undefined` where enclosers is ought to be replaced. This occured when enclosers were unbalanced.
- `actOnEnclosers` option seems to be disregarded and stucked on true, however this was due to an underlying issue. Now fixed.
- the advanced enclosers extractor function does its job, but this time, it then hands over to default enclosers find methods. This makes a better coverage for quotes too, and unbalanced enclosers.
- Optimized some reg expressions. Operations faster than ever.

# v2.0.3

- Enforced `lowercase` alias of `lowcase` in the Kingchop initializer options.
- Critical status inconsistency issue fixed across all main methods. All reported status are now correct.
- `README.md` touched.

# v2.0.2

- Updated `LICENSE`.
- Improved File Structures, removing dynamic imports totally, improving inital load times.
- `README.md` keenly revisted, and updated.

# v2.0.1

- `LICENSE` added.

# v2.0.0

- Fixed Under-the-hood bug of not exporting Kingchop correctly by default. Removing `io_backend.js`file used for tests, and using standard methods to test.
- `README.md` updated.

# v1.2.0 (Syzygy)

- Fixed issue with enclosers detection.
- For ease in scaling and development. I split most (important huge) methods across in the `utils` folder. Happy dev, happy you. :)
- Improved Error detections and logs.
- Standardized Error Codes.
- Updated `README.md`, removing typos, and making it easier to read implementing hierarchy.

# v1.1.2 (Aurora)

- A lot of dynamic requires is considered a red flag. I have at least resolved where possible.

# v1.1.1 (Aurora)

- Fixed bug of kingchop not strongly detecting bad parameters.
- Fixed inconsistency in errors.
- Made error rending more efficient.
- Traversed `CHANGELOG.md`.
- Corrected some typo in `README.md`.

# v1.1.0 (Aurora)

- Added the advanced enclosers extractor function.
- Updated `README.md`.
- Set folder for modularization, for easy development, for me. :)

# v1.0.6 (Aurora)

- Fixed `levelUp` option not working by default.
- Changed `levelUp` method to `gravity` for easy learning.
- Fixed `returnStatus` status property, that was negated by the `levelUp` option, and let's just say overally.
- Added the `toSubSentence` method.
- Improved `toWord` method vastly.
- Improved `correctText` method.
- Improved `toSentence` method overall.
- Updated the `README.md` to showcase up-to-date changes.
- Depreciated all version below `v1.0.6`, because of vast changes, and poor performance of previous versions.

# v1.0.5

- Fixed `correctText` method not working through `toSentence` method, even when enabled.
- Added the `levelUp` option.
- Updated wrongly written README.md.
- Fixed other bugs.
