import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 831 obf: bootstrap.zb.h
let method_4809: (arg0: string) => string;

// 831 obf: bootstrap.zb.c
let field_6129: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => { method_1852: () => unknown }; method_2935: () => number };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } } };
};
// 831 obf: bootstrap.zb.b
let field_6130: {
    // 831 obf: bootstrap._baa
    method_1406: (arg0: number) => unknown;
};
// 831 obf: bootstrap.zb.a
const field_6131 = '<'.charCodeAt(0);
// 831 obf: bootstrap.zb.e
const field_6132 = '>'.charCodeAt(0);

// 831 obf: bootstrap.re._srd._bcq
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = var1 + var2;
};

// 831 obf: bootstrap.re._sre._bcq
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    arg0.field_641[arg0.field_642++] = var1 + var2;
};

// 831 obf: bootstrap.re._srg._bcq
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = var1 + var2;
};

// 831 obf: bootstrap.re._srm._bcq
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = '' + var1;
};

// 831 obf: bootstrap.re._sro._bcq
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._wei
        field_641: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_642 -= 2;
    arg0.field_639[arg0.field_640++] = arg0.field_641[arg0.field_642].localeCompare(arg0.field_641[arg0.field_642 + 1]);
};

// 831 obf: bootstrap.re._srq._bcq
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_640 -= 2;
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = field_6130.method_1406(var3);
    if (var4 === null) {
        arg0.field_642++;
        arg0.field_640 += 2;
        return true;
    }
    let var5: { field_1838: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_639[arg0.field_640++] = (
        FontRenderer.method_1399 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1399
    )(
        var1,
        var2,
        var4 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 831 obf: bootstrap.re._srr._bcq
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_640 -= 2;
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = field_6130.method_1406(var3);
    if (var4 === null) {
        arg0.field_642++;
        arg0.field_640 += 2;
        return true;
    }
    let var5: { field_1838: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_639[arg0.field_640++] = (
        FontRenderer.method_1402 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_1402
    )(
        var1,
        var2,
        var4 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 831 obf: bootstrap.re._srs._bcq
ClientScriptOpCode._paraline.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_640 -= 3;
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    const var4 = arg0.field_639[arg0.field_640 + 2];
    const var5 = field_6130.method_1406(var3);
    if (var5 === null) {
        arg0.field_642++;
        arg0.field_640 += 3;
        return true;
    }
    let var6: { field_1838: unknown; width: unknown; height: unknown }[] | null;
    {
        var6 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var6 === null) {
            var6 = null;
        }
    }
    const var7 = (
        FontRenderer.method_1400 as ((
            arg0: string,
            arg1: number,
            arg2: {
                method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg3: typeof var6,
            arg4: number
        ) => string | undefined) &
            typeof FontRenderer.method_1400
    )(
        var1,
        var2,
        var5 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } },
        var6,
        var4
    );
    arg0.field_641[arg0.field_642++] = var7 ?? '';
};

// 831 obf: bootstrap.re._srt._bcq
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    if (arg0.field_639[--arg0.field_640] === 1) {
        arg0.field_641[arg0.field_642++] = var1;
    } else {
        arg0.field_641[arg0.field_642++] = var2;
    }
};

// 831 obf: bootstrap.re._srl._bcq
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];

    let var3: number | undefined;
    const var4 = field_6129.method_1810();
    if (var4 !== undefined) {
        const var5 = var4.method_1690();
        if (var5 !== undefined) {
            const var6 = var5.method_1852() as {
                // 831 obf: bootstrap._pyw
                method_1840: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_1840();
            }
        } else {
            var3 = var4.method_2935();
        }
    }
    if (var3 === PlayerGender.field_2297) {
        arg0.field_641[arg0.field_642++] = var2;
    } else {
        arg0.field_641[arg0.field_642++] = var1;
    }
};

// 831 obf: bootstrap.re._srv._bcq
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_641[arg0.field_642++] = FontRenderer.method_1403(var1);
};

// 831 obf: bootstrap.re._srx._bcq
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640];
    if (var2 === -1) {
        throw new Error('51 ');
    }
    arg0.field_641[arg0.field_642++] = var1 + String.fromCharCode(var2);
};

// 831 obf: bootstrap.re._sry._bcq
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = StringTools.method_52(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._ssa._bcq
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = StringTools.method_50(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._ssb._bcq
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = StringTools.method_48(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._ssd._bcq
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = StringTools.method_49(var1) ? 1 : 0;
};

// 831 obf: bootstrap.re._sse._bcq
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    if (var1 !== null) {
        arg0.field_639[arg0.field_640++] = var1.length;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._ssg._bcq
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_640 -= 2;
    const var2 = arg0.field_639[arg0.field_640];
    const var3 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_641[arg0.field_642++] = var1.substring(var2, var3);
};

// 831 obf: bootstrap.re._ssh._bcq
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_641[arg0.field_642++] = method_4809(var1);
};

// 831 obf: bootstrap.zb.h
method_4809 = (arg0: string): string => {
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

// 831 obf: bootstrap.zb.d
// 831 obf: bootstrap.zb
export class Strings {
    private constructor() {}

    // 831 obf: bootstrap.zb._bg
    // 831 obf: bootstrap.zb.g
    static method_21(
        arg0: {
            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => { method_1852: () => unknown }; method_2935: () => number };
            // 831 obf: bootstrap.clientParameters
            clientParameters: { field_2699: { value: { id: number } } };
        },
        arg1: {
            // 831 obf: bootstrap._baa
            method_1406: (arg0: number) => unknown;
        }
    ): void {
        field_6129 = arg0;
        field_6130 = arg1;
    }

    // 831 obf: bootstrap.zb._csn
    static readonly method_2936: (arg0: string) => string = method_4809;
}

// 831 obf: bootstrap.re._ssj._bcq
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_640 -= 2;
    let var2: number | string = arg0.field_639[arg0.field_640];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = var1.indexOf(var2, var3);
};

// 831 obf: bootstrap.re._ssk._bcq
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._wei
        field_641: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    const var3 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = var1.indexOf(var2, var3);
};

// 831 obf: bootstrap.re._ssm._bcq
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 831 obf: bootstrap.re._ssn._bcq
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 831 obf: bootstrap.re._sso._bcq
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640] !== 0;
    const var2 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = StringTools.method_53(var2, 0, var1, field_6129.clientParameters.field_2699.value.id);
};

// 831 obf: bootstrap.re._ssp._bcq
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_641[--arg0.field_642];
    const var2 = arg0.field_639[--arg0.field_640];
    const var3 = field_6130.method_1406(var2);
    if (var3 === null) {
        arg0.field_640++;
        arg0.field_642++;
        return true;
    }
    let var4: { field_1838: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2186 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.field_639[arg0.field_640++] = (
        FontRenderer.method_1398 as ((
            arg0: string,
            arg1: {
                method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown };
            },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_1398
    )(
        var1,
        var3 as { method_1385: () => { method_1393: (arg0: unknown) => unknown; method_1394: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 831 obf: bootstrap.re._ssq._bcq
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    arg0.field_639[arg0.field_640++] = StringTools.method_56(var1, var2);
};

// 831 obf: bootstrap.re._srh._bcq
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = '<col=' + var1.toString(16) + '>';
};

// 831 obf: bootstrap.re._sri._bcq
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_641[arg0.field_642++] = var1.toLowerCase();
};
