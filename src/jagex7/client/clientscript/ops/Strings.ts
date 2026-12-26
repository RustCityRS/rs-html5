import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 854 obf: bootstrap.bdu.g
let method_5050: (arg0: string) => string;

// 854 obf: bootstrap.bdu.a
let field_6358: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => { method_3098: () => unknown }; method_3248: () => number };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } } };
};
// 854 obf: bootstrap.bdu.e
let field_6359: {
    // 854 obf: bootstrap._zs
    method_1336: (arg0: number) => unknown;
};
// 854 obf: bootstrap.bdu.b
const field_6360 = '<'.charCodeAt(0);
// 854 obf: bootstrap.bdu.d
const field_6361 = '>'.charCodeAt(0);

// 854 obf: bootstrap.zv._srz._bcb
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = var1 + var2;
};

// 854 obf: bootstrap.zv._ssb._bcb
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    arg0.field_2645[arg0.field_2646++] = var1 + var2;
};

// 854 obf: bootstrap.zv._ssd._bcb
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = var1 + var2;
};

// 854 obf: bootstrap.zv._sso._bcb
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = '' + var1;
};

// 854 obf: bootstrap.zv._ssp._bcb
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._whs
        field_2645: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_2646 -= 2;
    arg0.field_2643[arg0.field_2644++] = arg0.field_2645[arg0.field_2646].localeCompare(arg0.field_2645[arg0.field_2646 + 1]);
};

// 854 obf: bootstrap.zv._ssr._bcb
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2644 -= 2;
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    const var4 = field_6359.method_1336(var3);
    if (var4 === null) {
        arg0.field_2646++;
        arg0.field_2644 += 2;
        return true;
    }
    let var5: { field_1378: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2643[arg0.field_2644++] = (
        FontRenderer.method_1329 as ((
            arg0: string,
            arg1: number,
            arg2: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1329
    )(
        var1,
        var2,
        var4 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 854 obf: bootstrap.zv._sss._bcb
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2644 -= 2;
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    const var4 = field_6359.method_1336(var3);
    if (var4 === null) {
        arg0.field_2646++;
        arg0.field_2644 += 2;
        return true;
    }
    let var5: { field_1378: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2643[arg0.field_2644++] = (
        FontRenderer.method_1332 as ((
            arg0: string,
            arg1: number,
            arg2: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1332
    )(
        var1,
        var2,
        var4 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 854 obf: bootstrap.zv._ssu._bcb
ClientScriptOpCode._paraline.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2644 -= 3;
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    const var4 = arg0.field_2643[arg0.field_2644 + 2];
    const var5 = field_6359.method_1336(var3);
    if (var5 === null) {
        arg0.field_2646++;
        arg0.field_2644 += 3;
        return true;
    }
    let var6: { field_1378: unknown; width: unknown; height: unknown }[] | null;
    {
        var6 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var6 === null) {
            var6 = null;
        }
    }
    const var7 = (
        FontRenderer.method_1330 as ((
            arg0: string,
            arg1: number,
            arg2: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var6,
            arg4: number
        ) => string | undefined) &
            typeof FontRenderer.method_1330
    )(
        var1,
        var2,
        var5 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
        var6,
        var4
    );
    arg0.field_2645[arg0.field_2646++] = var7 ?? '';
};

// 854 obf: bootstrap.zv._ssw._bcb
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    if (arg0.field_2643[--arg0.field_2644] === 1) {
        arg0.field_2645[arg0.field_2646++] = var1;
    } else {
        arg0.field_2645[arg0.field_2646++] = var2;
    }
};

// 854 obf: bootstrap.zv._ssn._bcb
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];

    let var3: number | undefined;
    const var4 = field_6358.method_2311();
    if (var4 !== undefined) {
        const var5 = var4.method_2315();
        if (var5 !== undefined) {
            const var6 = var5.method_3098() as {
                // 854 obf: bootstrap._pzy
                method_3479: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_3479();
            }
        } else {
            var3 = var4.method_3248();
        }
    }
    if (var3 === PlayerGender.field_2720) {
        arg0.field_2645[arg0.field_2646++] = var2;
    } else {
        arg0.field_2645[arg0.field_2646++] = var1;
    }
};

// 854 obf: bootstrap.zv._ssx._bcb
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2645[arg0.field_2646++] = FontRenderer.method_1333(var1);
};

// 854 obf: bootstrap.zv._ssy._bcb
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644];
    if (var2 === -1) {
        throw new Error('1046 ');
    }
    arg0.field_2645[arg0.field_2646++] = var1 + String.fromCharCode(var2);
};

