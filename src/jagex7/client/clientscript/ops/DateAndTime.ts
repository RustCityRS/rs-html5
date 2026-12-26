import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 822 obf: bootstrap.bbs.a
let field_6414: {
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: unknown } };
};

// 822 obf: bootstrap.bbs.b
// 822 obf: bootstrap.bbs
export class DateAndTime {
    private constructor() {}

    // 822 obf: bootstrap.bbs._bg
    static method_1(arg0: {
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: unknown } };
    }): void {
        field_6414 = arg0;
    }
}

// 822 obf: bootstrap.wt._suh._bcg
ClientScriptOpCode._date_runeday.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = Math.floor(Date.now() / 864e5) - 11745;
};

// 822 obf: bootstrap.wt._sic._bcg
ClientScriptOpCode._fromdate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = TimeFormatter.method_2265(
        TimeFormatter.method_2271(var1),
        field_6414.clientParameters.field_2564.value as { id: number }
    );
};

// 822 obf: bootstrap.wt._sjk._bcg
ClientScriptOpCode._format_datetime_from_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] =
        TimeFormatter.method_2266(var1 * 6e4, field_6414.clientParameters.field_2564.value as { id: number }, true) + ' UTC';
};

// 822 obf: bootstrap.wt._sul._bcg
ClientScriptOpCode._date_isleapyear.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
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

    arg0.field_2679[arg0.field_2680++] = var2 ? 1 : 0;
};

// 822 obf: bootstrap.wt._sug._bcg
ClientScriptOpCode._date_minutes.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2157();
    arg0.field_2679[arg0.field_2680++] = var1 / 6e4;
};

// 822 obf: bootstrap.wt._sup._bcg
ClientScriptOpCode._date_minutes_fromruneday.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = TimeFormatter.method_2271(var1) / 6e4;
};

// 822 obf: bootstrap.wt._sui._bcg
ClientScriptOpCode._date_runeday_fromdate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = TimeFormatter.method_2270(0, 0, 12, var1, var2, var3);
    let var5 = (TimeFormatter.method_2268 as (arg0: unknown) => unknown)(var4);
    if (var3 < 1970) {
        (var5 as number)--;
    }
    arg0.field_2679[arg0.field_2680++] = var5 as number;
};

// 822 obf: bootstrap.wt._sun._bcg
ClientScriptOpCode._date_runeday_todate.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = TimeFormatter.method_2269(var1);
    arg0.field_2679[--arg0.field_2680] = var2[0] as number;
    arg0.field_2679[--arg0.field_2680] = var2[1] as number;
    arg0.field_2679[--arg0.field_2680] = var2[2] as number;
    arg0.field_2680 += 3;
};

// 822 obf: bootstrap.wt._suj._bcg
ClientScriptOpCode._date_year.execute = (arg0: ClientScriptState): void => {
    const var1 = SystemTimer.method_2157();
    arg0.field_2679[arg0.field_2680++] = TimeFormatter.method_2272(var1) as number;
};
