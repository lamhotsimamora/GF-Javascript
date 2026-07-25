const gf = require("../JS/GF-1.js");

describe("cookies", () => {
  beforeEach(() => {
    document.cookie
      .split(";")
      .filter((c) => c.trim())
      .forEach((c) => gf._deleteCookie(c.split("=")[0].trim()));
  });

  it("stores and reads a cookie", () => {
    gf._setCookie("token", "abc123");
    expect(gf._getCookie("token")).toBe("abc123");
    expect(gf._getAllCookie()).toContain("token=abc123");
  });

  it("accepts a custom expiry in days", () => {
    gf._setCookie("session", "xyz", 1);
    expect(gf._getCookie("session")).toBe("xyz");
  });

  it("deletes a cookie", () => {
    gf._setCookie("temp", "1");
    gf._deleteCookie("temp");
    expect(gf._getCookie("temp")).toBe(false);
  });

  it("returns false when the first cookie is not the requested one", () => {
    gf._setCookie("first", "1");
    expect(gf._getCookie("missing")).toBe(false);
  });

  it("guards against a missing cookie name", () => {
    expect(gf._setCookie()).toBeUndefined();
    expect(gf._getCookie()).toBeUndefined();
    expect(gf._deleteCookie()).toBeUndefined();
  });
});

describe("local storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves a key/value pair", () => {
    expect(gf._saveStorage("page", "home")).toBe(true);
    expect(gf._getStorage("page")).toBe("home");
  });

  it("uses the key as value when no value is given", () => {
    expect(gf._saveStorage("solo")).toBe(true);
    expect(gf._getStorage("solo")).toBe("solo");
  });

  it("saves the known fields of a session object with a suffix", () => {
    gf._saveStorage(
      { id: 7, status: "active", token: "tk", ip: "127.0.0.1", key: "k" },
      "_user",
    );
    expect(localStorage.getItem("id_user")).toBe("7");
    expect(localStorage.getItem("status_user")).toBe("active");
    expect(localStorage.getItem("token_user")).toBe("tk");
    expect(localStorage.getItem("ip_user")).toBe("127.0.0.1");
    expect(localStorage.getItem("key_user")).toBe("k");
  });

  it("returns null for an unknown key", () => {
    expect(gf._getStorage("unknown")).toBeNull();
  });

  it("returns false when no key is given", () => {
    expect(gf._saveStorage()).toBe(false);
    expect(gf._getStorage()).toBe(false);
  });
});
