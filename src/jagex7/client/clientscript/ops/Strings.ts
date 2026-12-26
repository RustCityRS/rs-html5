import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 822 obf: bootstrap.boj.d
let method_4969: (arg0: string) => string;

// 822 obf: bootstrap.boj.b
let field_6410: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => { method_1837: () => unknown }; method_1926: () => number };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } } };
};
// 822 obf: bootstrap.boj.c
let field_6411: {
    // 822 obf: bootstrap._zi
    method_783: (arg0: number) => unknown;
};
// 822 obf: bootstrap.boj.a
const field_6412 = '<'.charCodeAt(0);
// 822 obf: bootstrap.boj.g
const field_6413 = '>'.charCodeAt(0);

// 822 obf: bootstrap.wt._sht._bcg
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = var1 + var2;
};

// 822 obf: bootstrap.wt._shv._bcg
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    arg0.field_2681[arg0.field_2682++] = var1 + var2;
};

// 822 obf: bootstrap.wt._shx._bcg
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = var1 + var2;
};

// 822 obf: bootstrap.wt._sig._bcg
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = '' + var1;
};

// 822 obf: bootstrap.wt._sii._bcg
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._vuf
        field_2681: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_2682 -= 2;
    arg0.field_2679[arg0.field_2680++] = arg0.field_2681[arg0.field_2682].localeCompare(arg0.field_2681[arg0.field_2682 + 1]);
};

// 822 obf: bootstrap.wt._sij._bcg
ClientScriptOpCode._paraheight.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2680 -= 2;
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    const var4 = field_6411.method_783(var3);
    if (var4 === null) {
        arg0.field_2682++;
        arg0.field_2680 += 2;
        return true;
    }
    let var5: { field_837: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2679[arg0.field_2680++] = (
        FontRenderer.method_777 as ((
            arg0: string,
            arg1: number,
            arg2: { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_777
    )(
        var1,
        var2,
        var4 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 822 obf: bootstrap.wt._sik._bcg
ClientScriptOpCode._parawidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2680 -= 2;
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    const var4 = field_6411.method_783(var3);
    if (var4 === null) {
        arg0.field_2682++;
        arg0.field_2680 += 2;
        return true;
    }
    let var5: { field_837: unknown; width: unknown; height: unknown }[] | null;
    {
        var5 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var5 === null) {
            var5 = null;
        }
    }
    arg0.field_2679[arg0.field_2680++] = (
        FontRenderer.method_779 as ((
            arg0: string,
            arg1: number,
            arg2: { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_779
    )(
        var1,
        var2,
        var4 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 822 obf: bootstrap.wt._sil._bcg
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    if (arg0.field_2679[--arg0.field_2680] === 1) {
        arg0.field_2681[arg0.field_2682++] = var1;
    } else {
        arg0.field_2681[arg0.field_2682++] = var2;
    }
};

// 822 obf: bootstrap.wt._sie._bcg
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];

    let var3: number | undefined;
    const var4 = field_6410.method_1809();
    if (var4 !== undefined) {
        const var5 = var4.method_1608();
        if (var5 !== undefined) {
            const var6 = var5.method_1837() as {
                // 822 obf: bootstrap._prk
                method_1577: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_1577();
            }
        } else {
            var3 = var4.method_1926();
        }
    }
    if (var3 === PlayerGender.field_1559) {
        arg0.field_2681[arg0.field_2682++] = var2;
    } else {
        arg0.field_2681[arg0.field_2682++] = var1;
    }
};

// 822 obf: bootstrap.wt._sim._bcg
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2681[arg0.field_2682++] = FontRenderer.method_780(var1);
};

// 822 obf: bootstrap.wt._sio._bcg
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680];
    if (var2 === -1) {
        throw new Error('788 ');
    }
    arg0.field_2681[arg0.field_2682++] = var1 + String.fromCharCode(var2);
};

// 822 obf: bootstrap.wt._sip._bcg
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = StringTools.method_1436(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._sir._bcg
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = StringTools.method_1434(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._sis._bcg
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = StringTools.method_1432(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._siu._bcg
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = StringTools.method_1433(var1) ? 1 : 0;
};

// 822 obf: bootstrap.wt._siv._bcg
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    if (var1 !== null) {
        arg0.field_2679[arg0.field_2680++] = var1.length;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._siw._bcg
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2680 -= 2;
    const var2 = arg0.field_2679[arg0.field_2680];
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2681[arg0.field_2682++] = var1.substring(var2, var3);
};

// 822 obf: bootstrap.wt._siy._bcg
ClientScriptOpCode._removetags.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2681[arg0.field_2682++] = method_4969(var1);
};

// 822 obf: bootstrap.boj.d
method_4969 = (arg0: string): string => {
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

// 822 obf: bootstrap.boj.e
// 822 obf: bootstrap.boj
export class Strings {
    private constructor() {}

    // 822 obf: bootstrap.boj._bg
    // 822 obf: bootstrap.boj.h
    static method_1(
        arg0: {
            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => { method_1837: () => unknown }; method_1926: () => number };
            // 822 obf: bootstrap.clientParameters
            clientParameters: { field_2564: { value: { id: number } } };
        },
        arg1: {
            // 822 obf: bootstrap._zi
            method_783: (arg0: number) => unknown;
        }
    ): void {
        field_6410 = arg0;
        field_6411 = arg1;
    }

    // 822 obf: bootstrap.boj._crq
    static readonly method_3680: (arg0: string) => string = method_4969;
}

// 822 obf: bootstrap.wt._sja._bcg
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2680 -= 2;
    let var2: number | string = arg0.field_2679[arg0.field_2680];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = var1.indexOf(var2, var3);
};

// 822 obf: bootstrap.wt._sjb._bcg
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vuf
        field_2681: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    const var3 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = var1.indexOf(var2, var3);
};

// 822 obf: bootstrap.wt._sjd._bcg
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 822 obf: bootstrap.wt._sjf._bcg
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 822 obf: bootstrap.wt._sjg._bcg
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680] !== 0;
    const var2 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = StringTools.method_1437(var2, 0, var1, field_6410.clientParameters.field_2564.value.id);
};

// 822 obf: bootstrap.wt._sjh._bcg
ClientScriptOpCode._stringwidth.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    const var2 = arg0.field_2679[--arg0.field_2680];
    const var3 = field_6411.method_783(var2);
    if (var3 === null) {
        arg0.field_2680++;
        arg0.field_2682++;
        return true;
    }
    let var4: { field_837: unknown; width: unknown; height: unknown }[] | null;
    {
        var4 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1753 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var4 === null) {
            var4 = null;
        }
    }
    arg0.field_2679[arg0.field_2680++] = (
        FontRenderer.method_776 as ((
            arg0: string,
            arg1: { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_776
    )(
        var1,
        var3 as { method_763: () => { method_771: (arg0: unknown) => unknown; method_772: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 822 obf: bootstrap.wt._sjj._bcg
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    arg0.field_2679[arg0.field_2680++] = StringTools.method_1440(var1, var2);
};

// 822 obf: bootstrap.wt._shz._bcg
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = '<col=' + var1.toString(16) + '>';
};

// 822 obf: bootstrap.wt._sia._bcg
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2681[arg0.field_2682++] = var1.toLowerCase();
};
