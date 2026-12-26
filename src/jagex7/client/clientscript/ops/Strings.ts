import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 855 obf: bootstrap.bfm.c
let method_4903: (arg0: string) => string;

// 855 obf: bootstrap.bfm.b
let field_6160: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => { method_2286: () => unknown }; method_2509: () => number };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
};
// 855 obf: bootstrap.bfm.h
let field_6161: {
    // 855 obf: bootstrap._zk
    method_1200: (arg0: number) => unknown;
};
// 855 obf: bootstrap.bfm.a
const field_6162 = '<'.charCodeAt(0);
// 855 obf: bootstrap.bfm.e
const field_6163 = '>'.charCodeAt(0);

// 855 obf: bootstrap.cbk._sry._bbz
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = var1 + var2;
};

// 855 obf: bootstrap.cbk._srz._bbz
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    arg0.field_2760[arg0.field_2761++] = var1 + var2;
};

// 855 obf: bootstrap.cbk._ssb._bbz
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = var1 + var2;
};

// 855 obf: bootstrap.cbk._ssi._bbz
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = '' + var1;
};

// 855 obf: bootstrap.cbk._ssj._bbz
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._whf
        field_2760: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_2761 -= 2;
    arg0.field_2758[arg0.field_2759++] = arg0.field_2760[arg0.field_2761].localeCompare(arg0.field_2760[arg0.field_2761 + 1]);
};

// 855 obf: bootstrap.cbk._ssk._bbz
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2759 -= 2;
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    const var4 = field_6161.method_1200(var3);
    if (var4 === null) {
        arg0.field_2761++;
        arg0.field_2759 += 2;
        return true;
    }
    let var5: { field_1323: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2758[arg0.field_2759++] = (
        FontRenderer.method_1191 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1191
    )(
        var1,
        var2,
        var4 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 855 obf: bootstrap.cbk._ssm._bbz
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2759 -= 2;
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    const var4 = field_6161.method_1200(var3);
    if (var4 === null) {
        arg0.field_2761++;
        arg0.field_2759 += 2;
        return true;
    }
    let var5: { field_1323: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2758[arg0.field_2759++] = (
        FontRenderer.method_1194 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1194
    )(
        var1,
        var2,
        var4 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 855 obf: bootstrap.cbk._sso._bbz
ClientScriptOpCode._paraline.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2759 -= 3;
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    const var4 = arg0.field_2758[arg0.field_2759 + 2];
    const var5 = field_6161.method_1200(var3);
    if (var5 === null) {
        arg0.field_2761++;
        arg0.field_2759 += 3;
        return true;
    }
    let var6: { field_1323: unknown; width: unknown; height: unknown }[] | null;
    {
        var6 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var6 === null) {
            var6 = null;
        }
    }
    const var7 = (
        FontRenderer.method_1192 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var6,
            arg4: number
        ) => string | undefined) &
            typeof FontRenderer.method_1192
    )(
        var1,
        var2,
        var5 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } },
        var6,
        var4
    );
    arg0.field_2760[arg0.field_2761++] = var7 ?? '';
};

// 855 obf: bootstrap.cbk._ssp._bbz
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    if (arg0.field_2758[--arg0.field_2759] === 1) {
        arg0.field_2760[arg0.field_2761++] = var1;
    } else {
        arg0.field_2760[arg0.field_2761++] = var2;
    }
};

// 855 obf: bootstrap.cbk._ssh._bbz
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];

    let var3: number | undefined;
    const var4 = field_6160.method_1149();
    if (var4 !== undefined) {
        const var5 = var4.method_1150();
        if (var5 !== undefined) {
            const var6 = var5.method_2286() as {
                // 855 obf: bootstrap._qao
                method_2508: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_2508();
            }
        } else {
            var3 = var4.method_2509();
        }
    }
    if (var3 === PlayerGender.field_3194) {
        arg0.field_2760[arg0.field_2761++] = var2;
    } else {
        arg0.field_2760[arg0.field_2761++] = var1;
    }
};

