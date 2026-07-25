const gf = require("../JS/GF-1.js");

let requests;

class FakeXHR {
  constructor() {
    this.readyState = 0;
    this.status = 0;
    this.responseText = "";
    this.headers = {};
    requests.push(this);
  }

  open(method, url) {
    this.method = method;
    this.url = url;
  }

  setRequestHeader(key, value) {
    this.headers[key] = value;
  }

  send(body) {
    this.body = body;
  }

  respond(status, responseText, readyState = 4) {
    this.status = status;
    this.responseText = responseText;
    this.readyState = readyState;
    this.onreadystatechange();
  }
}

beforeEach(() => {
  requests = [];
  window.XMLHttpRequest = FakeXHR;
  document.body.innerHTML = '<div id="out"></div>';
});

describe("_requestGET / _loadDoc", () => {
  it("issues a GET request with the default content type header", () => {
    gf._requestGET("/api/users", jest.fn());
    expect(requests[0].method).toBe("GET");
    expect(requests[0].url).toBe("/api/users");
    expect(requests[0].headers["Content-Type"]).toBe(
      "application/x-www-form-urlencoded",
    );
  });

  it("accepts a custom header", () => {
    gf._requestGET("/api/users", jest.fn(), "Accept", "application/json");
    expect(requests[0].headers["Accept"]).toBe("application/json");
  });

  it("passes the response to the callback on 200", () => {
    const spy = jest.fn();
    gf._requestGET("/api/users", spy);
    requests[0].respond(200, "payload");
    expect(spy).toHaveBeenCalledWith("payload", 200, 4);
  });

  it("passes the status to the callback on 404", () => {
    const spy = jest.fn();
    gf._requestGET("/missing", spy);
    requests[0].respond(404, "");
    expect(spy).toHaveBeenCalledWith(404);
  });

  it("prints the response into an element when no callback is given", () => {
    gf._loadDoc("/page.html", "out");
    requests[0].respond(200, "<p>hi</p>");
    expect(document.getElementById("out").innerHTML).toBe("<p>hi</p>");
  });

  it("guards against a missing url or callback", () => {
    expect(gf._requestGET()).toBeUndefined();
    expect(gf._requestGET("/api")).toBeUndefined();
    expect(gf._loadDoc()).toBeUndefined();
    expect(gf._loadDoc("/api")).toBeUndefined();
    expect(requests).toHaveLength(0);
  });
});

describe("_requestPOST", () => {
  it("sends the payload and reports the response", () => {
    const spy = jest.fn();
    gf._requestPOST("/api/users", "name=john", spy);
    expect(requests[0].method).toBe("POST");
    expect(requests[0].body).toBe("name=john");
    requests[0].respond(200, "created");
    expect(spy).toHaveBeenCalledWith("created", 200, 4);
  });

  it("guards against missing arguments", () => {
    expect(gf._requestPOST()).toBeUndefined();
    expect(requests).toHaveLength(0);
  });
});

describe("_requestPUT / _requestDELETE", () => {
  it("uses the matching http verbs", () => {
    gf._requestPUT("/api/users/1", jest.fn());
    gf._requestDELETE("/api/users/1", jest.fn());
    expect(requests[0].method).toBe("PUT");
    expect(requests[1].method).toBe("DELETE");
  });

  it("passes responses to their callbacks", () => {
    const put = jest.fn();
    const del = jest.fn();
    gf._requestPUT("/api/users/1", put);
    gf._requestDELETE("/api/users/1", del);
    requests[0].respond(200, "updated");
    requests[1].respond(200, "deleted");
    expect(put).toHaveBeenCalledWith("updated", 200, 4);
    expect(del).toHaveBeenCalledWith("deleted", 200, 4);
  });

  it("guards against a missing url or callback", () => {
    expect(gf._requestPUT()).toBeUndefined();
    expect(gf._requestPUT("/api")).toBeUndefined();
    expect(gf._requestDELETE()).toBeUndefined();
    expect(gf._requestDELETE("/api")).toBeUndefined();
    expect(requests).toHaveLength(0);
  });
});

describe("_checkInternet", () => {
  it("calls the connect callback when the probe succeeds", () => {
    const connect = jest.fn();
    const disconnected = jest.fn();
    gf._checkInternet({ connect, disconnected });
    expect(requests[0].url).toBe(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
    requests[0].onload();
    expect(connect).toHaveBeenCalled();
    expect(disconnected).not.toHaveBeenCalled();
  });

  it("calls the disconnected callback when the probe fails", () => {
    const disconnected = jest.fn();
    gf._checkInternet({ url: "/ping", disconnected });
    expect(requests[0].url).toBe("/ping");
    requests[0].onerror();
    expect(disconnected).toHaveBeenCalled();
  });
});

describe("_import", () => {
  it("appends a script tag to the head and runs the callback on load", () => {
    const spy = jest.fn();
    gf._import("./lib.js", spy);
    const script = document.head.querySelector("script");
    expect(script.src).toContain("lib.js");
    script.onload();
    expect(spy).toHaveBeenCalled();
  });

  it("returns false without a path", () => {
    expect(gf._import()).toBe(false);
  });
});
