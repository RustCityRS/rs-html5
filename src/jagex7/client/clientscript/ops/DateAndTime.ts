import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 854 obf: bootstrap.dw.a
let field_6225: {
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: unknown } };
};

// 854 obf: bootstrap.dw.b
// 854 obf: bootstrap.dw
export class DateAndTime {
    private constructor() {}

    // 854 obf: bootstrap.dw._bg
    static method_1(arg0: {
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: unknown } };
    }): void {
        field_6225 = arg0;
    }
}

// 854 obf: bootstrap.zv._tfe._bcb
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 854 obf: bootstrap.zv._ssj._bcb
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = TimeFormatter.method_2156(
        TimeFormatter.method_2162(var1),
        field_6225.clientParameters.field_2597.value as { id: number }
    );
};

// 854 obf: bootstrap.zv._stw._bcb
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] =
        TimeFormatter.method_2157(var1 * 6e4, field_6225.clientParameters.field_2597.value as { id: number }, true) + ' UTC';
};

// 854 obf: bootstrap.zv._tfj._bcb
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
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

    arg0.field_2643[arg0.field_2644++] = var2 ? 1 : 0;
};

// 854 obf: bootstrap.zv._tfd._bcb
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2155();
    arg0.field_2643[arg0.field_2644++] = var1 / 6e4;
};

// 854 obf: bootstrap.zv._tfm._bcb
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = TimeFormatter.method_2162(var1) / 6e4;
};

// 854 obf: bootstrap.zv._tfg._bcb
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = TimeFormatter.method_2161(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_2159 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_2643[arg0.field_2644++] = var5 as number;
};

// 854 obf: bootstrap.zv._tfl._bcb
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = TimeFormatter.method_2160(var1);
    arg0.field_2643[--arg0.field_2644] = var2[0] as number;
    arg0.field_2643[--arg0.field_2644] = var2[1] as number;
    arg0.field_2643[--arg0.field_2644] = var2[2] as number;
    arg0.field_2644 += 3;
};

// 854 obf: bootstrap.zv._tfh._bcb
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2155();
    arg0.field_2643[arg0.field_2644++] = TimeFormatter.method_2163(var1) as number;
};
