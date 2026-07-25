const gf = require("../JS/GF-1.js");

beforeEach(() => {
  document.body.innerHTML = `
    <ul id="list"></ul>
    <table id="table"></table>
    <select id="select"></select>
  `;
});

describe("_addList", () => {
  it("appends a single item with the default class", () => {
    document.getElementById("list").innerHTML = "<span>x</span>";
    gf._addList("list", undefined, "apple");
    const html = document.getElementById("list").innerHTML;
    expect(html).toContain("<span>x</span>");
    expect(html).toContain("list-group");
    expect(html).toContain("apple");
  });

  it("replaces the content when a type is given", () => {
    document.getElementById("list").innerHTML = "<span>x</span>";
    gf._addList("list", "my-class", "apple", "replace");
    const html = document.getElementById("list").innerHTML;
    expect(html).not.toContain("<span>x</span>");
    expect(html).toContain("my-class");
  });

  it("renders one entry per array item", () => {
    gf._addList("list", "c", ["a", "b", "c"], "replace");
    expect(document.querySelectorAll("#list li")).toHaveLength(3);
  });

  it("guards against missing arguments", () => {
    expect(gf._addList()).toBeUndefined();
    expect(gf._addList("list")).toBeUndefined();
  });
});

describe("_addItemTable", () => {
  it("appends a row per call and increments the row id", () => {
    document.getElementById("table").innerHTML = "<tr><td>head</td></tr>";
    const before = gf._getLastIncrement();
    gf._addItemTable("table", ["a", "b"]);
    expect(document.querySelectorAll("#table tr")).toHaveLength(2);
    expect(document.querySelectorAll("#table td")).toHaveLength(3);
    expect(gf._getLastIncrement()).toBe(before + 1);
  });

  it("replaces the rows when a type is given", () => {
    document.getElementById("table").innerHTML = "<tr><td>head</td></tr>";
    gf._addItemTable("table", ["a", "b"], "replace");
    expect(document.querySelectorAll("#table tr")).toHaveLength(1);
    expect(document.querySelectorAll("#table td")).toHaveLength(2);
  });

  it("guards against missing arguments", () => {
    expect(gf._addItemTable()).toBeUndefined();
    expect(gf._addItemTable("table")).toBeUndefined();
  });
});

describe("_addOption / _getOption", () => {
  it("adds a single option using the value as label", () => {
    gf._addOption("select", "id-1");
    const option = document.querySelector("#select option");
    expect(option.value).toBe("id-1");
    expect(option.textContent).toBe("id-1");
  });

  it("adds a single option with a separate label", () => {
    gf._addOption("select", "id-1", "First");
    expect(document.querySelector("#select option").textContent).toBe("First");
  });

  it("adds one option per value of an array", () => {
    gf._addOption("select", ["a", "b"]);
    expect(document.querySelectorAll("#select option")).toHaveLength(2);
  });

  it("pairs an array of values with an array of labels", () => {
    gf._addOption("select", ["a", "b"], ["Alpha", "Beta"]);
    const options = document.querySelectorAll("#select option");
    expect(options[0].value).toBe("a");
    expect(options[0].textContent).toBe("Alpha");
    expect(options[1].textContent).toBe("Beta");
  });

  it("reads the selected value and label", () => {
    gf._addOption("select", ["a", "b"], ["Alpha", "Beta"]);
    const select = document.getElementById("select");
    select.selectedIndex = 1;
    expect(gf._getOption("select")).toBe("b");
    expect(gf._getOption("select", "text")).toBe("Beta");
  });

  it("guards against missing arguments and unknown elements", () => {
    expect(gf._addOption()).toBeUndefined();
    expect(gf._addOption("nope", "a")).toBeUndefined();
    expect(gf._getOption()).toBeUndefined();
    expect(gf._getOption("nope")).toBeUndefined();
  });
});
