const gf = require("../JS/GF-1.js");

beforeEach(() => {
  document.body.innerHTML = `
    <div id="target">target</div>
    <input id="file" type="file" />
    <img id="preview" />
  `;
});

describe("_detectBrowser", () => {
  afterEach(() => {
    delete window.chrome;
    delete window.opera;
  });

  it("detects chrome", () => {
    window.chrome = { webstore: {} };
    expect(gf._detectBrowser()).toBe("Chrome");
  });

  it("detects opera", () => {
    window.opera = {};
    expect(gf._detectBrowser()).toBe("Opera");
  });

  it("falls back to the user agent heuristics of the host browser", () => {
    // jsdom matches the /constructor/i test used for Safari detection.
    expect(gf._detectBrowser()).toBe("Safari");
  });
});

describe("_docWrite", () => {
  it("writes into the document", () => {
    const spy = jest.spyOn(document, "write").mockImplementation(() => {});
    gf._docWrite("<p>x</p>");
    expect(spy).toHaveBeenCalledWith("<p>x</p>");
    spy.mockRestore();
  });

  it("returns undefined without content", () => {
    expect(gf._docWrite()).toBeUndefined();
  });
});

describe("_openUrl / _refresh", () => {
  let assigned;

  beforeEach(() => {
    assigned = [];
    delete window.location;
    window.location = {
      get href() {
        return assigned[assigned.length - 1];
      },
      set href(value) {
        assigned.push(value);
      },
    };
  });

  it("navigates to a valid url", () => {
    gf._openUrl("https://example.com");
    expect(assigned).toEqual(["https://example.com"]);
  });

  it("ignores an invalid or missing url", () => {
    gf._openUrl("example");
    gf._openUrl();
    expect(assigned).toEqual([]);
  });

  it("reloads the current page when no url is given", () => {
    gf._refresh();
    gf._refresh("/other.html");
    expect(assigned).toEqual(["", "/other.html"]);
  });
});

describe("_getLocation", () => {
  const coords = { coords: { latitude: 1, longitude: 2 } };

  beforeEach(() => {
    navigator.geolocation = {
      watchPosition: jest.fn((success) => success(coords)),
    };
  });

  it("passes the position to a callback", () => {
    const spy = jest.fn();
    gf._getLocation(spy);
    expect(spy).toHaveBeenCalledWith(coords);
  });

  it("prints the position into an element", () => {
    gf._getLocation(false, "target");
    expect(document.getElementById("target").innerHTML).toBe(
      "Latitude : 1, Longitude : 2",
    );
  });

  it("alerts the position when no target is given", () => {
    window.alert = jest.fn();
    gf._getLocation();
    expect(window.alert).toHaveBeenCalledWith("Latitude : 1, Longitude : 2");
  });

  it("does nothing when the callback is not a function", () => {
    gf._getLocation("not a function");
    expect(navigator.geolocation.watchPosition).not.toHaveBeenCalled();
  });
});

describe("_newForm / _print", () => {
  let popup;

  beforeEach(() => {
    popup = {
      document: { write: jest.fn(), close: jest.fn() },
      focus: jest.fn(),
      print: jest.fn(),
      close: jest.fn(),
    };
    window.open = jest.fn(() => popup);
  });

  it("writes html into a new popup window", () => {
    expect(gf._newForm("<p>form</p>")).toBe(popup);
    expect(window.open).toHaveBeenCalledWith("", "", "width=500,height=500");
    expect(popup.document.write).toHaveBeenCalledWith("<p>form</p>");
    expect(popup.focus).toHaveBeenCalled();
  });

  it("opens a url in a sized popup window", () => {
    gf._newForm("<p>form</p>", "https://example.com", 300, 200);
    expect(window.open).toHaveBeenCalledWith(
      "https://example.com",
      "",
      "width=300,height=200",
    );
  });

  it("ignores an invalid url and missing content", () => {
    expect(gf._newForm("<p>form</p>", "example")).toBeUndefined();
    expect(gf._newForm()).toBeUndefined();
  });

  it("prints the content of an element", () => {
    expect(gf._print("target")).toBe(true);
    const written = popup.document.write.mock.calls.map((c) => c[0]).join("");
    expect(written).toContain("target");
    expect(popup.print).toHaveBeenCalled();
    expect(popup.close).toHaveBeenCalled();
  });

  it("prints the whole body when no element is given", () => {
    gf._print(undefined, 100, 200);
    expect(window.open).toHaveBeenCalledWith(
      "",
      "PRINT",
      "height=200,width=100",
    );
  });
});

describe("_previewImage", () => {
  it("renders the selected file into an image tag", () => {
    const listeners = {};
    window.FileReader = class {
      readAsDataURL() {
        this.onload({ target: { result: "data:image/png;base64,AAA" } });
      }
    };
    const input = document.getElementById("file");
    Object.defineProperty(input, "files", { value: ["fake-file"] });
    gf._previewImage("file", "preview");
    input.onchange();
    expect(document.getElementById("preview").getAttribute("src")).toBe(
      "data:image/png;base64,AAA",
    );
    expect(listeners).toEqual({});
  });

  it("does nothing for an unknown input", () => {
    expect(gf._previewImage("nope", "preview")).toBeUndefined();
  });
});

describe("scroll helpers", () => {
  it("reports the current vertical offset", () => {
    expect(gf._cYposition()).toBe(0);
    window.pageYOffset = 120;
    expect(gf._cYposition()).toBe(120);
    window.pageYOffset = 0;
  });

  it("sums the offsets up to the body", () => {
    expect(gf._elmPosition("target")).toBe(0);
  });

  it("jumps straight to short distances", () => {
    const spy = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
    gf._scroll("target");
    expect(spy).toHaveBeenCalledWith(0, 0);
    spy.mockRestore();
  });
});
