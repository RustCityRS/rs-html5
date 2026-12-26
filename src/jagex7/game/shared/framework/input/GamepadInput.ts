// 858 obf: bootstrap.eb.h
let method_3164: (arg0: number, arg1: number) => void;
// 858 obf: bootstrap.eb.r
let method_3165: (arg0?: unknown) => void;
// 858 obf: bootstrap.eb.o
let method_3166: (arg0?: unknown) => void;

// 858 obf: bootstrap.eb.a
const field_3133 = 0.2;

// 858 obf: bootstrap.eb._wzx
const field_866 = 32767;

// 858 obf: bootstrap.eb.m
// 858 obf: bootstrap.eb
export class GamepadInput {
    private constructor() {}

    // 858 obf: bootstrap.eb._wzo
    static method_845(): number {
        return field_3133;
    }

    // 858 obf: bootstrap.eb._wzq
    static readonly field_861: number = 0;

    // 858 obf: bootstrap.eb._wzr
    static readonly field_862: number = 1;

    // 858 obf: bootstrap.eb._wzt
    static readonly field_863: number = 2;

    // 858 obf: bootstrap.eb._wzu
    static readonly field_864: number = 3;

    // 858 obf: bootstrap.eb._wzv
    static readonly field_865: number = 4;

    // 858 obf: bootstrap.eb._wzx
    static readonly field_866: number = field_866;

    // 858 obf: bootstrap.eb._wzz
    static readonly field_867: number = -32768;

    // 858 obf: bootstrap.eb._xaa
    static readonly field_868: number = field_866 / 5;

    // 858 obf: bootstrap.eb._xab
    static readonly field_869: number = 0;

    // 858 obf: bootstrap.eb._xad
    static readonly field_870: number = 1;

    // 858 obf: bootstrap.eb._xae
    static readonly field_871: number = 2;

    // 858 obf: bootstrap.eb._xaf
    static readonly field_872: number = 255;

    // 858 obf: bootstrap.eb._xag
    static readonly field_873: number = 0;

    // 858 obf: bootstrap.eb._xah
    static readonly field_874: number = 1;

    // 858 obf: bootstrap.eb._xaj
    static readonly field_875: number = 2;

    // 858 obf: bootstrap.eb._xak
    static readonly field_876: number = 3;

    // 858 obf: bootstrap.eb._xal
    static readonly field_877: number = 4;

    // 858 obf: bootstrap.eb._xan
    static readonly field_878: number = 5;

    // 858 obf: bootstrap.eb._xap
    static readonly field_879: number = 6;

    // 858 obf: bootstrap.eb._xaq
    static readonly field_880: number = 7;

    // 858 obf: bootstrap.eb._xas
    static readonly field_881: number = 8;

    // 858 obf: bootstrap.eb._xau
    static readonly field_882: number = 9;

    // 858 obf: bootstrap.eb._xav
    static readonly field_883: number = 10;

    // 858 obf: bootstrap.eb._xaw
    static readonly field_884: number = 11;

    // 858 obf: bootstrap.eb._xay
    static readonly field_885: number = 12;

    // 858 obf: bootstrap.eb._xaz
    static readonly field_886: number = 13;

    // 858 obf: bootstrap.eb._xba
    static readonly field_887: number = 14;

    // 858 obf: bootstrap.eb._xbc
    static readonly field_888: number = 15;

    // 858 obf: bootstrap.eb._xbd
    static readonly field_889: number = 16;

    // 858 obf: bootstrap.eb._xbe
    static readonly field_890: number = 12;

    // 858 obf: bootstrap.eb._xbg
    static readonly field_891: number = 13;

    // 858 obf: bootstrap.eb._xbi
    static readonly field_892: number = 14;

    // 858 obf: bootstrap.eb._xbk
    static readonly field_893: number = 15;

    // 858 obf: bootstrap.eb._xbl
    static readonly field_894: number = 8;

    // 858 obf: bootstrap.eb._xbn
    static readonly field_895: number = 9;

    // 858 obf: bootstrap.eb._xbp
    static readonly field_896: number = 5;

    // 858 obf: bootstrap.eb._xbq
    static readonly field_897: number = 4;

    // 858 obf: bootstrap.eb._xbs
    static readonly field_898: number = 6;

    // 858 obf: bootstrap.eb._xbu
    static readonly field_899: number = 7;

    // 858 obf: bootstrap.eb._xbv
    static readonly field_900: number = 0;

    // 858 obf: bootstrap.eb._xbw
    static readonly field_901: number = 1;

    // 858 obf: bootstrap.eb._xby
    static readonly field_902: number = 2;

    // 858 obf: bootstrap.eb._xca
    static readonly field_903: number = 3;

    // 858 obf: bootstrap.eb._xcc
    static readonly field_904: number = 16;

    // 858 obf: bootstrap.eb._bf
    // 858 obf: bootstrap.eb.d
    static method_7(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = method_3165;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = method_3166;
    }

    // 858 obf: bootstrap.eb._xcd
    static method_846: (arg0?: number) => number | number[];

    // 858 obf: bootstrap.eb._xcf
    static method_847: (arg0?: number) => number | number[];

    // 858 obf: bootstrap.eb._xch
    static method_848: (arg0?: number) => number | number[];

    // 858 obf: bootstrap.eb._pk
    static service: () => void;

    // 858 obf: bootstrap.eb._orj
    static method_849: () => number;

    // 858 obf: bootstrap.eb._xcj
    static method_850: () => number[];

