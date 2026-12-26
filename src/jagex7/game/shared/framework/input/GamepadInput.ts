// 831 obf: bootstrap.bmy.g
let method_4079: (arg0: number, arg1: number) => void;
// 831 obf: bootstrap.bmy.r
let method_4080: (arg0?: unknown) => void;
// 831 obf: bootstrap.bmy.o
let method_4081: (arg0?: unknown) => void;

// 831 obf: bootstrap.bmy.a
const field_4435 = 0.2;

// 831 obf: bootstrap.bmy._wxa
const field_507 = 32767;

// 831 obf: bootstrap.bmy.m
// 831 obf: bootstrap.bmy
export class GamepadInput {
    private constructor() {}

    // 831 obf: bootstrap.bmy._wws
    static method_95(): number {
        return field_4435;
    }

    // 831 obf: bootstrap.bmy._wwt
    static readonly field_502: number = 0;

    // 831 obf: bootstrap.bmy._wwu
    static readonly field_503: number = 1;

    // 831 obf: bootstrap.bmy._wwv
    static readonly field_504: number = 2;

    // 831 obf: bootstrap.bmy._www
    static readonly field_505: number = 3;

    // 831 obf: bootstrap.bmy._wwy
    static readonly field_506: number = 4;

    // 831 obf: bootstrap.bmy._wxa
    static readonly field_507: number = field_507;

    // 831 obf: bootstrap.bmy._wxc
    static readonly field_508: number = -32768;

    // 831 obf: bootstrap.bmy._wxe
    static readonly field_509: number = field_507 / 5;

    // 831 obf: bootstrap.bmy._wxf
    static readonly field_510: number = 0;

    // 831 obf: bootstrap.bmy._wxh
    static readonly field_511: number = 1;

    // 831 obf: bootstrap.bmy._wxi
    static readonly field_512: number = 2;

    // 831 obf: bootstrap.bmy._wxj
    static readonly field_513: number = 255;

    // 831 obf: bootstrap.bmy._wxl
    static readonly field_514: number = 0;

    // 831 obf: bootstrap.bmy._wxn
    static readonly field_515: number = 1;

    // 831 obf: bootstrap.bmy._wxp
    static readonly field_516: number = 2;

    // 831 obf: bootstrap.bmy._wxq
    static readonly field_517: number = 3;

    // 831 obf: bootstrap.bmy._wxs
    static readonly field_518: number = 4;

    // 831 obf: bootstrap.bmy._wxu
    static readonly field_519: number = 5;

    // 831 obf: bootstrap.bmy._wxw
    static readonly field_520: number = 6;

    // 831 obf: bootstrap.bmy._wxy
    static readonly field_521: number = 7;

    // 831 obf: bootstrap.bmy._wya
    static readonly field_522: number = 8;

    // 831 obf: bootstrap.bmy._wyb
    static readonly field_523: number = 9;

    // 831 obf: bootstrap.bmy._wyc
    static readonly field_524: number = 10;

    // 831 obf: bootstrap.bmy._wyd
    static readonly field_525: number = 11;

    // 831 obf: bootstrap.bmy._wye
    static readonly field_526: number = 12;

    // 831 obf: bootstrap.bmy._wyf
    static readonly field_527: number = 13;

    // 831 obf: bootstrap.bmy._wyh
    static readonly field_528: number = 14;

    // 831 obf: bootstrap.bmy._wyj
    static readonly field_529: number = 15;

    // 831 obf: bootstrap.bmy._wyl
    static readonly field_530: number = 16;

    // 831 obf: bootstrap.bmy._wym
    static readonly field_531: number = 12;

    // 831 obf: bootstrap.bmy._wyn
    static readonly field_532: number = 13;

    // 831 obf: bootstrap.bmy._wyp
    static readonly field_533: number = 14;

    // 831 obf: bootstrap.bmy._wyq
    static readonly field_534: number = 15;

    // 831 obf: bootstrap.bmy._wyr
    static readonly field_535: number = 8;

    // 831 obf: bootstrap.bmy._wys
    static readonly field_536: number = 9;

    // 831 obf: bootstrap.bmy._wyt
    static readonly field_537: number = 5;

    // 831 obf: bootstrap.bmy._wyv
    static readonly field_538: number = 4;

    // 831 obf: bootstrap.bmy._wyw
    static readonly field_539: number = 6;

    // 831 obf: bootstrap.bmy._wyx
    static readonly field_540: number = 7;

    // 831 obf: bootstrap.bmy._wyy
    static readonly field_541: number = 0;

    // 831 obf: bootstrap.bmy._wza
    static readonly field_542: number = 1;

    // 831 obf: bootstrap.bmy._wzb
    static readonly field_543: number = 2;

    // 831 obf: bootstrap.bmy._wzc
    static readonly field_544: number = 3;

    // 831 obf: bootstrap.bmy._wzd
    static readonly field_545: number = 16;

    // 831 obf: bootstrap.bmy._bg
    // 831 obf: bootstrap.bmy.c
    static method_21(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = method_4080;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = method_4081;
    }

    // 831 obf: bootstrap.bmy._wze
    static method_96: (arg0?: number) => number | number[];

    // 831 obf: bootstrap.bmy._wzf
    static method_97: (arg0?: number) => number | number[];

    // 831 obf: bootstrap.bmy._wzh
    static method_98: (arg0?: number) => number | number[];

    // 831 obf: bootstrap.bmy._pz
    static service: () => void;

    // 831 obf: bootstrap.bmy._orz
    static method_99: () => number;

    // 831 obf: bootstrap.bmy._wzi
    static method_100: () => number[];

