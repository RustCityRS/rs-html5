import { StringTools_ } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 780 obf: bootstrap.zt.b
let field_5892: {
    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => { method_2426: () => unknown }; method_3211: () => number };
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } } };
};
// 780 obf: bootstrap.zt.f
let field_5893: {
    // 780 obf: bootstrap._zi
    method_765: (arg0: number) => unknown;
};

// 780 obf: bootstrap.zt.c
// 780 obf: bootstrap.zt
export class Strings {
    // 780 obf: bootstrap.zt.a
    static readonly #field_5894 = '<'.charCodeAt(0);

    // 780 obf: bootstrap.zt.e
    static readonly #field_5895 = '>'.charCodeAt(0);

    private constructor() {}

    // 780 obf: bootstrap.zt._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => { method_2426: () => unknown }; method_3211: () => number };
            // 780 obf: bootstrap.clientParameters
            clientParameters: { field_2010: { value: { id: number } } };
        },
        arg1: {
            // 780 obf: bootstrap._zi
            method_765: (arg0: number) => unknown;
        }
    ): void {
        field_5892 = arg0;
        field_5893 = arg1;
    }
}

// 780 obf: bootstrap.bfm._rot._bce
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = var1 + var2;
};

// 780 obf: bootstrap.bfm._rou._bce
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    arg0.field_2000[arg0.field_2001++] = var1 + var2;
};

// 780 obf: bootstrap.bfm._rov._bce
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = var1 + var2;
};

// 780 obf: bootstrap.bfm._rpd._bce
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = '' + var1;
};

// 780 obf: bootstrap.bfm._rpf._bce
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._urk
        field_2000: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_2001 -= 2;
    arg0.field_1998[arg0.field_1999++] = arg0.field_2000[arg0.field_2001].localeCompare(arg0.field_2000[arg0.field_2001 + 1]);
};

// 780 obf: bootstrap.bfm._rph._bce
ClientScriptOpCode.field_1963.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1999 -= 2;
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    const var4 = field_5893.method_765(var3);
    if (var4 === null) {
        arg0.field_2001++;
        arg0.field_1999 += 2;
        return true;
    }
    let var5 = HardCodedSprites.method_2586(
        HardCodedSprites.field_3032.field_3039 as {
            field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
            field_327: unknown;
        }
    );
    if (var5 === null) {
        var5 = null;
    }
    arg0.field_1998[arg0.field_1999++] = (
        FontRenderer.method_247 as ((
            arg0: string,
            arg1: number,
            arg2: { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_247
    )(
        var1,
        var2,
        var4 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 780 obf: bootstrap.bfm._rpj._bce
ClientScriptOpCode.field_1964.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1999 -= 2;
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    const var4 = field_5893.method_765(var3);
    if (var4 === null) {
        arg0.field_2001++;
        arg0.field_1999 += 2;
        return true;
    }
    let var5 = HardCodedSprites.method_2586(
        HardCodedSprites.field_3032.field_3039 as {
            field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
            field_327: unknown;
        }
    );
    if (var5 === null) {
        var5 = null;
    }
    arg0.field_1998[arg0.field_1999++] = (
        FontRenderer.method_249 as ((
            arg0: string,
            arg1: number,
            arg2: { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_249
    )(
        var1,
        var2,
        var4 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 780 obf: bootstrap.bfm._rpl._bce
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    if (arg0.field_1998[--arg0.field_1999] === 1) {
        arg0.field_2000[arg0.field_2001++] = var1;
    } else {
        arg0.field_2000[arg0.field_2001++] = var2;
    }
};

// 780 obf: bootstrap.bfm._rpb._bce
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];

    let var3: number | undefined;
    const var4 = field_5892.method_1523();
    if (var4 !== undefined) {
        const var5 = var4.method_1481();
        if (var5 !== undefined) {
            const var6 = var5.method_2426() as {
                // 780 obf: bootstrap._pcr
                method_2062: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_2062();
            }
        } else {
            var3 = var4.method_3211();
        }
    }
    if (var3 === PlayerGender.field_2726) {
        arg0.field_2000[arg0.field_2001++] = var2;
    } else {
        arg0.field_2000[arg0.field_2001++] = var1;
    }
};

// 780 obf: bootstrap.bfm._rpn._bce
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_2000[arg0.field_2001++] = FontRenderer.method_250(var1);
};

// 780 obf: bootstrap.bfm._rpo._bce
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999];
    if (var2 === -1) {
        throw new Error('679 ');
    }
    arg0.field_2000[arg0.field_2001++] = var1 + String.fromCharCode(var2);
};

// 780 obf: bootstrap.bfm._rpp._bce
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = StringTools_.method_483(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rpr._bce
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = StringTools_.method_481(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rpt._bce
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = StringTools_.method_479(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rpu._bce
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = StringTools_.method_480(var1) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rpw._bce
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    if (var1 !== null) {
        arg0.field_1998[arg0.field_1999++] = var1.length;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._rpy._bce
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1999 -= 2;
    const var2 = arg0.field_1998[arg0.field_1999];
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_2000[arg0.field_2001++] = var1.substring(var2, var3);
};

// 780 obf: bootstrap.bfm._rpz._bce
ClientScriptOpCode.field_1965.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    let var2 = '';
    let var3 = false;
    for (let var4 = 0; var4 < var1.length; var4++) {
        const var5 = var1.charAt(var4);
        if (var5 === '<') {
            var3 = true;
        } else if (var5 === '>') {
            var3 = false;
        } else if (!var3) {
            var2 += var5;
        }
    }
    arg0.field_2000[arg0.field_2001++] = var2;
};

// 780 obf: bootstrap.bfm._rqa._bce
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_1999 -= 2;
    let var2: number | string = arg0.field_1998[arg0.field_1999];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = var1.indexOf(var2, var3);
};

// 780 obf: bootstrap.bfm._rqc._bce
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    const var3 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = var1.indexOf(var2, var3);
};

// 780 obf: bootstrap.bfm._rqd._bce
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 780 obf: bootstrap.bfm._rqe._bce
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 780 obf: bootstrap.bfm._rqf._bce
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999] !== 0;
    const var2 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = StringTools_.method_484(var2, 0, var1, field_5892.clientParameters.field_2010.value.id);
};

// 780 obf: bootstrap.bfm._rqg._bce
ClientScriptOpCode.field_1966.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = arg0.field_1998[--arg0.field_1999];
    const var3 = field_5893.method_765(var2);
    if (var3 === null) {
        arg0.field_1999++;
        arg0.field_2001++;
        return true;
    }
    let var4 = HardCodedSprites.method_2586(
        HardCodedSprites.field_3032.field_3039 as {
            field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
            field_327: unknown;
        }
    );
    if (var4 === null) {
        var4 = null;
    }
    arg0.field_1998[arg0.field_1999++] = (
        FontRenderer.method_246 as ((
            arg0: string,
            arg1: { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_246
    )(
        var1,
        var3 as { method_229: () => { method_237: (arg0: unknown) => unknown; method_238: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 780 obf: bootstrap.bfm._rqh._bce
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2001 -= 2;
    const var1 = arg0.field_2000[arg0.field_2001];
    const var2 = arg0.field_2000[arg0.field_2001 + 1];
    arg0.field_1998[arg0.field_1999++] = StringTools_.method_487(var1, var2);
};

// 780 obf: bootstrap.bfm._rox._bce
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2000[arg0.field_2001++] = '<col=' + var1.toString(16) + '>';
};

// 780 obf: bootstrap.bfm._roy._bce
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    arg0.field_2000[arg0.field_2001++] = var1.toLowerCase();
};
