_printAll({
	one   : "Year : "        + _getYear(),
	two   : "Day : "         + _getDay(),
	three : "Month : "       + _getMonth(),
	four  : "Day (ENG) : "   + _getDayName(),
	five  : "Day (IND) : "   + _getDayName(true),
	six   : "Date 1 : "      + _getDate(),
	seven : "Date 2 : "      + _getDate("-"),
	eight : "Month (ENG) : " + _getMonthName(),
	nine  : "Month (IND) : " + _getMonthName(true),
	ten   : "Time : "        + _getTime()
});
