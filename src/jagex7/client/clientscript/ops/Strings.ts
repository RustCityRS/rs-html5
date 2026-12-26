import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 858 obf: bootstrap.bhg.g
let method_3774: (arg0: string) => string;

// 858 obf: bootstrap.bhg.a
let field_4307: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => { method_1633: () => unknown }; getGender: () => number };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } } };
};
// 858 obf: bootstrap.bhg.c
let field_4308: {
    // 858 obf: bootstrap._zm
    method_904: (arg0: number) => unknown;
};
// 858 obf: bootstrap.bhg.b
const field_4309 = '<'.charCodeAt(0);
// 858 obf: bootstrap.bhg.e
const field_4310 = '>'.charCodeAt(0);

// 858 obf: bootstrap.bli._sqz._bcc
ClientScriptOpCode._append_num.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    (arg0.objectStack[arg0.objectStackPointer++] as NonNullable<typeof arg0.objectStack>[number] | number) = var1 + var2;
};

// 858 obf: bootstrap.bli._srb._bcc
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    arg0.objectStack[arg0.objectStackPointer++] = var1 + var2;
};

// 858 obf: bootstrap.bli._srd._bcc
ClientScriptOpCode._append_signnum.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    (arg0.objectStack[arg0.objectStackPointer++] as NonNullable<typeof arg0.objectStack>[number] | number) = var1 + var2;
};

// 858 obf: bootstrap.bli._srj._bcc
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = '' + var1;
};

// 858 obf: bootstrap.bli._srl._bcc
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { localeCompare: (arg0: unknown) => number }[];
    }
): void => {
    arg0.objectStackPointer -= 2;
    arg0.intStack[arg0.intStackPointer++] = arg0.objectStack[arg0.objectStackPointer].localeCompare(
        arg0.objectStack[arg0.objectStackPointer + 1]
    );
};

