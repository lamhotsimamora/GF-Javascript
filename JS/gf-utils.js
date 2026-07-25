/**
 * License : https://raw.githubusercontent.com/lamhotsimamora/GF-Javascript/master/LICENSE
 * Author  : @lamhotsimamora
 * {{ Garuda Javascript 1 - Shared Utilities }}
 * Copyright@2017
 *
 * Helpers built on top of GF-1.js and shared by the documentation site
 * (app.js) and the example scripts under ./code.
 */

/**
 * Bind a click handler to several element ids at once.
 * _bindClick({ btn_a: fu, btn_b: fu }) or _bindClick(["btn_a","btn_b"], fu)
 */
function _bindClick(o, fu) {
	if (_isArray(o)) {
		for (var i = 0; i < o.length; i++) {
			_onClick(o[i], fu);
		}
		return;
	}

	for (var id in o) {
		if (Object.prototype.hasOwnProperty.call(o, id)) {
			_onClick(id, o[id]);
		}
	}
}

/**
 * Bind a handler to several key codes at once.
 * _bindKey({ 13: fu, 27: fu })
 */
function _bindKey(map) {
	for (var code in map) {
		if (Object.prototype.hasOwnProperty.call(map, code)) {
			_keyCustom(map[code], parseInt(code, 10));
		}
	}
}

/**
 * Print the name of every pressed key of `map` ({ keyCode : label }) into `o`
 * and log its code.
 */
function _printKeyTo(o, map) {
	var handlers = {};

	for (var code in map) {
		if (Object.prototype.hasOwnProperty.call(map, code)) {
			handlers[code] = (function (label, key) {
				return function () {
					_printTo(o, label);
					_writeLog(key);
				};
			})(map[code], parseInt(code, 10));
		}
	}

	_bindKey(handlers);
}

/**
 * Ajax callback printing the response into `o` and logging the extra
 * information given by GF-1 (status and content type).
 */
function _responseTo(o) {
	return function (res, status, type) {
		if (res) {
			_printTo(o, res);
			_writeLog(status);
			_writeLog(type);
		}
	};
}

/**
 * Alert whether `u` is a valid url.
 */
function _alertUrl(u) {
	alert("URL " + u + (_isUrl(u) ? " is VALID !" : " ISN'T Valid !"));
}

/**
 * Next index of an array, back to 0 once the end is reached.
 */
function _nextIndex(i, length) {
	return (i + 1) % length;
}

/**
 * Print every `map` entry ({ id : content }) into its element.
 */
function _printAll(map) {
	for (var id in map) {
		if (Object.prototype.hasOwnProperty.call(map, id)) {
			_printTo(id, map[id]);
		}
	}
}