// 854 obf: bootstrap.zv._ssz._bcb
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = StringTools.method_999(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._sta._bcb
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = StringTools.method_997(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._stc._bcb
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = StringTools.method_995(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._ste._bcb
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = StringTools.method_996(var1) ? 1 : 0;
};

// 854 obf: bootstrap.zv._stf._bcb
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    if (var1 !== null) {
        arg0.field_2643[arg0.field_2644++] = var1.length;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._stg._bcb
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2644 -= 2;
    const var2 = arg0.field_2643[arg0.field_2644];
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2645[arg0.field_2646++] = var1.substring(var2, var3);
};

// 854 obf: bootstrap.zv._sti._bcb
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2645[arg0.field_2646++] = method_5050(var1);
};

// 854 obf: bootstrap.bdu.g
method_5050 = (arg0: string): string => {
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

// 854 obf: bootstrap.bdu.c
// 854 obf: bootstrap.bdu
export class Strings {
    private constructor() {}

    // 854 obf: bootstrap.bdu._bg
    // 854 obf: bootstrap.bdu.h
    static method_1(
        arg0: {
            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => { method_3098: () => unknown }; method_3248: () => number };
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2597: { value: { id: number } } };
        },
        arg1: {
            // 854 obf: bootstrap._zs
            method_1336: (arg0: number) => unknown;
        }
    ): void {
        field_6358 = arg0;
        field_6359 = arg1;
    }

    // 854 obf: bootstrap.bdu._crx
    static readonly method_3478: (arg0: string) => string = method_5050;
}

// 854 obf: bootstrap.zv._stk._bcb
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2644 -= 2;
    let var2: number | string = arg0.field_2643[arg0.field_2644];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = var1.indexOf(var2, var3);
};

// 854 obf: bootstrap.zv._stm._bcb
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whs
        field_2645: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    const var3 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = var1.indexOf(var2, var3);
};

// 854 obf: bootstrap.zv._stn._bcb
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 854 obf: bootstrap.zv._sto._bcb
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 854 obf: bootstrap.zv._stq._bcb
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644] !== 0;
    const var2 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = StringTools.method_1000(var2, 0, var1, field_6358.clientParameters.field_2597.value.id);
};

// 854 obf: bootstrap.zv._stt._bcb
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    const var2 = arg0.field_2643[--arg0.field_2644];
    const var3 = field_6359.method_1336(var2);
    if (var3 === null) {
        arg0.field_2644++;
        arg0.field_2646++;
        return true;
    }
    let var4: { field_1378: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2337 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.field_2643[arg0.field_2644++] = (
        FontRenderer.method_1328 as ((
            arg0: string,
            arg1: { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_1328
    )(
        var1,
        var3 as { method_1320: () => { method_102: (arg0: unknown) => unknown; method_101: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 854 obf: bootstrap.zv._stu._bcb
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    arg0.field_2643[arg0.field_2644++] = StringTools.method_1003(var1, var2);
};

// 854 obf: bootstrap.zv._ssf._bcb
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = '<col=' + var1.toString(16) + '>';
};

// 854 obf: bootstrap.zv._ssh._bcb
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2645[arg0.field_2646++] = var1.toLowerCase();
};