    // 831 obf: bootstrap.bmy._wzk
    static method_101: () => { field_546: number; value: number } | undefined;

    // 831 obf: bootstrap.bmy._wzl
    static method_102: () => void;
}

// 831 obf: bootstrap.bmy.i
const field_4437 = new Array<number>(GamepadInput.field_530);

// 831 obf: bootstrap.bmy._wze
GamepadInput.method_96 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4437[arg0];
    }
    return field_4437;
};
// 831 obf: bootstrap.bmy.q
const field_4438 = new Array<number>(GamepadInput.field_506);

// 831 obf: bootstrap.bmy._wzf
GamepadInput.method_97 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4438[arg0] / GamepadInput.field_507;
    }
    return field_4438;
};
// 831 obf: bootstrap.bmy.n
const field_4439 = new Array<number>(GamepadInput.field_512);

// 831 obf: bootstrap.bmy._wzh
GamepadInput.method_98 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4439[arg0];
    }
    return field_4439;
};

// 831 obf: bootstrap.bmy.e
const method_4083 = (arg0: number) => {
    if (arg0 === GamepadInput.field_514) {
        return GamepadInput.field_531;
    }
    if (arg0 === GamepadInput.field_515) {
        return GamepadInput.field_532;
    }
    if (arg0 === GamepadInput.field_516) {
        return GamepadInput.field_533;
    }
    if (arg0 === GamepadInput.field_517) {
        return GamepadInput.field_534;
    }
    if (arg0 === GamepadInput.field_518) {
        return GamepadInput.field_535;
    }
    if (arg0 === GamepadInput.field_519) {
        return GamepadInput.field_536;
    }
    if (arg0 === GamepadInput.field_522) {
        return GamepadInput.field_537;
    }
    if (arg0 === GamepadInput.field_523) {
        return GamepadInput.field_538;
    }
    if (arg0 === GamepadInput.field_524) {
        return GamepadInput.field_539;
    }
    if (arg0 === GamepadInput.field_525) {
        return GamepadInput.field_540;
    }
    if (arg0 === GamepadInput.field_526) {
        return GamepadInput.field_541;
    }
    if (arg0 === GamepadInput.field_527) {
        return GamepadInput.field_542;
    }
    if (arg0 === GamepadInput.field_528) {
        return GamepadInput.field_543;
    }
    if (arg0 === GamepadInput.field_529) {
        return GamepadInput.field_544;
    }
};

// 831 obf: bootstrap.bmy.k
const method_4084 = (): void => {
    const var1 = navigator.getGamepads();
    const var2 = var1[0];
    if (var2 !== undefined && var2 !== null) {
        for (let var3 = 0; var3 < var2.buttons.length; var3++) {
            const var4 = var2.buttons[var3].value;
            if (var3 === GamepadInput.field_520) {
                field_4439[GamepadInput.field_510] = var4 * GamepadInput.field_513;
            } else if (var3 === GamepadInput.field_521) {
                field_4439[GamepadInput.field_511] = var4 * GamepadInput.field_513;
            } else if (var4 !== field_4437[var3]) {
                method_4079(method_4083(var3)!, var4);
                field_4437[var3] = var4;
            }
        }
        for (let var5 = 0; var5 < var2.axes.length; var5++) {
            let var6 = var2.axes[var5];
            if (var5 === GamepadInput.field_503 || var5 === GamepadInput.field_505) {
                var6 = -var6;
            }
            field_4438[var5] = var6 * GamepadInput.field_507;
        }
    }
};
// 831 obf: bootstrap.bmy._pz
GamepadInput.service = method_4084;
// 831 obf: bootstrap.bmy.j
let field_4440 = 0;

// 831 obf: bootstrap.bmy._orz
GamepadInput.method_99 = (): number => field_4440;
// 831 obf: bootstrap.bmy.s
const field_4441 = new Array<number>(GamepadInput.field_530);

// 831 obf: bootstrap.bmy._wzi
GamepadInput.method_100 = () => field_4441;
// 831 obf: bootstrap.bmy.b
const field_4442 = new Array<{ field_546: number; value: number }>(GamepadInput.field_530);
// 831 obf: bootstrap.bmy.h
let field_4443 = 0;
// 831 obf: bootstrap.bmy.d
let field_4444 = 0;

// 831 obf: bootstrap.bmy.g
method_4079 = (arg0: number, arg1: number): void => {
    field_4440 += arg1 > 0 ? 1 : -1;
    field_4441[arg0] = arg1;
    if (field_4442[field_4443] === undefined) {
        field_4442[field_4443] = {} as { field_546: number; value: number };
    }
    field_4442[field_4443].field_546 = arg0;
    field_4442[field_4443].value = arg1;
    field_4443++;
    if (field_4443 >= field_4442.length) {
        field_4443 = 0;
    }
    if (field_4443 === field_4444) {
        field_4444++;
        if (field_4444 >= field_4442.length) {
            field_4444 = 0;
        }
    }
};

// 831 obf: bootstrap.bmy._wzk
GamepadInput.method_101 = () => {
    if (field_4444 === field_4443) {
        return undefined;
    } else {
        return field_4442[field_4444];
    }
};

// 831 obf: bootstrap.bmy._wzl
GamepadInput.method_102 = (): void => {
    if (field_4444 !== field_4443) {
        field_4444++;
        if (field_4444 >= field_4442.length) {
            field_4444 = 0;
        }
    }
};

// 831 obf: bootstrap.bmy.r
method_4080 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.bmy.o
method_4081 = (arg0?: unknown): void => {};
