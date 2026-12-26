import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 783 obf: bootstrap.bmv.a
let field_5910: {
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: unknown } };
};

// 783 obf: bootstrap.bmv.b
// 783 obf: bootstrap.bmv
export class DateAndTime {
    private constructor() {}

    // 783 obf: bootstrap.bmv._bg
    static method_1(arg0: {
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: unknown } };
    }): void {
        field_5910 = arg0;
    }
}

// 783 obf: bootstrap.bfl._sbp._bbq
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 783 obf: bootstrap.bfl._rpo._bbq
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = TimeFormatter.method_3026(
        TimeFormatter.method_3032(var1),
        field_5910.clientParameters.field_2271.value as { id: number }
    );
};

// 783 obf: bootstrap.bfl._rra._bbq
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] =
        TimeFormatter.method_3027(var1 * 6e4, field_5910.clientParameters.field_2271.value as { id: number }, true) + ' UTC';
};

// 783 obf: bootstrap.bfl._sbu._bbq
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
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

    arg0.field_822[arg0.field_823++] = var2 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._sbn._bbq
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1949();
    arg0.field_822[arg0.field_823++] = var1 / 6e4;
};

// 783 obf: bootstrap.bfl._sbw._bbq
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = TimeFormatter.method_3032(var1) / 6e4;
};

// 783 obf: bootstrap.bfl._sbr._bbq
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = TimeFormatter.method_3031(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_3029 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_822[arg0.field_823++] = var5 as number;
};

// 783 obf: bootstrap.bfl._sbv._bbq
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = TimeFormatter.method_3030(var1);
    arg0.field_822[--arg0.field_823] = var2[0] as number;
    arg0.field_822[--arg0.field_823] = var2[1] as number;
    arg0.field_822[--arg0.field_823] = var2[2] as number;
    arg0.field_823 += 3;
};

// 783 obf: bootstrap.bfl._sbs._bbq
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_1949();
    arg0.field_822[arg0.field_823++] = TimeFormatter.method_3033(var1) as number;
};
