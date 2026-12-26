// 855 obf: bootstrap.bbr.g
let method_4088: (arg0: number, arg1: number) => void;
// 855 obf: bootstrap.bbr.q
let method_4089: (arg0?: unknown) => void;
// 855 obf: bootstrap.bbr.n
let method_4090: (arg0?: unknown) => void;

// 855 obf: bootstrap.bbr.a
const field_4421 = 0.2;

// 855 obf: bootstrap.bbr._xap
const field_457 = 32767;

// 855 obf: bootstrap.bbr.k
// 855 obf: bootstrap.bbr
export class GamepadInput {
    private constructor() {}

    // 855 obf: bootstrap.bbr._xai
    static method_274(): number {
        return field_4421;
    }

    // 855 obf: bootstrap.bbr._xaj
    static readonly field_452: number = 0;

    // 855 obf: bootstrap.bbr._xak
    static readonly field_453: number = 1;

    // 855 obf: bootstrap.bbr._xal
    static readonly field_454: number = 2;

    // 855 obf: bootstrap.bbr._xam
    static readonly field_455: number = 3;

    // 855 obf: bootstrap.bbr._xao
    static readonly field_456: number = 4;

    // 855 obf: bootstrap.bbr._xap
    static readonly field_457: number = field_457;

    // 855 obf: bootstrap.bbr._xaq
    static readonly field_458: number = -32768;

    // 855 obf: bootstrap.bbr._xas
    static readonly field_459: number = field_457 / 5;

    // 855 obf: bootstrap.bbr._xat
    static readonly field_460: number = 0;

    // 855 obf: bootstrap.bbr._xav
    static readonly field_461: number = 1;

    // 855 obf: bootstrap.bbr._xax
    static readonly field_462: number = 2;

    // 855 obf: bootstrap.bbr._xaz
    static readonly field_463: number = 255;

    // 855 obf: bootstrap.bbr._xbb
    static readonly field_464: number = 0;

    // 855 obf: bootstrap.bbr._xbd
    static readonly field_465: number = 1;

    // 855 obf: bootstrap.bbr._xbf
    static readonly field_466: number = 2;

    // 855 obf: bootstrap.bbr._xbh
    static readonly field_467: number = 3;

    // 855 obf: bootstrap.bbr._xbi
    static readonly field_468: number = 4;

    // 855 obf: bootstrap.bbr._xbj
    static readonly field_469: number = 5;

    // 855 obf: bootstrap.bbr._xbk
    static readonly field_470: number = 6;

    // 855 obf: bootstrap.bbr._xbm
    static readonly field_471: number = 7;

    // 855 obf: bootstrap.bbr._xbo
    static readonly field_472: number = 8;

    // 855 obf: bootstrap.bbr._xbp
    static readonly field_473: number = 9;

    // 855 obf: bootstrap.bbr._xbq
    static readonly field_474: number = 10;

    // 855 obf: bootstrap.bbr._xbs
    static readonly field_475: number = 11;

    // 855 obf: bootstrap.bbr._xbt
    static readonly field_476: number = 12;

    // 855 obf: bootstrap.bbr._xbv
    static readonly field_477: number = 13;

    // 855 obf: bootstrap.bbr._xbw
    static readonly field_478: number = 14;

    // 855 obf: bootstrap.bbr._xbx
    static readonly field_479: number = 15;

    // 855 obf: bootstrap.bbr._xbz
    static readonly field_480: number = 16;

    // 855 obf: bootstrap.bbr._xcb
    static readonly field_481: number = 12;

    // 855 obf: bootstrap.bbr._xcd
    static readonly field_482: number = 13;

    // 855 obf: bootstrap.bbr._xcf
    static readonly field_483: number = 14;

    // 855 obf: bootstrap.bbr._xcg
    static readonly field_484: number = 15;

    // 855 obf: bootstrap.bbr._xci
    static readonly field_485: number = 8;

    // 855 obf: bootstrap.bbr._xcj
    static readonly field_486: number = 9;

    // 855 obf: bootstrap.bbr._xck
    static readonly field_487: number = 5;

    // 855 obf: bootstrap.bbr._xcl
    static readonly field_488: number = 4;

    // 855 obf: bootstrap.bbr._xcn
    static readonly field_489: number = 6;

    // 855 obf: bootstrap.bbr._xco
    static readonly field_490: number = 7;

    // 855 obf: bootstrap.bbr._xcq
    static readonly field_491: number = 0;

    // 855 obf: bootstrap.bbr._xcr
    static readonly field_492: number = 1;

    // 855 obf: bootstrap.bbr._xct
    static readonly field_493: number = 2;

    // 855 obf: bootstrap.bbr._xcv
    static readonly field_494: number = 3;

    // 855 obf: bootstrap.bbr._xcw
    static readonly field_495: number = 16;

    // 855 obf: bootstrap.bbr._bg
    // 855 obf: bootstrap.bbr.c
    static method_1(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = method_4089;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = method_4090;
    }

    // 855 obf: bootstrap.bbr._xcy
    static method_275: (arg0?: number) => number | number[];

    // 855 obf: bootstrap.bbr._xda
    static method_276: (arg0?: number) => number | number[];

    // 855 obf: bootstrap.bbr._xdc
    static method_277: (arg0?: number) => number | number[];

    // 855 obf: bootstrap.bbr._pn
    static service: () => void;

    // 855 obf: bootstrap.bbr._osr
    static method_278: () => number;

    // 855 obf: bootstrap.bbr._xde
    static method_279: () => number[];

