import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 858 obf: bootstrap.ld.a
let field_4536: {
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: unknown } };
};

// 858 obf: bootstrap.ld.b
// 858 obf: bootstrap.ld
export class DateAndTime {
    private constructor() {}

    // 858 obf: bootstrap.ld._bf
    static method_7(arg0: {
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: unknown } };
    }): void {
        field_4536 = arg0;
    }
}

// 858 obf: bootstrap.bli._tdr._bcc
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 858 obf: bootstrap.bli._srh._bcc
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = TimeFormatter.method_2529(
        TimeFormatter.method_2535(var1),
        field_4536.clientParameters.LANG.value as { id: number }
    );
};

// 858 obf: bootstrap.bli._ssq._bcc
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] =
        TimeFormatter.method_2530(var1 * 6e4, field_4536.clientParameters.LANG.value as { id: number }, true) + ' UTC';
};

// 858 obf: bootstrap.bli._tdu._bcc
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    let var2 = true;
    if (var1 < 0) {
        var2 = (var1 + 1) % 4 == 0;
    } else if (var1 < 1582) {
        var2 = var1 % 4 == 0;
    } else if (var1 % 4 != 0) {
        var2 = false;
    } else if (var1 % 100 != 0) {
        var2 = true;
    } else if (var1 % 400 != 0) {
        var2 = false;
    }

    arg0.intStack[arg0.intStackPointer++] = var2 ? 1 : 0;
};

// 858 obf: bootstrap.bli._tdq._bcc
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1639();
    arg0.intStack[arg0.intStackPointer++] = var1 / 6e4;
};

// 858 obf: bootstrap.bli._tdx._bcc
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = TimeFormatter.method_2535(var1) / 6e4;
};

// 858 obf: bootstrap.bli._tds._bcc
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = TimeFormatter.method_2534(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_2532 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.intStack[arg0.intStackPointer++] = var5 as number;
};

// 858 obf: bootstrap.bli._tdw._bcc
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = TimeFormatter.method_2533(var1);
    arg0.intStack[--arg0.intStackPointer] = var2[0] as number;
    arg0.intStack[--arg0.intStackPointer] = var2[1] as number;
    arg0.intStack[--arg0.intStackPointer] = var2[2] as number;
    arg0.intStackPointer += 3;
};

// 858 obf: bootstrap.bli._tdt._bcc
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1639();
    arg0.intStack[arg0.intStackPointer++] = TimeFormatter.method_2536(var1) as number;
};
