import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 855 obf: bootstrap.bry.a
let field_6401: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: unknown } };
};

// 855 obf: bootstrap.bry.b
// 855 obf: bootstrap.bry
export class DateAndTime {
    private constructor() {}

    // 855 obf: bootstrap.bry._bg
    static method_1(arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: unknown } };
    }): void {
        field_6401 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tek._bbz
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 855 obf: bootstrap.cbk._ssf._bbz
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = TimeFormatter.method_3691(
        TimeFormatter.method_3697(var1),
        field_6401.clientParameters.field_1633.value as { id: number }
    );
};

// 855 obf: bootstrap.cbk._stn._bbz
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] =
        TimeFormatter.method_3692(var1 * 6e4, field_6401.clientParameters.field_1633.value as { id: number }, true) + ' UTC';
};

// 855 obf: bootstrap.cbk._teo._bbz
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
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

    arg0.field_2758[arg0.field_2759++] = var2 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tej._bbz
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2418();
    arg0.field_2758[arg0.field_2759++] = var1 / 6e4;
};

// 855 obf: bootstrap.cbk._tes._bbz
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = TimeFormatter.method_3697(var1) / 6e4;
};

// 855 obf: bootstrap.cbk._tem._bbz
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = TimeFormatter.method_3696(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_3694 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_2758[arg0.field_2759++] = var5 as number;
};

// 855 obf: bootstrap.cbk._teq._bbz
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = TimeFormatter.method_3695(var1);
    arg0.field_2758[--arg0.field_2759] = var2[0] as number;
    arg0.field_2758[--arg0.field_2759] = var2[1] as number;
    arg0.field_2758[--arg0.field_2759] = var2[2] as number;
    arg0.field_2759 += 3;
};

// 855 obf: bootstrap.cbk._ten._bbz
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2418();
    arg0.field_2758[arg0.field_2759++] = TimeFormatter.method_3698(var1) as number;
};
