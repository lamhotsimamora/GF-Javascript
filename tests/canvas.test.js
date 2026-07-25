const gf = require("../JS/GF-1.js");

let context;

beforeEach(() => {
  document.body.innerHTML = `
    <canvas id="canvas" width="300" height="150"></canvas>
    <img id="pic" />
  `;
  context = {
    beginPath: jest.fn(),
    arc: jest.fn(),
    stroke: jest.fn(),
    strokeText: jest.fn(),
    moveTo: jest.fn(),
    lineTo: jest.fn(),
    drawImage: jest.fn(),
    clearRect: jest.fn(),
  };
  document.getElementById("canvas").getContext = jest.fn(() => context);
});

describe("_drawCircle", () => {
  it("draws a circle with the given geometry", () => {
    gf._drawCircle("canvas", 10, 20, 5);
    expect(context.beginPath).toHaveBeenCalled();
    expect(context.arc).toHaveBeenCalledWith(10, 20, 5, 0, 2 * Math.PI);
    expect(context.stroke).toHaveBeenCalled();
  });

  it("falls back to the default geometry", () => {
    gf._drawCircle("canvas");
    expect(context.arc).toHaveBeenCalledWith(60, 60, 50, 0, 2 * Math.PI);
  });

  it("returns undefined without a canvas id", () => {
    expect(gf._drawCircle()).toBeUndefined();
  });
});

describe("_drawText", () => {
  it("uses the given font and position", () => {
    gf._drawText("canvas", "hi", "12px Arial", 5, 6);
    expect(context.font).toBe("12px Arial");
    expect(context.strokeText).toHaveBeenCalledWith("hi", 5, 6);
  });

  it("falls back to the default text, font and position", () => {
    gf._drawText("canvas");
    expect(context.font).toBe("30px Arial");
    expect(context.strokeText).toHaveBeenCalledWith("Hello World", 30, 30);
  });

  it("returns undefined without a canvas id", () => {
    expect(gf._drawText()).toBeUndefined();
  });
});

describe("_drawLine", () => {
  it("draws a line between two points", () => {
    gf._drawLine("canvas", 100, 120, 10, 20);
    expect(context.moveTo).toHaveBeenCalledWith(10, 20);
    expect(context.lineTo).toHaveBeenCalledWith(100, 120);
    expect(context.stroke).toHaveBeenCalled();
  });

  it("falls back to the default coordinates", () => {
    gf._drawLine("canvas");
    expect(context.moveTo).toHaveBeenCalledWith(0, 0);
    expect(context.lineTo).toHaveBeenCalledWith(200, 200);
  });

  it("returns undefined without a canvas id", () => {
    expect(gf._drawLine()).toBeUndefined();
  });
});

describe("_drawImage", () => {
  it("draws an image element at the given offset", () => {
    gf._drawImage("canvas", "pic", 5, 7);
    expect(context.drawImage).toHaveBeenCalledWith(
      document.getElementById("pic"),
      5,
      7,
    );
  });

  it("falls back to a 10/10 offset", () => {
    gf._drawImage("canvas", "pic");
    expect(context.drawImage).toHaveBeenCalledWith(
      document.getElementById("pic"),
      10,
      10,
    );
  });

  it("returns undefined without a canvas or image id", () => {
    expect(gf._drawImage()).toBeUndefined();
    expect(gf._drawImage("canvas")).toBeUndefined();
  });
});

describe("_clearCanvas", () => {
  it("clears the whole canvas", () => {
    gf._clearCanvas("canvas");
    expect(context.clearRect).toHaveBeenCalledWith(0, 0, 300, 150);
  });

  it("returns undefined without a canvas id", () => {
    expect(gf._clearCanvas()).toBeUndefined();
  });
});
