import { StringTools } from '../../../core/stringtools/StringTools';
import { PlayerGender } from '../../../game/runetek5/player/PlayerGender';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';

// 783 obf: bootstrap.bjl.c
let field_5675: {
    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => { method_2478: () => unknown }; method_1751: () => number };
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } } };
};
// 783 obf: bootstrap.bjl.b
let field_5676: {
    // 783 obf: bootstrap._zb
    method_1144: (arg0: number) => unknown;
};

// 783 obf: bootstrap.bjl.d
// 783 obf: bootstrap.bjl
export class Strings {
    // 783 obf: bootstrap.bjl.a
    static readonly #field_5677 = '<'.charCodeAt(0);

    // 783 obf: bootstrap.bjl.e
    static readonly #field_5678 = '>'.charCodeAt(0);

    private constructor() {}

    // 783 obf: bootstrap.bjl._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => { method_2478: () => unknown }; method_1751: () => number };
            // 783 obf: bootstrap.clientParameters
            clientParameters: { field_2271: { value: { id: number } } };
        },
        arg1: {
            // 783 obf: bootstrap._zb
            method_1144: (arg0: number) => unknown;
        }
    ): void {
        field_5675 = arg0;
        field_5676 = arg1;
    }
}

// 783 obf: bootstrap.bfl._rpi._bbq
ClientScriptOpCode._append_num.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = var1 + var2;
};

// 783 obf: bootstrap.bfl._rpj._bbq
ClientScriptOpCode._append.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    arg0.field_824[arg0.field_825++] = var1 + var2;
};

// 783 obf: bootstrap.bfl._rpl._bbq
ClientScriptOpCode._append_signnum.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = var1 + var2;
};

// 783 obf: bootstrap.bfl._rps._bbq
ClientScriptOpCode._tostring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = '' + var1;
};

// 783 obf: bootstrap.bfl._rpu._bbq
ClientScriptOpCode._compare.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._usu
        field_824: { localeCompare: (arg0: unknown) => unknown }[];
    }
): void => {
    arg0.field_825 -= 2;
    arg0.field_822[arg0.field_823++] = arg0.field_824[arg0.field_825].localeCompare(arg0.field_824[arg0.field_825 + 1]);
};

// 783 obf: bootstrap.bfl._rpw._bbq
ClientScriptOpCode.field_785.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_823 -= 2;
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    const var4 = field_5676.method_1144(var3);
    if (var4 === null) {
        arg0.field_825++;
        arg0.field_823 += 2;
        return true;
    }
    let var5 = HardCodedSprites.method_2169(
        HardCodedSprites.field_2635.field_2642 as {
            field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
            field_634: unknown;
        }
    );
    if (var5 === null) {
        var5 = null;
    }
    arg0.field_822[arg0.field_823++] = (
        FontRenderer.method_788 as ((
            arg0: string,
            arg1: number,
            arg2: { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_788
    )(
        var1,
        var2,
        var4 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 783 obf: bootstrap.bfl._rpx._bbq
ClientScriptOpCode.field_786.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_823 -= 2;
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    const var4 = field_5676.method_1144(var3);
    if (var4 === null) {
        arg0.field_825++;
        arg0.field_823 += 2;
        return true;
    }
    let var5 = HardCodedSprites.method_2169(
        HardCodedSprites.field_2635.field_2642 as {
            field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
            field_634: unknown;
        }
    );
    if (var5 === null) {
        var5 = null;
    }
    arg0.field_822[arg0.field_823++] = (
        FontRenderer.method_790 as ((
            arg0: string,
            arg1: number,
            arg2: { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
            arg3: typeof var5
        ) => number) &
            typeof FontRenderer.method_790
    )(
        var1,
        var2,
        var4 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
        var5
    );
};

// 783 obf: bootstrap.bfl._rpy._bbq
ClientScriptOpCode._text_switch.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    if (arg0.field_822[--arg0.field_823] === 1) {
        arg0.field_824[arg0.field_825++] = var1;
    } else {
        arg0.field_824[arg0.field_825++] = var2;
    }
};

// 783 obf: bootstrap.bfl._rpq._bbq
ClientScriptOpCode._text_gender.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];

    let var3: number | undefined;
    const var4 = field_5675.method_1744();
    if (var4 !== undefined) {
        const var5 = var4.method_1748();
        if (var5 !== undefined) {
            const var6 = var5.method_2478() as {
                // 783 obf: bootstrap._pby
                method_2466: () => number;
            };
            if (var6 !== null) {
                var3 = var6.method_2466();
            }
        } else {
            var3 = var4.method_1751();
        }
    }
    if (var3 === PlayerGender.field_2890) {
        arg0.field_824[arg0.field_825++] = var2;
    } else {
        arg0.field_824[arg0.field_825++] = var1;
    }
};

// 783 obf: bootstrap.bfl._rpz._bbq
ClientScriptOpCode._escape.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_824[arg0.field_825++] = FontRenderer.method_791(var1);
};

