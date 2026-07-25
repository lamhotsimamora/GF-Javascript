const gf = require("../JS/GF-1.js");

beforeEach(() => {
  document.body.innerHTML = `
    <button id="btn">Save</button>
    <input id="field" value="typed" />
    <div id="out"></div>
  `;
});

function fire(id, type, init) {
  document
    .getElementById(id)
    .dispatchEvent(new window.Event(type, { bubbles: true, ...init }));
}

describe("_onClick / _onDClick", () => {
  it("passes the inner html of an element to the callback", () => {
    const spy = jest.fn();
    gf._onClick("btn", spy);
    document.getElementById("btn").click();
    expect(spy).toHaveBeenCalledWith("Save", document.getElementById("btn"));
  });

  it("passes the value when the element has no inner html", () => {
    const spy = jest.fn();
    gf._onClick("field", spy);
    document.getElementById("field").onclick();
    expect(spy).toHaveBeenCalledWith("typed", document.getElementById("field"));
  });

  it("registers a double click handler", () => {
    const spy = jest.fn();
    gf._onDClick("btn", spy);
    fire("btn", "dblclick");
    expect(spy).toHaveBeenCalledWith("Save", document.getElementById("btn"));
  });

  it("guards against missing ids, callbacks and elements", () => {
    expect(gf._onClick()).toBeUndefined();
    expect(gf._onClick("btn")).toBeUndefined();
    expect(gf._onClick("btn", "not a function")).toBeUndefined();
    expect(gf._onClick("nope", () => {})).toBeUndefined();
  });
});

describe("keyboard events", () => {
  it("registers keyup and keydown listeners", () => {
    const up = jest.fn();
    const down = jest.fn();
    gf._onKeyUp("field", up);
    gf._onKeyDown("field", down);
    fire("field", "keyup");
    fire("field", "keydown");
    expect(up).toHaveBeenCalled();
    expect(down).toHaveBeenCalled();
  });

  it("registers a keypress listener", () => {
    const press = jest.fn();
    gf._onKeyPress("field", press);
    fire("field", "keypress");
    expect(press).toHaveBeenCalled();
  });

  it("mirrors typed text into another element", () => {
    gf._onKeyUpToText("field", "out");
    fire("field", "keyup");
    expect(document.getElementById("out").innerHTML).toBe("typed");
  });

  it("calls a custom callback with the target id and value", () => {
    const spy = jest.fn();
    gf._onKeyUpToText("field", "out", spy);
    fire("field", "keyup");
    expect(spy).toHaveBeenCalledWith("out", "typed");
  });

  it("runs the arrow callbacks for their key codes", () => {
    const left = jest.fn();
    const right = jest.fn();
    const up = jest.fn();
    const down = jest.fn();
    gf._keyArrow(left, right, up, down);
    [37, 39, 38, 40].forEach((keyCode) => {
      document.dispatchEvent(new window.KeyboardEvent("keydown", { keyCode }));
    });
    expect(left).toHaveBeenCalledTimes(1);
    expect(right).toHaveBeenCalledTimes(1);
    expect(up).toHaveBeenCalledTimes(1);
    expect(down).toHaveBeenCalledTimes(1);
  });

  it("runs a custom key callback and defaults to the space bar", () => {
    const space = jest.fn();
    const enter = jest.fn();
    gf._keyCustom(space);
    gf._keyCustom(enter, gf._keyCode.enter);
    document.dispatchEvent(
      new window.KeyboardEvent("keydown", { keyCode: 32 }),
    );
    document.dispatchEvent(
      new window.KeyboardEvent("keydown", { keyCode: 13 }),
    );
    expect(space).toHaveBeenCalledTimes(1);
    expect(enter).toHaveBeenCalledTimes(1);
  });

  it("returns false when the custom key callback is not a function", () => {
    expect(gf._keyCustom("nope", 13)).toBe(false);
  });
});

describe("mouse, focus and change events", () => {
  it("registers change handlers", () => {
    const spy = jest.fn();
    gf._onChange("field", spy);
    fire("field", "change");
    expect(spy).toHaveBeenCalled();
  });

  it("registers focus, mouse down, over and out handlers", () => {
    const focus = jest.fn();
    const down = jest.fn();
    const over = jest.fn();
    const out = jest.fn();
    gf._onFocus("btn", focus);
    gf._onMouseDown("btn", down);
    gf._onMouseOver("btn", over);
    gf._onMouseOut("btn", out);
    ["focus", "mousedown", "mouseover", "mouseout"].forEach((type) =>
      fire("btn", type),
    );
    expect(focus).toHaveBeenCalledWith("Save", document.getElementById("btn"));
    expect(down).toHaveBeenCalledWith("Save", document.getElementById("btn"));
    expect(over).toHaveBeenCalledWith("Save", document.getElementById("btn"));
    expect(out).toHaveBeenCalledWith("Save", document.getElementById("btn"));
  });

  it("registers load, pageshow, drag and drop handlers", () => {
    const load = jest.fn();
    const show = jest.fn();
    const drag = jest.fn();
    const drop = jest.fn();
    gf._onLoad("out", load);
    gf._onPageShow("out", show);
    gf._onDrag("out", drag);
    gf._onDrop("out", drop);
    const out = document.getElementById("out");
    out.onload();
    out.onpageshow();
    out.ondrag();
    out.ondrop();
    expect(load).toHaveBeenCalled();
    expect(show).toHaveBeenCalled();
    expect(drag).toHaveBeenCalled();
    expect(drop).toHaveBeenCalled();
  });

  it("returns false for unknown elements", () => {
    const spy = jest.fn();
    expect(gf._onChange("nope", spy)).toBe(false);
    expect(gf._onLoad("nope", spy)).toBe(false);
    expect(gf._onPageShow("nope", spy)).toBe(false);
    expect(gf._onDrag("nope", spy)).toBe(false);
    expect(gf._onDrop("nope", spy)).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it("prevents the default action of a drag over event", () => {
    const event = { preventDefault: jest.fn() };
    gf._allowDrop(event);
    expect(event.preventDefault).toHaveBeenCalled();
    expect(gf._allowDrop()).toBeUndefined();
  });

  it("registers a window resize handler", () => {
    const spy = jest.fn();
    gf._onResize(spy);
    window.dispatchEvent(new window.Event("resize"));
    expect(spy).toHaveBeenCalled();
  });

  it("disables the context menu after the first body click", () => {
    const spy = jest.fn();
    gf._rightClick(spy);
    document.body.onclick();
    expect(window.oncontextmenu()).toBe(false);
    expect(spy).toHaveBeenCalled();
  });
});
