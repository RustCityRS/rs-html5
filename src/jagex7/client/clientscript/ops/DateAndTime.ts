import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 789 obf: bootstrap.bxu.a
let field_6471: {
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: unknown } };
};

// 789 obf: bootstrap.bxu.b
// 789 obf: bootstrap.bxu
export class DateAndTime {
    private constructor() {}

    // 789 obf: bootstrap.bxu._bi
    static method_27(arg0: {
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: unknown } };
    }): void {
        field_6471 = arg0;
    }
}

// 789 obf: bootstrap.ww._sku._bbn
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 789 obf: bootstrap.ww._ryb._bbn
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = TimeFormatter.method_3136(
        TimeFormatter.method_3142(var1),
        field_6471.clientParameters.field_2498.value as { id: number }
    );
};

// 789 obf: bootstrap.ww._rzl._bbn
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] =
        TimeFormatter.method_3137(var1 * 6e4, field_6471.clientParameters.field_2498.value as { id: number }, true) + ' UTC';
};

// 789 obf: bootstrap.ww._skz._bbn
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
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

    arg0.field_2153[arg0.field_2154++] = var2 ? 1 : 0;
};

// 789 obf: bootstrap.ww._skt._bbn
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_3129();
    arg0.field_2153[arg0.field_2154++] = var1 / 6e4;
};

// 789 obf: bootstrap.ww._slc._bbn
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = TimeFormatter.method_3142(var1) / 6e4;
};

// 789 obf: bootstrap.ww._skw._bbn
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = TimeFormatter.method_3141(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_3139 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_2153[arg0.field_2154++] = var5 as number;
};

// 789 obf: bootstrap.ww._sla._bbn
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = TimeFormatter.method_3140(var1);
    arg0.field_2153[--arg0.field_2154] = var2[0] as number;
    arg0.field_2153[--arg0.field_2154] = var2[1] as number;
    arg0.field_2153[--arg0.field_2154] = var2[2] as number;
    arg0.field_2154 += 3;
};

// 789 obf: bootstrap.ww._sky._bbn
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_3129();
    arg0.field_2153[arg0.field_2154++] = TimeFormatter.method_3143(var1) as number;
};