// 783 obf: bootstrap.bfl._rqa._bbq
ClientScriptOpCode._append_char.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823];
    if (var2 === -1) {
        throw new Error('955 ');
    }
    arg0.field_824[arg0.field_825++] = var1 + String.fromCharCode(var2);
};

// 783 obf: bootstrap.bfl._rqc._bbq
ClientScriptOpCode._char_isprintable.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = StringTools.method_419(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rqe._bbq
ClientScriptOpCode._char_isalphanumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = StringTools.method_417(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rqg._bbq
ClientScriptOpCode._char_isalpha.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = StringTools.method_415(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rqh._bbq
ClientScriptOpCode._char_isnumeric.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = StringTools.method_416(var1) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rqi._bbq
ClientScriptOpCode._string_length.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    if (var1 !== null) {
        arg0.field_822[arg0.field_823++] = var1.length;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rqk._bbq
ClientScriptOpCode._substring.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_823 -= 2;
    const var2 = arg0.field_822[arg0.field_823];
    const var3 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_824[arg0.field_825++] = var1.substring(var2, var3);
};

// 783 obf: bootstrap.bfl._rql._bbq
ClientScriptOpCode.field_787.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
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
    arg0.field_824[arg0.field_825++] = var2;
};

// 783 obf: bootstrap.bfl._rqn._bbq
ClientScriptOpCode._string_indexof_char.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { indexOf: (arg0: number | string, arg1: number) => number }[];
    }
): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_823 -= 2;
    let var2: number | string = arg0.field_822[arg0.field_823];
    var2 = String.fromCharCode(var2);
    const var3 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = var1.indexOf(var2, var3);
};

// 783 obf: bootstrap.bfl._rqp._bbq
ClientScriptOpCode._string_indexof_string.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: { indexOf: (arg0: unknown, arg1: number) => number }[];
    }
): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    const var3 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = var1.indexOf(var2, var3);
};

// 783 obf: bootstrap.bfl._rqr._bbq
ClientScriptOpCode._char_tolowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = String.fromCharCode(var1).toLowerCase().charCodeAt(0);
};

// 783 obf: bootstrap.bfl._rqs._bbq
ClientScriptOpCode._char_touppercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = String.fromCharCode(var1).toUpperCase().charCodeAt(0);
};

// 783 obf: bootstrap.bfl._rqu._bbq
ClientScriptOpCode._tostring_localised.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823] !== 0;
    const var2 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = StringTools.method_420(var2, 0, var1, field_5675.clientParameters.field_2271.value.id);
};

// 783 obf: bootstrap.bfl._rqw._bbq
ClientScriptOpCode.field_788.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = arg0.field_822[--arg0.field_823];
    const var3 = field_5676.method_1144(var2);
    if (var3 === null) {
        arg0.field_823++;
        arg0.field_825++;
        return true;
    }
    let var4 = HardCodedSprites.method_2169(
        HardCodedSprites.field_2635.field_2642 as {
            field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
            field_634: unknown;
        }
    );
    if (var4 === null) {
        var4 = null;
    }
    arg0.field_822[arg0.field_823++] = (
        FontRenderer.method_787 as ((
            arg0: string,
            arg1: { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
            arg2: typeof var4
        ) => number) &
            typeof FontRenderer.method_787
    )(
        var1,
        var3 as { method_772: () => { method_780: (arg0: unknown) => unknown; method_781: (arg0: unknown, arg1: unknown) => unknown } },
        var4
    );
};

// 783 obf: bootstrap.bfl._rqy._bbq
ClientScriptOpCode._string_distance.execute = (arg0: ClientScriptState): void => {
    arg0.field_825 -= 2;
    const var1 = arg0.field_824[arg0.field_825];
    const var2 = arg0.field_824[arg0.field_825 + 1];
    arg0.field_822[arg0.field_823++] = StringTools.method_423(var1, var2);
};

// 783 obf: bootstrap.bfl._rpm._bbq
ClientScriptOpCode._get_col_tag.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_824[arg0.field_825++] = '<col=' + var1.toString(16) + '>';
};

// 783 obf: bootstrap.bfl._rpn._bbq
ClientScriptOpCode._lowercase.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    arg0.field_824[arg0.field_825++] = var1.toLowerCase();
};