    // 855 obf: bootstrap.bbr._xdh
    static method_280: () => { field_496: number; value: number } | undefined;

    // 855 obf: bootstrap.bbr._xdj
    static method_281: () => void;
}

// 855 obf: bootstrap.bbr.i
const field_4423 = new Array<number>(GamepadInput.field_480);

// 855 obf: bootstrap.bbr._xcy
GamepadInput.method_275 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4423[arg0];
    }
    return field_4423;
};
// 855 obf: bootstrap.bbr.o
const field_4424 = new Array<number>(GamepadInput.field_456);

// 855 obf: bootstrap.bbr._xda
GamepadInput.method_276 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4424[arg0] / GamepadInput.field_457;
    }
    return field_4424;
};
// 855 obf: bootstrap.bbr.m
const field_4425 = new Array<number>(GamepadInput.field_462);

// 855 obf: bootstrap.bbr._xdc
GamepadInput.method_277 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4425[arg0];
    }
    return field_4425;
};

// 855 obf: bootstrap.bbr.e
const method_4092 = (arg0: number) => {
    if (arg0 === GamepadInput.field_464) {
        return GamepadInput.field_481;
    }
    if (arg0 === GamepadInput.field_465) {
        return GamepadInput.field_482;
    }
    if (arg0 === GamepadInput.field_466) {
        return GamepadInput.field_483;
    }
    if (arg0 === GamepadInput.field_467) {
        return GamepadInput.field_484;
    }
    if (arg0 === GamepadInput.field_468) {
        return GamepadInput.field_485;
    }
    if (arg0 === GamepadInput.field_469) {
        return GamepadInput.field_486;
    }
    if (arg0 === GamepadInput.field_472) {
        return GamepadInput.field_487;
    }
    if (arg0 === GamepadInput.field_473) {
        return GamepadInput.field_488;
    }
    if (arg0 === GamepadInput.field_474) {
        return GamepadInput.field_489;
    }
    if (arg0 === GamepadInput.field_475) {
        return GamepadInput.field_490;
    }
    if (arg0 === GamepadInput.field_476) {
        return GamepadInput.field_491;
    }
    if (arg0 === GamepadInput.field_477) {
        return GamepadInput.field_492;
    }
    if (arg0 === GamepadInput.field_478) {
        return GamepadInput.field_493;
    }
    if (arg0 === GamepadInput.field_479) {
        return GamepadInput.field_494;
    }
};

// 855 obf: bootstrap.bbr.s
const method_4093 = (): void => {
    const var1 = navigator.getGamepads();
    const var2 = var1[0];
    if (var2 !== undefined && var2 !== null) {
        for (let var3 = 0; var3 < var2.buttons.length; var3++) {
            const var4 = var2.buttons[var3].value;
            if (var3 === GamepadInput.field_470) {
                field_4425[GamepadInput.field_460] = var4 * GamepadInput.field_463;
            } else if (var3 === GamepadInput.field_471) {
                field_4425[GamepadInput.field_461] = var4 * GamepadInput.field_463;
            } else if (var4 !== field_4423[var3]) {
                method_4088(method_4092(var3)!, var4);
                field_4423[var3] = var4;
            }
        }
        for (let var5 = 0; var5 < var2.axes.length; var5++) {
            let var6 = var2.axes[var5];
            if (var5 === GamepadInput.field_453 || var5 === GamepadInput.field_455) {
                var6 = -var6;
            }
            field_4424[var5] = var6 * GamepadInput.field_457;
        }
    }
};
// 855 obf: bootstrap.bbr._pn
GamepadInput.service = method_4093;
// 855 obf: bootstrap.bbr.j
let field_4426 = 0;

// 855 obf: bootstrap.bbr._osr
GamepadInput.method_278 = (): number => field_4426;
// 855 obf: bootstrap.bbr.r
const field_4427 = new Array<number>(GamepadInput.field_480);

// 855 obf: bootstrap.bbr._xde
GamepadInput.method_279 = () => field_4427;
// 855 obf: bootstrap.bbr.b
const field_4428 = new Array<{ field_496: number; value: number }>(GamepadInput.field_480);
// 855 obf: bootstrap.bbr.h
let field_4429 = 0;
// 855 obf: bootstrap.bbr.d
let field_4430 = 0;

// 855 obf: bootstrap.bbr.g
method_4088 = (arg0: number, arg1: number): void => {
    field_4426 += arg1 > 0 ? 1 : -1;
    field_4427[arg0] = arg1;
    if (field_4428[field_4429] === undefined) {
        field_4428[field_4429] = {} as { field_496: number; value: number };
    }
    field_4428[field_4429].field_496 = arg0;
    field_4428[field_4429].value = arg1;
    field_4429++;
    if (field_4429 >= field_4428.length) {
        field_4429 = 0;
    }
    if (field_4429 === field_4430) {
        field_4430++;
        if (field_4430 >= field_4428.length) {
            field_4430 = 0;
        }
    }
};

// 855 obf: bootstrap.bbr._xdh
GamepadInput.method_280 = () => {
    if (field_4430 === field_4429) {
        return undefined;
    } else {
        return field_4428[field_4430];
    }
};

// 855 obf: bootstrap.bbr._xdj
GamepadInput.method_281 = (): void => {
    if (field_4430 !== field_4429) {
        field_4430++;
        if (field_4430 >= field_4428.length) {
            field_4430 = 0;
        }
    }
};

// 855 obf: bootstrap.bbr.q
method_4089 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bbr.n
method_4090 = (arg0?: unknown): void => {};
