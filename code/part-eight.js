_keyArrow(function(){
    _printTo("display_key","LEFT");
},function(){
     _printTo("display_key","RIGHT");
},function(){
    _printTo("display_key","UP");
},function(){
    _printTo("display_key","DOWN");
});

var key_label = {};

key_label[_keyCode.backspace]  = "BACKSPACE";
key_label[_keyCode.ctrl]       = "CTRL";
key_label[_keyCode.space_bar]  = "SPACE";
key_label[_keyCode.clear]      = "CLEAR";
key_label[_keyCode.tab]        = "TAB";
key_label[_keyCode.caps_lock]  = "CAPS LOCK";
key_label[_keyCode.shift]      = "SHIFT";
key_label[_keyCode.alt]        = "ALT";
key_label[_keyCode.escape]     = "ESCAPE";
key_label[_keyCode.home]       = "HOME";
key_label[_keyCode.insert]     = "INSERT";
key_label[_keyCode.delete]     = "DELETE";
key_label[_keyCode.end]        = "END";
key_label[_keyCode.enter]      = "ENTER";
key_label[_keyCode.f1]         = "F1";
key_label[_keyCode.f2]         = "F2";
key_label[_keyCode.f3]         = "F3";
key_label[_keyCode.f4]         = "F4";
key_label[_keyCode.f5]         = "F5";
key_label[_keyCode.f6]         = "F6";
key_label[_keyCode.f7]         = "F7";
key_label[_keyCode.f8]         = "F8";
key_label[_keyCode.f9]         = "F9";
key_label[_keyCode.f10]        = "F10";
key_label[_keyCode.f11]        = "F11";
key_label[_keyCode.f12]        = "F12";
key_label[_keyCode.comma]      = "COMMA";
key_label[_keyCode.semi_colon] = "SEMI COLON";
key_label[_keyCode.num_lock]   = "NUM LOCK";
key_label[_keyCode.minus]      = "MINUS";
key_label[_keyCode.win_menu]   = "WINDOWS MENU";
key_label[_keyCode.add]        = "ADD";
key_label[_keyCode.divide]     = "DIVIDED";
key_label[_keyCode.next]       = "NEXT";
key_label[_keyCode.previous]   = "PREVIOUS";

_printKeyTo("display_key",key_label);
