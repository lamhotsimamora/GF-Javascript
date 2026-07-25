/**
 * Jest transformer for JS/GF-1.js.
 *
 * The library is a plain browser script: every function is declared at the top
 * level of the file and is never exported. When Jest requires the file those
 * declarations live in the CommonJS module scope, so an epilogue is appended
 * that re-exports each declaration, making the whole library testable without
 * touching the shipped source.
 */
const crypto = require("crypto");
const fs = require("fs");

const babelJest = require("babel-jest").default;

const SELF_HASH = crypto
  .createHash("md5")
  .update(fs.readFileSync(__filename))
  .digest("hex");

const babelTransformer = babelJest.createTransformer({});

const FUNCTION_DECLARATION = /function\s+(_[A-Za-z0-9_]*)\s*\(/g;

const CONSTANTS = [
  "_gData",
  "_error_message",
  "_componentHTML",
  "_ajaxSetup",
  "_keyCode",
  "flat_ui_color",
  "_da",
  "_dh",
];

function buildEpilogue(src) {
  const names = [
    ...new Set([...src.matchAll(FUNCTION_DECLARATION)].map((m) => m[1])),
  ];
  return `\n;module.exports = {
  ${names.concat(CONSTANTS).join(",\n  ")},
  setRunConsole: function (value) { run_console = value; },
  getRunConsole: function () { return run_console; }
};\n`;
}

module.exports = {
  // Delegating to babel-jest keeps Istanbul instrumentation, so the library
  // still shows up in the coverage report.
  canInstrument: true,
  process(sourceText, sourcePath, options) {
    return babelTransformer.process(
      sourceText + buildEpilogue(sourceText),
      sourcePath,
      options,
    );
  },
  getCacheKey(sourceText, sourcePath, options) {
    return crypto
      .createHash("md5")
      .update(SELF_HASH)
      .update(sourcePath)
      .update(sourceText)
      .update(options.instrument ? "instrumented" : "plain")
      .update(options.configString || "")
      .digest("hex");
  },
};
