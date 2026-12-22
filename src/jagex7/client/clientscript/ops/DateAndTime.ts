// 858 bootstrap.ld (module 619)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';
export const DateAndTime = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
DateAndTime.init = c;
ClientScriptOpCode._date_runeday.execute = function (state) {
    state.intStack[state.intStackPointer++] = Math.floor(Date.now() / 86400000) - 11745;
};
ClientScriptOpCode._fromdate.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = TimeFormatter.member9344(TimeFormatter.member9350(e), a.clientParameters.LANG.value);
};
ClientScriptOpCode._format_datetime_from_minutes.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    state.objectStack[state.objectStackPointer++] = TimeFormatter.member9345(d * 60000, a.clientParameters.LANG.value, true) + ' UTC';
};
ClientScriptOpCode._date_isleapyear.execute = function (state) {
    const d = state.intStack[--state.intStackPointer];
    let g = true;
    if (d < 0) {
        g = (d + 1) % 4 == 0;
    } else if (d < 1582) {
        g = d % 4 == 0;
    } else if (d % 4 != 0) {
        g = false;
    } else if (d % 100 != 0) {
        g = true;
    } else if (d % 400 != 0) {
        g = false;
    }
    state.intStack[state.intStackPointer++] = g ? 1 : 0;
};
ClientScriptOpCode._date_minutes.execute = function (state) {
    const e = SystemTimer.member7061();
    state.intStack[state.intStackPointer++] = e / 60000;
};
ClientScriptOpCode._date_minutes_fromruneday.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = TimeFormatter.member9350(e) / 60000;
};
ClientScriptOpCode._date_runeday_fromdate.execute = function (state) {
    state.intStackPointer -= 3;
    const e = state.intStack[state.intStackPointer];
    const j = state.intStack[state.intStackPointer + 1];
    const d = state.intStack[state.intStackPointer + 2];
    const g = TimeFormatter.member9349(0, 0, 12, e, j, d);
    let i = TimeFormatter.member9347(g);
    if (d < 1970) {
        i--;
    }
    state.intStack[state.intStackPointer++] = i;
};
ClientScriptOpCode._date_runeday_todate.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    const e = TimeFormatter.member9348(g);
    state.intStack[--state.intStackPointer] = e[0];
    state.intStack[--state.intStackPointer] = e[1];
    state.intStack[--state.intStackPointer] = e[2];
    state.intStackPointer += 3;
};
ClientScriptOpCode._date_year.execute = function (state) {
    const e = SystemTimer.member7061();
    state.intStack[state.intStackPointer++] = TimeFormatter.member9351(e);
};
