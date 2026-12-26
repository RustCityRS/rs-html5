import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 831 obf: bootstrap.bcw.a
let field_6705: {
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: unknown } };
};

// 831 obf: bootstrap.bcw.b
// 831 obf: bootstrap.bcw
export class DateAndTime {
    private constructor() {}

    // 831 obf: bootstrap.bcw._bg
    static method_21(arg0: {
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: unknown } };
    }): void {
        field_6705 = arg0;
    }
}

// 831 obf: bootstrap.re._tdw._bcq
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 831 obf: bootstrap.re._srj._bcq
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = TimeFormatter.method_3842(
        TimeFormatter.method_3848(var1),
        field_6705.clientParameters.field_2699.value as { id: number }
    );
};

// 831 obf: bootstrap.re._sss._bcq
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] =
        TimeFormatter.method_3843(var1 * 6e4, field_6705.clientParameters.field_2699.value as { id: number }, true) + ' UTC';
};

// 831 obf: bootstrap.re._teb._bcq
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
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

    arg0.field_639[arg0.field_640++] = var2 ? 1 : 0;
};

// 831 obf: bootstrap.re._tdv._bcq
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_3083();
    arg0.field_639[arg0.field_640++] = var1 / 6e4;
};

// 831 obf: bootstrap.re._tef._bcq
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = TimeFormatter.method_3848(var1) / 6e4;
};

// 831 obf: bootstrap.re._tdy._bcq
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = TimeFormatter.method_3847(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_3845 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_639[arg0.field_640++] = var5 as number;
};

// 831 obf: bootstrap.re._ted._bcq
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = TimeFormatter.method_3846(var1);
    arg0.field_639[--arg0.field_640] = var2[0] as number;
    arg0.field_639[--arg0.field_640] = var2[1] as number;
    arg0.field_639[--arg0.field_640] = var2[2] as number;
    arg0.field_640 += 3;
};

// 831 obf: bootstrap.re._tea._bcq
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_3083();
    arg0.field_639[arg0.field_640++] = TimeFormatter.method_3849(var1) as number;
};
