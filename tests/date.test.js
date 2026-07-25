const gf = require("../JS/GF-1.js");

const now = new Date();

describe("_getYear / _getMonth / _getDay", () => {
  it("reports the current date parts", () => {
    expect(gf._getYear()).toBe(now.getFullYear());
    expect(gf._getMonth()).toBe(now.getMonth());
    expect(gf._getDay()).toBe(now.getDay());
  });
});

describe("_getDate", () => {
  it("uses a slash separator by default", () => {
    expect(gf._getDate()).toBe(
      `${now.getFullYear()}/${now.getMonth()}/${now.getDay()}`,
    );
  });

  it("accepts a custom separator", () => {
    expect(gf._getDate("-")).toBe(
      `${now.getFullYear()}-${now.getMonth()}-${now.getDay()}`,
    );
  });
});

describe("_getDayName", () => {
  it("returns english and indonesian names for an explicit index", () => {
    expect(gf._getDayName("eng", 0)).toBe("Sunday");
    expect(gf._getDayName("eng", 6)).toBe("Saturday");
    expect(gf._getDayName("ind", 1)).toBe("Senin");
  });

  it("falls back to indonesian for an unknown language", () => {
    expect(gf._getDayName("fr", 2)).toBe("Selasa");
  });

  it("defaults to today when no index is given", () => {
    const eng = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    expect(gf._getDayName("eng")).toBe(eng[now.getDay()]);
  });
});

describe("_getMonthName", () => {
  it("returns english and indonesian month names", () => {
    expect(gf._getMonthName("eng", 0)).toBe("January");
    expect(gf._getMonthName("eng", 11)).toBe("December");
    expect(gf._getMonthName("ind", 2)).toBe("Maret");
  });

  it("defaults to the current month", () => {
    expect(typeof gf._getMonthName("eng")).toBe("string");
  });
});

describe("_getTime", () => {
  it("returns a locale time string", () => {
    expect(gf._getTime()).toMatch(/\d{1,2}:\d{2}:\d{2}/);
  });
});
