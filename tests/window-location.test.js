const gf = require("../JS/GF-1.js");

beforeEach(() => {
  document.title = "GF Javascript";
  document.body.innerHTML = `
    <a href="#one">one</a>
    <a href="#two">two</a>
    <img src="a.png" />
    <form></form>
    <div id="out"></div>
  `;
});

describe("document helpers", () => {
  it("reads and writes the page title", () => {
    expect(gf._getTitle()).toBe("GF Javascript");
    gf._setTitle("New Title");
    expect(document.title).toBe("New Title");
    expect(gf._setTitle()).toBeUndefined();
  });

  it("counts images, links and forms", () => {
    expect(gf._countImage()).toBe(1);
    expect(gf._countLink()).toBe(2);
    expect(gf._countForm()).toBe(1);
  });

  it("reports host, domain and base url", () => {
    expect(gf._getHost()).toBe("http://localhost/");
    expect(gf._getDomain()).toBe(document.domain);
    expect(gf._baseUrl()).toBe("http://localhost/index.html");
  });

  it("replaces the body content", () => {
    expect(gf._writeBody("<p>new</p>")).toBe("<p>new</p>");
    expect(document.body.innerHTML).toBe("<p>new</p>");
    expect(gf._writeBody()).toBeUndefined();
  });
});

describe("_GET", () => {
  it("reads a query string parameter", () => {
    window.history.pushState({}, "", "/index.html?name=john+doe&page=2");
    expect(gf._GET("name")).toBe("john doe");
    expect(gf._GET("page")).toBe("2");
  });

  it("returns false for unknown or missing parameters", () => {
    window.history.pushState({}, "", "/index.html?name=john");
    expect(gf._GET("missing")).toBe(false);
    expect(gf._GET()).toBe(false);
  });
});

describe("_putUrl", () => {
  it("pushes a new url into the history", () => {
    gf._putUrl({}, "Title", "/pushed.html");
    expect(window.location.pathname).toBe("/pushed.html");
  });

  it("keeps the current url when no url is given", () => {
    const before = window.location.pathname;
    gf._putUrl();
    expect(window.location.pathname).toBe(before);
  });
});

describe("_myUrl", () => {
  it("returns the first path segment on localhost", () => {
    window.history.pushState({}, "", "/app/page.html");
    expect(gf._myUrl()).toBe("http://localhost/app/");
  });
});

describe("_writeAlert / _animation", () => {
  it("renders a bootstrap style alert", () => {
    gf._writeAlert("out", "Saved", "success", "Well done");
    const html = document.getElementById("out").innerHTML;
    expect(html).toContain("alert-success");
    expect(html).toContain("<strong>Well done</strong>");
    expect(html).toContain("Saved");
  });

  it("does nothing without an element", () => {
    expect(gf._writeAlert()).toBeUndefined();
    expect(gf._writeAlert("nope", "Saved", "success")).toBeUndefined();
  });

  it("renders the named spinner animations", () => {
    gf._animation("out", "Loading", "refresh");
    expect(document.getElementById("out").innerHTML).toContain("fa-refresh");
    gf._animation("out", "Loading", "circle");
    expect(document.getElementById("out").innerHTML).toContain(
      "fa-circle-o-notch",
    );
    gf._animation("out", "Loading");
    expect(document.getElementById("out").innerHTML).toContain("fa-spinner");
    expect(document.getElementById("out").innerHTML).toContain("Loading");
  });

  it("returns undefined without an element id", () => {
    expect(gf._animation()).toBeUndefined();
  });
});

describe("_confirm", () => {
  afterEach(() => {
    delete window.confirm;
  });

  it("runs the yes callback when confirmed", () => {
    window.confirm = jest.fn(() => true);
    const yes = jest.fn();
    const no = jest.fn();
    gf._confirm("Delete?", yes, no);
    expect(yes).toHaveBeenCalled();
    expect(no).not.toHaveBeenCalled();
  });

  it("runs the no callback when cancelled", () => {
    window.confirm = jest.fn(() => false);
    const yes = jest.fn();
    const no = jest.fn();
    gf._confirm("Delete?", yes, no);
    expect(no).toHaveBeenCalled();
    expect(yes).not.toHaveBeenCalled();
  });

  it("guards against missing arguments", () => {
    window.confirm = jest.fn(() => true);
    expect(gf._confirm()).toBeUndefined();
    expect(gf._confirm("Delete?")).toBeUndefined();
    expect(window.confirm).not.toHaveBeenCalled();
  });
});

describe("_newTab / _newIframe", () => {
  it("opens a valid url in a new tab", () => {
    window.open = jest.fn(() => "window");
    expect(gf._newTab("https://example.com")).toBe("window");
    expect(window.open).toHaveBeenCalledWith("https://example.com");
  });

  it("ignores invalid or missing urls", () => {
    window.open = jest.fn();
    expect(gf._newTab("not a url")).toBeUndefined();
    expect(gf._newTab()).toBeUndefined();
    expect(window.open).not.toHaveBeenCalled();
  });

  it("renders an iframe inside an element", () => {
    expect(gf._newIframe("https://example.com", 100, 200, "out")).toBe(
      "iframe1",
    );
    const iframe = document.querySelector("#out iframe");
    expect(iframe.getAttribute("src")).toBe("https://example.com");
    expect(iframe.getAttribute("height")).toBe("100");
    expect(iframe.getAttribute("width")).toBe("200");
  });

  it("rejects a missing or invalid source", () => {
    expect(gf._newIframe()).toBeUndefined();
    expect(gf._newIframe("not a url", 100, 200, "out")).toBeUndefined();
  });
});

describe("_writeLog", () => {
  it("logs with a colour depending on the type", () => {
    const spy = jest.spyOn(console, "log").mockImplementation(() => {});
    gf._writeLog("error message");
    gf._writeLog("success message", false);
    gf._writeLog("custom message", "#000000");
    expect(spy).toHaveBeenNthCalledWith(
      1,
      "%c error message",
      "background: #ffffff; color: #e74c3c",
    );
    expect(spy).toHaveBeenNthCalledWith(
      2,
      "%c success message",
      "background: #ffffff; color: #2ecc71",
    );
    expect(spy).toHaveBeenNthCalledWith(
      3,
      "%c custom message",
      "background: #ffffff; color: #000000",
    );
    spy.mockRestore();
  });
});
