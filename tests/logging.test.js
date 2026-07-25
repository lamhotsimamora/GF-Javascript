const gf = require("../JS/GF-1.js");

let logs;

beforeAll(() => {
  gf.setRunConsole(true);
});

afterAll(() => {
  gf.setRunConsole(false);
});

beforeEach(() => {
  logs = [];
  jest
    .spyOn(console, "log")
    .mockImplementation((message) => logs.push(message));
  document.body.innerHTML = '<div id="box">content</div>';
});

afterEach(() => {
  console.log.mockRestore();
});

function logged(fragment) {
  return logs.some((message) => message.indexOf(fragment) !== -1);
}

describe("console logging when run_console is enabled", () => {
  it("is toggled through the exported helper", () => {
    expect(gf.getRunConsole()).toBe(true);
  });

  it("reports missing element ids", () => {
    gf._getById();
    expect(logged("_getById -> " + gf._error_message.id)).toBe(true);
  });

  it("reports elements that do not exist", () => {
    gf._getById("nope");
    expect(logged("_getById -> " + gf._error_message.obj)).toBe(true);
  });

  it("reports missing content for _printTo", () => {
    gf._printTo("box");
    expect(logged("_printTo-> " + gf._error_message.content)).toBe(true);
  });

  it("reports invalid callbacks for _onClick", () => {
    gf._onClick("box", "not a function");
    expect(logged("_onClick -> " + gf._error_message.fu)).toBe(true);
  });

  it("reports missing storage keys", () => {
    expect(gf._saveStorage()).toBe(false);
    expect(gf._getStorage()).toBe(false);
    expect(logged("_saveStorage -> " + gf._error_message.key_s)).toBe(true);
    expect(logged("_getStorage -> " + gf._error_message.key_s)).toBe(true);
  });

  it("reports missing cookie keys", () => {
    gf._setCookie();
    gf._getCookie();
    gf._deleteCookie();
    expect(logged("_setCookie -> " + gf._error_message.key_cook)).toBe(true);
    expect(logged("_getCookie -> " + gf._error_message.key_cook)).toBe(true);
    expect(logged("_deleteCookie -> " + gf._error_message.key_cook)).toBe(true);
  });

  it("reports missing urls and callbacks for requests", () => {
    gf._requestGET();
    gf._requestGET("/api");
    gf._loadDoc();
    expect(logged("_requestGET -> " + gf._error_message.url)).toBe(true);
    expect(logged("_requestGET ->" + gf._error_message.clbck_id)).toBe(true);
    expect(logged("_loadDoc -> " + gf._error_message.url)).toBe(true);
  });

  it("reports canvas ids that are missing", () => {
    gf._drawCircle();
    gf._drawText();
    gf._drawLine();
    gf._drawImage();
    gf._clearCanvas();
    expect(logged("_drawCircle->" + gf._error_message.cnvs)).toBe(true);
    expect(logged("_drawText->" + gf._error_message.cnvs)).toBe(true);
    expect(logged("_drawLine->" + gf._error_message.cnvs)).toBe(true);
    expect(logged("_drawImage->" + gf._error_message.cnvs)).toBe(true);
    expect(logged("_clearCanvas->" + gf._error_message.cnvs)).toBe(true);
  });

  it("logs successful helpers", () => {
    gf._randomStr(4);
    gf._randomInt(4);
    gf._encryptInt(12);
    gf._decryptInt("$*");
    expect(logged("_randomStr -> Success Generate Random String")).toBe(true);
    expect(logged("_randomInt -> Success Generate Random Integer")).toBe(true);
    expect(logged("_encryptInt -> Success Encrypt Integer")).toBe(true);
    expect(logged("_decryptInt -> Success Decrypt Integer")).toBe(true);
  });

  it("logs values that cannot be encrypted or decrypted", () => {
    gf._encryptInt("z");
    gf._decryptInt("z");
    expect(logged("Value must be integer only -> z")).toBe(true);
    expect(logged("Key not found Z")).toBe(true);
  });
});

describe("_gData", () => {
  it("reads a data attribute by id", () => {
    document.body.innerHTML = '<div id="box" data-role="panel"></div>';
    expect(new gf._gData("box", "data-role").dataById).toBe("panel");
  });

  it("reads a data attribute by tag name", () => {
    document.body.innerHTML = '<section data-role="tagged"></section>';
    expect(new gf._gData("section", "data-role").dataByTag).toBe("tagged");
  });

  it("writes a data attribute", () => {
    document.body.innerHTML = '<div id="box"></div>';
    new gf._gData("box", "data-role", "written").setData();
    expect(document.getElementById("box").dataset.role).toBe("written");
  });

  it("returns false for unknown elements", () => {
    document.body.innerHTML = "";
    const data = new gf._gData("nope", "data-role", "x");
    expect(data.dataById).toBe(false);
    expect(data.dataByTag).toBe(false);
    expect(data.setData()).toBe(false);
  });
});
