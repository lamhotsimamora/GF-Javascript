const gf = require("../JS/GF-1.js");

describe("_isFunction", () => {
  it("recognises function declarations and expressions", () => {
    expect(gf._isFunction(function () {})).toBe(true);
    expect(gf._isFunction(gf._isArray)).toBe(true);
  });

  it("rejects non functions", () => {
    expect(gf._isFunction("function")).toBe(false);
    expect(gf._isFunction({})).toBe(false);
    expect(gf._isFunction([])).toBe(false);
    expect(gf._isFunction(undefined)).toBe(undefined);
  });
});

describe("_isArray", () => {
  it("returns true only for arrays", () => {
    expect(gf._isArray([])).toBe(true);
    expect(gf._isArray([1, 2, 3])).toBe(true);
    expect(gf._isArray("abc")).toBe(false);
    expect(gf._isArray({ 0: "a", length: 1 })).toBe(false);
    expect(gf._isArray(null)).toBeUndefined();
  });
});

describe("_isUndefined", () => {
  it("distinguishes undefined from other falsy values", () => {
    expect(gf._isUndefined(undefined)).toBe(true);
    expect(gf._isUndefined(null)).toBe(false);
    expect(gf._isUndefined(0)).toBe(false);
    expect(gf._isUndefined("")).toBe(false);
  });
});

describe("_vardump", () => {
  it("returns the type name of a defined value", () => {
    expect(gf._vardump("text")).toBe("string");
    expect(gf._vardump(12)).toBe("number");
    expect(gf._vardump([])).toBe("object");
    expect(gf._vardump(function () {})).toBe("function");
  });

  it("returns undefined for undefined input", () => {
    expect(gf._vardump(undefined)).toBeUndefined();
  });
});

describe("_cleanArray", () => {
  it("removes the requested values from an array", () => {
    expect(gf._cleanArray(["a", "b", "c", "d"], "b")).toEqual(["a", "c", "d"]);
    expect(gf._cleanArray(["a", "b", "c", "d"], "b", "d")).toEqual(["a", "c"]);
  });

  it("removes up to three different values", () => {
    expect(gf._cleanArray(["a", "b", "c", "d", "e"], "a", "c", "e")).toEqual([
      "b",
      "d",
    ]);
  });

  it("returns false when the input is not an array", () => {
    expect(gf._cleanArray("a,b,c", "b")).toBe(false);
  });

  it("returns false when no array is given at all", () => {
    expect(gf._cleanArray()).toBe(false);
  });
});

describe("_getLastIncrement", () => {
  it("exposes the internal increment counter", () => {
    expect(typeof gf._getLastIncrement()).toBe("number");
  });
});