    // 858 obf: bootstrap.eb._xcm
    static method_851: () => { field_905: number; value: number } | undefined;

    // 858 obf: bootstrap.eb._xco
    static method_852: () => void;
}

// 858 obf: bootstrap.eb.j
const field_3135 = new Array<number>(GamepadInput.field_889);

// 858 obf: bootstrap.eb._xcd
GamepadInput.method_846 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_3135[arg0];
    }
    return field_3135;
};
// 858 obf: bootstrap.eb.q
const field_3136 = new Array<number>(GamepadInput.field_865);

// 858 obf: bootstrap.eb._xcf
GamepadInput.method_847 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_3136[arg0] / GamepadInput.field_866;
    }
    return field_3136;
};
// 858 obf: bootstrap.eb.n
const field_3137 = new Array<number>(GamepadInput.field_871);

// 858 obf: bootstrap.eb._xch
GamepadInput.method_848 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_3137[arg0];
    }
    return field_3137;
};

// 858 obf: bootstrap.eb.g
const method_3168 = (arg0: number) => {
    if (arg0 === GamepadInput.field_873) {
        return GamepadInput.field_890;
    }
    if (arg0 === GamepadInput.field_874) {
        return GamepadInput.field_891;
    }
    if (arg0 === GamepadInput.field_875) {
        return GamepadInput.field_892;
    }
    if (arg0 === GamepadInput.field_876) {
        return GamepadInput.field_893;
    }
    if (arg0 === GamepadInput.field_877) {
        return GamepadInput.field_894;
    }
    if (arg0 === GamepadInput.field_878) {
        return GamepadInput.field_895;
    }
    if (arg0 === GamepadInput.field_881) {
        return GamepadInput.field_896;
    }
    if (arg0 === GamepadInput.field_882) {
        return GamepadInput.field_897;
    }
    if (arg0 === GamepadInput.field_883) {
        return GamepadInput.field_898;
    }
    if (arg0 === GamepadInput.field_884) {
        return GamepadInput.field_899;
    }
    if (arg0 === GamepadInput.field_885) {
        return GamepadInput.field_900;
    }
    if (arg0 === GamepadInput.field_886) {
        return GamepadInput.field_901;
    }
    if (arg0 === GamepadInput.field_887) {
        return GamepadInput.field_902;
    }
    if (arg0 === GamepadInput.field_888) {
        return GamepadInput.field_903;
    }
};

// 858 obf: bootstrap.eb.b
const method_3169 = (): void => {
    const var1 = navigator.getGamepads();
    const var2 = var1[0];
    // Note: "&& x !== null" is an addition.
    if (var2 !== undefined && var2 !== null) {
        for (let var3 = 0; var3 < var2.buttons.length; var3++) {
            const var4 = var2.buttons[var3].value;
            if (var3 === GamepadInput.field_879) {
                field_3137[GamepadInput.field_869] = var4 * GamepadInput.field_872;
            } else if (var3 === GamepadInput.field_880) {
                field_3137[GamepadInput.field_870] = var4 * GamepadInput.field_872;
            } else if (var4 !== field_3135[var3]) {
                method_3164(method_3168(var3)!, var4);
                field_3135[var3] = var4;
            }
        }
        for (let var5 = 0; var5 < var2.axes.length; var5++) {
            let var6 = var2.axes[var5];
            if (var5 === GamepadInput.field_862 || var5 === GamepadInput.field_864) {
                var6 = -var6;
            }
            field_3136[var5] = var6 * GamepadInput.field_866;
        }
    }
};
// 858 obf: bootstrap.eb._pk
GamepadInput.service = method_3169;
// 858 obf: bootstrap.eb.k
let field_3138 = 0;

// 858 obf: bootstrap.eb._orj
GamepadInput.method_849 = (): number => field_3138;
// 858 obf: bootstrap.eb.s
const field_3139 = new Array<number>(GamepadInput.field_889);

// 858 obf: bootstrap.eb._xcj
GamepadInput.method_850 = () => field_3139;
// 858 obf: bootstrap.eb.c
const field_3140 = new Array<{ field_905: number; value: number }>(GamepadInput.field_889);
// 858 obf: bootstrap.eb.i
let field_3141 = 0;
// 858 obf: bootstrap.eb.e
let field_3142 = 0;

// 858 obf: bootstrap.eb.h
method_3164 = (arg0: number, arg1: number): void => {
    field_3138 += arg1 > 0 ? 1 : -1;
    field_3139[arg0] = arg1;
    if (field_3140[field_3141] === undefined) {
        field_3140[field_3141] = {} as { field_905: number; value: number };
    }
    field_3140[field_3141].field_905 = arg0;
    field_3140[field_3141].value = arg1;
    field_3141++;
    if (field_3141 >= field_3140.length) {
        field_3141 = 0;
    }
    if (field_3141 === field_3142) {
        field_3142++;
        if (field_3142 >= field_3140.length) {
            field_3142 = 0;
        }
    }
};

// 858 obf: bootstrap.eb._xcm
GamepadInput.method_851 = () => {
    if (field_3142 === field_3141) {
        return undefined;
    } else {
        return field_3140[field_3142];
    }
};

// 858 obf: bootstrap.eb._xco
GamepadInput.method_852 = (): void => {
    if (field_3142 !== field_3141) {
        field_3142++;
        if (field_3142 >= field_3140.length) {
            field_3142 = 0;
        }
    }
};

// 858 obf: bootstrap.eb.r
method_3165 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.eb.o
method_3166 = (arg0?: unknown): void => {};
