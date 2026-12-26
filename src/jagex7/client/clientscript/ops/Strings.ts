import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 789 obf: bootstrap.lf.g
let method_5155: (arg0: string) => string;

// 789 obf: bootstrap.lf.c
let field_6521: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => { method_1808: () => unknown }; method_2189: () => number };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } } };
};
// 789 obf: bootstrap.lf.b
let field_6522: {
    // 789 obf: bootstrap._yw
    method_924: (arg0: number) => unknown;
};
// 789 obf: bootstrap.lf.a
const field_6523 = '<'.charCodeAt(0);
// 789 obf: bootstrap.lf.f
const field_6524 = '>'.charCodeAt(0);

// 789 obf: bootstrap.ww._rxt._bbn
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = var1 + var2;
};

// 789 obf: bootstrap.ww._rxv._bbn
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    arg0.field_2155[arg0.field_2156++] = var1 + var2;
};

// 789 obf: bootstrap.ww._rxw._bbn
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = var1 + var2;
};

// 789 obf: bootstrap.ww._rye._bbn
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = '' + var1;
};

// 789 obf: bootstrap.ww._ryg._bbn
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._vey
        field_2155: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_2156 -= 2;
    arg0.field_2153[arg0.field_2154++] = arg0.field_2155[arg0.field_2156].localeCompare(arg0.field_2155[arg0.field_2156 + 1]);
};

// 789 obf: bootstrap.ww._ryi._bbn
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2154 -= 2;
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    const var4 = field_6522.method_924(var3);
    if (var4 === null) {
        arg0.field_2156++;
        arg0.field_2154 += 2;
        return true;
    }
    let var5: { field_855: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2153[arg0.field_2154++] = (
        FontRenderer.method_828 as ((
            arg0: string,
            arg1: number,
            arg2: { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_828
    )(
        var1,
        var2,
        var4 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 789 obf: bootstrap.ww._ryk._bbn
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2154 -= 2;
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    const var4 = field_6522.method_924(var3);
    if (var4 === null) {
        arg0.field_2156++;
        arg0.field_2154 += 2;
        return true;
    }
    let var5: { field_855: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2153[arg0.field_2154++] = (
        FontRenderer.method_830 as ((
            arg0: string,
            arg1: number,
            arg2: { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_830
    )(
        var1,
        var2,
        var4 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 789 obf: bootstrap.ww._rym._bbn
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    if (arg0.field_2153[--arg0.field_2154] === 1) {
        arg0.field_2155[arg0.field_2156++] = var1;
    } else {
        arg0.field_2155[arg0.field_2156++] = var2;
    }
};

// 789 obf: bootstrap.ww._ryc._bbn
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];

    let var3: number | undefined;
    const var4 = field_6521.method_1784();
    if (var4 !== undefined) {
        const var5 = var4.method_1629();
        if (var5 !== undefined) {
            const var6 = var5.method_1808() as {
                // 789 obf: bootstrap._pjn
                method_1556: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_1556();
            }
        } else {
            var3 = var4.method_2189();
        }
    }
    if (var3 === PlayerGender.field_1583) {
        arg0.field_2155[arg0.field_2156++] = var2;
    } else {
        arg0.field_2155[arg0.field_2156++] = var1;
    }
};

// 789 obf: bootstrap.ww._ryn._bbn
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2155[arg0.field_2156++] = FontRenderer.method_831(var1);
};

// 789 obf: bootstrap.ww._ryp._bbn
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154];
    if (var2 === -1) {
        throw new Error('493 ');
    }
    arg0.field_2155[arg0.field_2156++] = var1 + String.fromCharCode(var2);
};

// 789 obf: bootstrap.ww._ryr._bbn
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = StringTools.method_1145(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._rys._bbn
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = StringTools.method_1143(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._ryu._bbn
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = StringTools.method_1141(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._ryv._bbn
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = StringTools.method_1142(var1) ? 1 : 0;
};

// 789 obf: bootstrap.ww._ryw._bbn
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    if (var1 !== null) {
        arg0.field_2153[arg0.field_2154++] = var1.length;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._ryy._bbn
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2154 -= 2;
    const var2 = arg0.field_2153[arg0.field_2154];
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2155[arg0.field_2156++] = var1.substring(var2, var3);
};

// 789 obf: bootstrap.ww._ryz._bbn
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2155[arg0.field_2156++] = method_5155(var1);
};

// 789 obf: bootstrap.lf.g
method_5155 = (arg0: string): string => {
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

// 789 obf: bootstrap.lf.d
// 789 obf: bootstrap.lf
export class Strings {
    private constructor() {}

    // 789 obf: bootstrap.lf._bi
    // 789 obf: bootstrap.lf.e
    static method_27(
        arg0: {
            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => { method_1808: () => unknown }; method_2189: () => number };
            // 789 obf: bootstrap.clientParameters
            clientParameters: { field_2498: { value: { id: number } } };
        },
        arg1: {
            // 789 obf: bootstrap._yw
            method_924: (arg0: number) => unknown;
        }
    ): void {
        field_6521 = arg0;
        field_6522 = arg1;
    }

    // 789 obf: bootstrap.lf._crb
    static readonly method_3873: (arg0: string) => string = method_5155;
}

// 789 obf: bootstrap.ww._rza._bbn
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2154 -= 2;
    let var2: number | string = arg0.field_2153[arg0.field_2154];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = var1.indexOf(var2, var3);
};

// 789 obf: bootstrap.ww._rzb._bbn
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    const var3 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = var1.indexOf(var2, var3);
};

// 789 obf: bootstrap.ww._rzd._bbn
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 789 obf: bootstrap.ww._rze._bbn
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 789 obf: bootstrap.ww._rzg._bbn
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154] !== 0;
    const var2 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = StringTools.method_1146(var2, 0, var1, field_6521.clientParameters.field_2498.value.id);
};

// 789 obf: bootstrap.ww._rzi._bbn
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = arg0.field_2153[--arg0.field_2154];
    const var3 = field_6522.method_924(var2);
    if (var3 === null) {
        arg0.field_2154++;
        arg0.field_2156++;
        return true;
    }
    let var4: { field_855: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1505 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.field_2153[arg0.field_2154++] = (
        FontRenderer.method_827 as ((
            arg0: string,
            arg1: { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_827
    )(
        var1,
        var3 as { method_813: () => { method_821: (arg0: unknown) => unknown; method_822: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 789 obf: bootstrap.ww._rzk._bbn
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2156 -= 2;
    const var1 = arg0.field_2155[arg0.field_2156];
    const var2 = arg0.field_2155[arg0.field_2156 + 1];
    arg0.field_2153[arg0.field_2154++] = StringTools.method_1149(var1, var2);
};

// 789 obf: bootstrap.ww._rxy._bbn
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2155[arg0.field_2156++] = '<col=' + var1.toString(16) + '>';
};

// 789 obf: bootstrap.ww._rya._bbn
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    arg0.field_2155[arg0.field_2156++] = var1.toLowerCase();
};
