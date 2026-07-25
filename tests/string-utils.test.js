const gf = require("../JS/GF-1.js");

describe("_checkEmail", () => {
  it("accepts valid addresses", () => {
    expect(gf._checkEmail("user@example.com")).toBe(true);
    expect(gf._checkEmail("first.last+tag@sub.domain.co.id")).toBe(true);
  });

  it("rejects invalid addresses", () => {
    expect(gf._checkEmail("user@example")).toBe(false);
    expect(gf._checkEmail("user example.com")).toBe(false);
    expect(gf._checkEmail("@example.com")).toBe(false);
  });

  it("returns undefined when no email is given", () => {
    expect(gf._checkEmail()).toBeUndefined();
  });
});

describe("_isUrl", () => {
  it("accepts http, https and ftp urls", () => {
    expect(gf._isUrl("http://example.com")).toBe(true);
    expect(gf._isUrl("https://example.com/path?a=1")).toBe(true);
    expect(gf._isUrl("ftp://files.example.com/file.txt")).toBe(true);
  });

  it("rejects strings without a supported scheme", () => {
    expect(gf._isUrl("example.com")).toBe(false);
    expect(gf._isUrl("/relative/path")).toBe(false);
  });
});

describe("_escapeHtml", () => {
  it("escapes html entities and flattens newlines", () => {
    expect(gf._escapeHtml('<a href="x">A & B</a>')).toBe(
      "&lt;a href=&quot;x&quot;&gt;A &amp; B&lt;/a&gt;",
    );
    expect(gf._escapeHtml("line1\nline2\r\nline3")).toBe("line1 line2 line3");
  });

  it("returns undefined for non string input", () => {
    expect(gf._escapeHtml(undefined)).toBeUndefined();
    expect(gf._escapeHtml(42)).toBeUndefined();
  });
});

describe("_convertHtmlToAscii", () => {
  it("escapes html when no callback is given", () => {
    expect(gf._convertHtmlToAscii('<b>"a" & b</b>')).toBe(
      "&lt;b&gt;&quot;a&quot; &amp; b&lt;/b&gt;",
    );
  });

  it("returns null for an empty string", () => {
    expect(gf._convertHtmlToAscii("")).toBeNull();
  });

  it("passes the escaped value to a callback", () => {
    const spy = jest.fn();
    gf._convertHtmlToAscii("<i>x</i>", spy);
    expect(spy).toHaveBeenCalledWith("&lt;i&gt;x&lt;/i&gt;");
  });
});

describe("_moneyFormat", () => {
  it("groups digits with commas", () => {
    expect(gf._moneyFormat(1000)).toBe("1,000");
    expect(gf._moneyFormat(1234567)).toBe("1,234,567");
    expect(gf._moneyFormat("999")).toBe("999");
  });
});

describe("_colorFont", () => {
  it("wraps text in a font tag with the default color", () => {
    expect(gf._colorFont("hi")).toBe("<font color='#e74c3c'>hi</font>");
  });

  it("uses the given color", () => {
    expect(gf._colorFont("hi", "#000000")).toBe(
      "<font color='#000000'>hi</font>",
    );
  });
});

describe("_replaceJS", () => {
  it("neutralises script tags and alert calls", () => {
    const out = gf._replaceJS("<script>alert('x');</script>");
    expect(out).not.toContain("<script");
    expect(out).not.toContain("alert");
    expect(out).toContain("ssccrriipptt");
  });

  it("returns undefined for empty input", () => {
    expect(gf._replaceJS("")).toBeUndefined();
    expect(gf._replaceJS()).toBeUndefined();
  });
});

describe("_replaceMaster / _returnMaster", () => {
  it("masks php tags and hashes", () => {
    const masked = gf._replaceMaster("<?php echo 1; # comment");
    expect(masked).toContain("%tag%php%");
    expect(masked).toContain("%HASTAG%");
  });

  it("restores masked php tags and hashes", () => {
    expect(gf._returnMaster("%tag%php% and %HASTAG%")).toBe("<?php and #");
  });

  it("returns undefined for empty input", () => {
    expect(gf._replaceMaster("")).toBeUndefined();
    expect(gf._returnMaster("")).toBeUndefined();
  });
});

describe("_charToDec / _decToChar", () => {
  it("converts a string to char codes and back", () => {
    const codes = gf._charToDec("AB");
    expect(codes).toEqual([65, 66]);
    expect(gf._decToChar(codes)).toEqual(["A", "B"]);
  });

  it("converts a single code point", () => {
    expect(gf._decToChar(65)).toBe("A");
  });

  it("returns null without input", () => {
    expect(gf._charToDec()).toBeNull();
    expect(gf._decToChar()).toBeNull();
  });
});

describe("_randomStr / _randomInt", () => {
  it("generates 10 characters by default", () => {
    expect(gf._randomStr()).toHaveLength(10);
    expect(gf._randomInt()).toHaveLength(10);
  });

  it("respects the requested length and alphabet", () => {
    expect(gf._randomStr(25)).toMatch(/^[a-z0-9]{25}$/);
    expect(gf._randomInt(6)).toMatch(/^[0-9]{6}$/);
  });
});

describe("_encryptInt / _decryptInt", () => {
  it("round trips an integer", () => {
    const encrypted = gf._encryptInt(1234567890);
    expect(encrypted).not.toContain(",");
    expect(encrypted).not.toMatch(/[0-9]/);
    expect(gf._decryptInt(encrypted)).toBe("1234567890");
  });

  it("keeps characters that are not digits untouched", () => {
    expect(gf._encryptInt("a")).toBe("a");
    expect(gf._decryptInt("a")).toBe("A");
  });

  it("returns undefined without a value", () => {
    expect(gf._encryptInt()).toBeUndefined();
    expect(gf._decryptInt()).toBeUndefined();
  });
});