// 858 obf: bootstrap.bli._srm._bcc
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStackPointer -= 2;
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    const var4 = field_4308.method_904(var3);
    if (var4 === null) {
        arg0.objectStackPointer++;
        arg0.intStackPointer += 2;
        return true;
    }
    let var5: { field_923: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = (
        FontRenderer.method_897 as ((
            arg0: string,
            arg1: number,
            arg2: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_897
    )(
        var1,
        var2,
        var4 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 858 obf: bootstrap.bli._sro._bcc
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStackPointer -= 2;
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    const var4 = field_4308.method_904(var3);
    if (var4 === null) {
        arg0.objectStackPointer++;
        arg0.intStackPointer += 2;
        return true;
    }
    let var5: { field_923: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = (
        FontRenderer.method_900 as ((
            arg0: string,
            arg1: number,
            arg2: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_900
    )(
        var1,
        var2,
        var4 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 858 obf: bootstrap.bli._srq._bcc
ClientScriptOpCode._paraline.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStackPointer -= 3;
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    const var4 = arg0.intStack[arg0.intStackPointer + 2];
    const var5 = field_4308.method_904(var3);
    if (var5 === null) {
        arg0.objectStackPointer++;
        arg0.intStackPointer += 3;
        return true;
    }
    let var6: { field_923: unknown; width: unknown; height: unknown }[] | null;
    {
        var6 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var6 === null) {
            var6 = null;
        }
    }
    const var7 = (
        FontRenderer.method_898 as ((
            arg0: string,
            arg1: number,
            arg2: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var6,
            arg4: number
        ) => string | undefined) &
            typeof FontRenderer.method_898
    )(
        var1,
        var2,
        var5 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
        var6,
        var4
    );
    arg0.objectStack[arg0.objectStackPointer++] = var7 ?? '';
};

// 858 obf: bootstrap.bli._srr._bcc
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    if (arg0.intStack[--arg0.intStackPointer] === 1) {
        arg0.objectStack[arg0.objectStackPointer++] = var1;
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = var2;
    }
};

// 858 obf: bootstrap.bli._sri._bcc
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];

    let var3: number | undefined;
    const var4 = field_4307.getUserDetails();
    if (var4 !== undefined) {
        const var5 = var4.getPlayer();
        if (var5 !== undefined) {
            const var6 = var5.method_1633() as {
                // 858 obf: bootstrap._pzk
                method_1950: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_1950();
            }
        } else {
            var3 = var4.getGender();
        }
    }
    if (var3 === PlayerGender.FEMALE) {
        arg0.objectStack[arg0.objectStackPointer++] = var2;
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = var1;
    }
};

// 858 obf: bootstrap.bli._srs._bcc
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = FontRenderer.method_901(var1);
};

// 858 obf: bootstrap.bli._srt._bcc
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    if (var2 === -1) {
        throw new Error('910 ');
    }
    arg0.objectStack[arg0.objectStackPointer++] = var1 + String.fromCharCode(var2);
};

// 858 obf: bootstrap.bli._sru._bcc
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = StringTools.method_952(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._srw._bcc
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = StringTools.method_950(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._srx._bcc
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = StringTools.method_948(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._srz._bcc
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = StringTools.method_949(var1) ? 1 : 0;
};

// 858 obf: bootstrap.bli._ssb._bcc
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    if (var1 !== null) {
        arg0.intStack[arg0.intStackPointer++] = var1.length;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._ssd._bcc
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStackPointer -= 2;
    const var2 = arg0.intStack[arg0.intStackPointer];
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.objectStack[arg0.objectStackPointer++] = var1.substring(var2, var3);
};

// 858 obf: bootstrap.bli._sse._bcc
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = method_3774(var1);
};

// 858 obf: bootstrap.bhg.g
method_3774 = (arg0: string): string => {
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

// 858 obf: bootstrap.bhg.d
// 858 obf: bootstrap.bhg
export class Strings {
    private constructor() {}

    // 858 obf: bootstrap.bhg._bf
    // 858 obf: bootstrap.bhg.h
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => { method_1633: () => unknown }; getGender: () => number };
            // 858 obf: bootstrap.clientParameters
            clientParameters: { LANG: { value: { id: number } } };
        },
        arg1: {
            // 858 obf: bootstrap._zm
            method_904: (arg0: number) => unknown;
        }
    ): void {
        field_4307 = arg0;
        field_4308 = arg1;
    }

    // 858 obf: bootstrap.bhg._csd
    static readonly method_2354: (arg0: string) => string = method_3774;
}

// 858 obf: bootstrap.bli._ssf._bcc
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStackPointer -= 2;
    let var2: number | string = arg0.intStack[arg0.intStackPointer];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = var1.indexOf(var2, var3);
};

// 858 obf: bootstrap.bli._ssg._bcc
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    const var3 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = var1.indexOf(var2, var3);
};

// 858 obf: bootstrap.bli._ssi._bcc
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 858 obf: bootstrap.bli._ssk._bcc
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 858 obf: bootstrap.bli._ssm._bcc
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer] !== 0;
    const var2 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = StringTools.method_953(var2, 0, var1, field_4307.clientParameters.LANG.value.id);
};

// 858 obf: bootstrap.bli._ssn._bcc
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = arg0.intStack[--arg0.intStackPointer];
    const var3 = field_4308.method_904(var2);
    if (var3 === null) {
        arg0.intStackPointer++;
        arg0.objectStackPointer++;
        return true;
    }
    let var4: { field_923: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1442 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = (
        FontRenderer.method_896 as ((
            arg0: string,
            arg1: { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_896
    )(
        var1,
        var3 as { method_883: () => { method_891: (arg0: unknown) => unknown; method_892: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 858 obf: bootstrap.bli._sso._bcc
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = StringTools.method_956(var1, var2);
};

// 858 obf: bootstrap.bli._sre._bcc
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = '<col=' + var1.toString(16) + '>';
};

// 858 obf: bootstrap.bli._srf._bcc
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = var1.toLowerCase();
};