// 855 obf: bootstrap.cbk._ssq._bbz
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2760[arg0.field_2761++] = FontRenderer.method_1195(var1);
};

// 855 obf: bootstrap.cbk._sss._bbz
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759];
    if (var2 === -1) {
        throw new Error('837 ');
    }
    arg0.field_2760[arg0.field_2761++] = var1 + String.fromCharCode(var2);
};

// 855 obf: bootstrap.cbk._ssu._bbz
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = StringTools.method_1522(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._ssv._bbz
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = StringTools.method_1520(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._ssx._bbz
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = StringTools.method_1518(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._ssy._bbz
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = StringTools.method_1519(var1) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sta._bbz
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    if (var1 !== null) {
        arg0.field_2758[arg0.field_2759++] = var1.length;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._stb._bbz
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2759 -= 2;
    const var2 = arg0.field_2758[arg0.field_2759];
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2760[arg0.field_2761++] = var1.substring(var2, var3);
};

// 855 obf: bootstrap.cbk._stc._bbz
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2760[arg0.field_2761++] = method_4903(var1);
};

// 855 obf: bootstrap.bfm.c
method_4903 = (arg0: string): string => {
    let var1 = '';
    let var2 = false;
    for (let var3 = 0; var3 < arg0.length; var3++) {
        const var4 = arg0.charAt(var3);
        if (var4 === '<') {
            var2 = true;
        } else if (var4 === '>') {
            var2 = false;
        } else if (!var2) {
            var1 += var4;
        }
    }
    return var1;
};

// 855 obf: bootstrap.bfm.d
// 855 obf: bootstrap.bfm
export class Strings {
    private constructor() {}

    // 855 obf: bootstrap.bfm._bg
    // 855 obf: bootstrap.bfm.g
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => { method_2286: () => unknown }; method_2509: () => number };
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_1633: { value: { id: number } } };
        },
        arg1: {
            // 855 obf: bootstrap._zk
            method_1200: (arg0: number) => unknown;
        }
    ): void {
        field_6160 = arg0;
        field_6161 = arg1;
    }

    // 855 obf: bootstrap.bfm._crg
    static readonly method_3423: (arg0: string) => string = method_4903;
}

// 855 obf: bootstrap.cbk._ste._bbz
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2759 -= 2;
    let var2: number | string = arg0.field_2758[arg0.field_2759];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = var1.indexOf(var2, var3);
};

// 855 obf: bootstrap.cbk._stf._bbz
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whf
        field_2760: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    const var3 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = var1.indexOf(var2, var3);
};

// 855 obf: bootstrap.cbk._sth._bbz
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 855 obf: bootstrap.cbk._sti._bbz
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 855 obf: bootstrap.cbk._stj._bbz
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759] !== 0;
    const var2 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = StringTools.method_1523(var2, 0, var1, field_6160.clientParameters.field_1633.value.id);
};

// 855 obf: bootstrap.cbk._stk._bbz
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    const var2 = arg0.field_2758[--arg0.field_2759];
    const var3 = field_6161.method_1200(var2);
    if (var3 === null) {
        arg0.field_2759++;
        arg0.field_2761++;
        return true;
    }
    let var4: { field_1323: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.field_2758[arg0.field_2759++] = (
        FontRenderer.method_1190 as ((
            arg0: string,
            arg1: {
                method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_1190
    )(
        var1,
        var3 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 855 obf: bootstrap.cbk._stl._bbz
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    arg0.field_2758[arg0.field_2759++] = StringTools.method_1526(var1, var2);
};

// 855 obf: bootstrap.cbk._ssd._bbz
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = '<col=' + var1.toString(16) + '>';
};

// 855 obf: bootstrap.cbk._sse._bbz
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2760[arg0.field_2761++] = var1.toLowerCase();
};
