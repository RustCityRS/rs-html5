import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 780 obf: bootstrap.bia.a
let field_6354: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: unknown } };
};

// 780 obf: bootstrap.bia.b
// 780 obf: bootstrap.bia
export class DateAndTime {
    private constructor() {}

    // 780 obf: bootstrap.bia._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: unknown } };
    }): void {
        field_6354 = arg0;
    }
}

// 780 obf: bootstrap.bfm._sar._bce
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 780 obf: bootstrap.bfm._roz._bce
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = TimeFormatter.method_3563(
        TimeFormatter.method_3569(var1),
        field_6354.clientParameters.field_2010.value as { id: number }
    );
};

// 780 obf: bootstrap.bfm._rqi._bce
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] =
        TimeFormatter.method_3564(var1 * 6e4, field_6354.clientParameters.field_2010.value as { id: number }, true) + ' UTC';
};

// 780 obf: bootstrap.bfm._sax._bce
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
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

    arg0.field_1998[arg0.field_1999++] = var2 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._sap._bce
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1552();
    arg0.field_1998[arg0.field_1999++] = var1 / 6e4;
};

// 780 obf: bootstrap.bfm._sba._bce
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = TimeFormatter.method_3569(var1) / 6e4;
};

// 780 obf: bootstrap.bfm._sat._bce
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = TimeFormatter.method_3568(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_3566 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_1998[arg0.field_1999++] = var5 as number;
};

// 780 obf: bootstrap.bfm._say._bce
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = TimeFormatter.method_3567(var1);
    arg0.field_1998[--arg0.field_1999] = var2[0] as number;
    arg0.field_1998[--arg0.field_1999] = var2[1] as number;
    arg0.field_1998[--arg0.field_1999] = var2[2] as number;
    arg0.field_1999 += 3;
};

// 780 obf: bootstrap.bfm._sav._bce
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1552();
    arg0.field_1998[arg0.field_1999++] = TimeFormatter.method_3570(var1) as number;
};
