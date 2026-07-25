const gf = require("../JS/GF-1.js");

beforeEach(() => {
  document.body.innerHTML = `
    <div id="box">content</div>
    <input id="field" name="username" value="  john  " />
    <input id="second" name="username" value="doe" />
    <p class="para">first</p>
    <p class="para">second</p>
  `;
});

describe("_getById", () => {
  it("returns the element", () => {
    expect(gf._getById("box").id).toBe("box");
  });

  it("returns false for an unknown id", () => {
    expect(gf._getById("nope")).toBe(false);
  });

  it("returns undefined without an id", () => {
    expect(gf._getById()).toBeUndefined();
  });

  it("passes the element to a callback", () => {
    const spy = jest.fn();
    gf._getById("box", spy);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].id).toBe("box");
  });
});

describe("_getIdByName / _getNameById", () => {
  it("finds every element sharing a name", () => {
    expect(gf._getIdByName("username")).toHaveLength(2);
  });

  it("reads the name attribute of an element", () => {
    expect(gf._getNameById("field")).toBe("username");
  });

  it("returns undefined for missing arguments or elements", () => {
    expect(gf._getIdByName()).toBeUndefined();
    expect(gf._getNameById()).toBeUndefined();
    expect(gf._getNameById("nope")).toBeUndefined();
  });
});

describe("_printTo / _getContent", () => {
  it("writes html into an element", () => {
    gf._printTo("box", "<b>hello</b>");
    expect(document.getElementById("box").innerHTML).toBe("<b>hello</b>");
    expect(gf._getContent("box")).toBe("<b>hello</b>");
  });

  it("passes the content to a callback", () => {
    const spy = jest.fn();
    gf._getContent("box", spy);
    expect(spy).toHaveBeenCalledWith("content");
  });

  it("guards against missing arguments and unknown elements", () => {
    expect(gf._printTo()).toBeUndefined();
    expect(gf._printTo("box")).toBeUndefined();
    expect(gf._printTo("nope", "x")).toBe(false);
  });
});

describe("_setValue / _getValById / _getValByName / _clear", () => {
  it("sets and reads a trimmed value", () => {
    expect(gf._getValById("field")).toBe("john");
    gf._setValue("field", "mary");
    expect(gf._getValById("field")).toBe("mary");
  });

  it("reads the values of several ids at once", () => {
    expect(gf._getValById(["field", "second"])).toEqual(["john", "doe"]);
  });

  it("reads a value by name and index", () => {
    expect(gf._getValByName("username")).toBe("john");
    expect(gf._getValByName("username", 1)).toBe("doe");
  });

  it("clears the value of an input and the html of a container", () => {
    gf._clear("field");
    expect(document.getElementById("field").value).toBe("");
    gf._clear("box", true);
    expect(document.getElementById("box").innerHTML).toBe("");
  });

  it("guards against missing arguments and unknown elements", () => {
    expect(gf._setValue()).toBeUndefined();
    expect(gf._setValue("nope", "x")).toBe(false);
    expect(gf._getValById()).toBeUndefined();
    expect(gf._getValById("nope")).toBeUndefined();
    expect(gf._clear()).toBeUndefined();
    expect(gf._clear("nope")).toBe(false);
  });
});

describe("visibility helpers", () => {
  it("hides, shows and removes an element", () => {
    gf._hideMe("box");
    expect(document.getElementById("box").style.visibility).toBe("hidden");
    expect(gf._isHidden("box")).toBe(true);

    gf._showMe("box");
    expect(gf._isHidden("box")).toBe(false);

    gf._removeMe("box");
    expect(document.getElementById("box").style.display).toBe("none");
  });

  it("guards against missing arguments", () => {
    expect(gf._hideMe()).toBeUndefined();
    expect(gf._showMe()).toBeUndefined();
    expect(gf._removeMe()).toBeUndefined();
    expect(gf._isHidden()).toBeUndefined();
    expect(gf._isHidden("nope")).toBeUndefined();
  });
});

describe("_focus / _selectText / _required", () => {
  it("focuses an element", () => {
    gf._focus("field");
    expect(document.activeElement.id).toBe("field");
  });

  it("selects the text of an input", () => {
    document.getElementById("field").value = "hello";
    gf._selectText("field");
    expect(document.getElementById("field").selectionEnd).toBe(5);
  });

  it("validates that every required value is filled", () => {
    expect(gf._required(["a", "b"], ["field", "second"])).toBe(true);
  });

  it("focuses the first empty field and returns undefined", () => {
    expect(gf._required(["", "b"], ["field", "second"])).toBeUndefined();
    expect(document.activeElement.id).toBe("field");
  });

  it("returns null on invalid input", () => {
    expect(gf._required()).toBeNull();
    expect(gf._required("a", ["field"])).toBeNull();
    expect(gf._required(["a"], ["field", "second"])).toBeNull();
  });
});

describe("query selector helpers", () => {
  it("returns single and multiple matches", () => {
    expect(gf._qSelector(".para").textContent).toBe("first");
    expect(gf._qSelectorAll(".para")).toHaveLength(2);
    expect(gf._qSelector(".missing")).toBe(false);
  });

  it("writes html through a selector", () => {
    gf._qSelectorHTML("#box", "changed");
    expect(document.getElementById("box").innerHTML).toBe("changed");
  });

  it("sets the background color of one or many elements", () => {
    gf._qSelectorBackgroundCol("#box", "red");
    expect(document.getElementById("box").style.backgroundColor).toBe("red");

    gf._qSelectorBackgroundCol(".para", "blue", "all");
    document.querySelectorAll(".para").forEach((el) => {
      expect(el.style.backgroundColor).toBe("blue");
    });
  });

  it("guards against missing arguments", () => {
    expect(gf._qSelector()).toBeUndefined();
    expect(gf._qSelectorAll()).toBeUndefined();
    expect(gf._qSelectorHTML()).toBeUndefined();
    expect(gf._qSelectorHTML("#box")).toBeUndefined();
    expect(gf._qSelectorBackgroundCol()).toBeUndefined();
  });
});

describe("_textStyle / _removeAttribute / _setImage", () => {
  it("applies an array of text styles", () => {
    gf._textStyle("box", ["italic", "20px", "center", "red", "small-caps"]);
    const style = document.getElementById("box").style;
    expect(style.fontStyle).toBe("italic");
    expect(style.fontSize).toBe("20px");
    expect(style.textAlign).toBe("center");
    expect(style.color).toBe("red");
    expect(style.fontVariant).toBe("small-caps");
  });

  it("removes an attribute", () => {
    gf._removeAttribute("field", "name");
    expect(document.getElementById("field").hasAttribute("name")).toBe(false);
  });

  it("guards against missing arguments", () => {
    expect(gf._textStyle()).toBeUndefined();
    expect(gf._removeAttribute()).toBeUndefined();
    expect(gf._removeAttribute("field")).toBeUndefined();
  });

  it("sets the src of an image", () => {
    document.body.innerHTML += '<img id="pic" />';
    gf._setImage("pic", "photo.png");
    expect(document.getElementById("pic").getAttribute("src")).toContain(
      "photo.png",
    );
  });
});

describe("_getExtensionFile", () => {
  it("reads the lowercased extension of a file input value", () => {
    expect(gf._getExtensionFile({ value: "C:/tmp/Photo.PNG" })).toBe("png");
  });

  it("returns undefined without an element", () => {
    expect(gf._getExtensionFile()).toBeUndefined();
  });
});
