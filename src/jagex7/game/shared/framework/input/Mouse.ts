// 831 obf: bootstrap.ra.n
let method_4090: (arg0: {
    // 831 obf: bootstrap.clientX
    clientX: number;
    // 831 obf: bootstrap.clientY
    clientY: number;
    // 831 obf: bootstrap.button
    button: number;

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.h
let method_4091: (arg0: {
    // 831 obf: bootstrap.button
    button: number;

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.x
let method_4092: (arg0: {
    // 831 obf: bootstrap.clientX
    clientX: number;
    // 831 obf: bootstrap.clientY
    clientY: number;
    // 831 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.t
let method_4093: (arg0: {
    // 831 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.v
let method_4094: (arg0?: unknown) => void;
// 831 obf: bootstrap.ra.A
let method_4095: (arg0?: unknown) => boolean;
// 831 obf: bootstrap.ra.e
let method_4096: (arg0: {
    // 831 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.a
let method_4097: (arg0: {
    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.k
let method_4098: (arg0?: unknown) => void;
// 831 obf: bootstrap.ra.j
let method_4099: (arg0: {
    // 831 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 831 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 831 obf: bootstrap.ra.y
let method_4100: (arg0: number, arg1: number, arg2: number) => void;

// 831 obf: bootstrap.ra.G
let field_4450: typeof document;

// 831 obf: bootstrap.ra.q
let field_4452 = -1;
let field_4453 = -1;
// 831 obf: bootstrap.ra.K
const field_4454 = [false, false, false];
// 831 obf: bootstrap.ra.E
let field_4455: number;
let field_4456: number;

// 831 obf: bootstrap.ra.C
// 831 obf: bootstrap.ra
export class Mouse {
    private constructor() {}

    // 831 obf: bootstrap.ra._jxj
    static readonly field_547: number = 0;

    // 831 obf: bootstrap.ra._jxk
    static readonly field_548: number = 1;

    // 831 obf: bootstrap.ra._jxm
    static readonly field_549: number = 2;

    // 831 obf: bootstrap.ra._jxn
    static method_106(arg0: number): void {
        field_4457 = arg0;
    }

    // 831 obf: bootstrap.ra._bg
    static method_21(arg0?: string): void {
        field_4450 = document;
        if (arg0 !== undefined) {
            (field_4450 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4450 === undefined) {
            throw new Error('326 ' + arg0);
        }
        field_4450.onmousedown = method_4090;
        field_4450.onmouseup = method_4091;
        field_4450.onmousemove = method_4092;
        (
            field_4450 as typeof field_4450 & {
                onmousewheel: (arg0: {
                    // 831 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 831 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4093;
        (field_4450 as typeof field_4450 & { method_115: (arg0?: unknown) => void }).method_115 = method_4094;
        field_4450.oncontextmenu = method_4095;
        if (field_4450.addEventListener) {
            (
                field_4450.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 831 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4450.addEventListener
            )(
                'touchstart',
                method_4096 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 831 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4450.addEventListener('touchend', method_4097, false);
            field_4450.addEventListener('touchcancel', method_4097, false);
            field_4450.addEventListener('touchleave', method_4098, false);
            (
                field_4450.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 831 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4450.addEventListener
            )(
                'touchmove',
                method_4099 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 831 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 831 obf: bootstrap.ra._jxq
    static resetPool(): void {
        field_4450.onmousedown = null;
        field_4450.onmouseup = null;
        field_4450.onmousemove = null;
        (field_4450 as typeof field_4450 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4450 as typeof field_4450 & { method_115: unknown }).method_115 = null;
        field_4450.oncontextmenu = null;
        if (field_4450.removeEventListener) {
            (field_4450.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4450.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4450.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4450.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4450.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4450.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4450.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4450.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4450.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4450.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 831 obf: bootstrap.ra._jxs
    static method_107(arg0: number): boolean {
        if (field_4454[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.ra._jxt
    static method_108(): boolean {
        for (let var1 = 0; var1 < field_4454.length; var1++) {
            if (field_4454[var1]) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.ra._jxv
    static method_109(): { x: number; y: number } {
        return {
            x: field_4452,
            y: field_4453
        };
    }

    // 831 obf: bootstrap.ra._jxx
    static method_110(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4461 === field_4460) {
            return undefined;
        }
        return field_4459[field_4461];
    }

    // 831 obf: bootstrap.ra._jxy
    static method_111(): void {
        if (field_4461 !== field_4460) {
            field_4461++;
            if (field_4461 >= field_4459.length) {
                field_4461 = 0;
            }
        }
    }

    // 831 obf: bootstrap.ra._jya
    static method_112(): { x: number; y: number } {
        const var1 = {
            x: field_4452 - field_4455,
            y: field_4453 - field_4456
        };
        field_4455 = field_4452;
        field_4456 = field_4453;
        return var1;
    }

    // 831 obf: bootstrap.ra._jyb
    static method_113(): number {
        const var1 = field_4458;
        field_4458 = 0;
        return var1;
    }

    // 831 obf: bootstrap.ra._jyd
    static method_114(): { x: number; y: number; field_550: unknown } | undefined {
        if (field_4464 === field_4463) {
            return undefined;
        }
        const var1 = field_4462[field_4464];
        field_4464++;
        if (field_4464 >= field_4462.length) {
            field_4464 = 0;
        }
        return var1;
    }
}

// 831 obf: bootstrap.ra.J
let field_4457 = Mouse.field_548;

// 831 obf: bootstrap.ra.r
let field_4458 = 0;
// 831 obf: bootstrap.ra.s
const field_4459 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 831 obf: bootstrap.ra.z
let field_4460 = 0;
// 831 obf: bootstrap.ra.F
let field_4461 = 0;
// 831 obf: bootstrap.ra.B
const field_4462 = new Array<{ x: number; y: number; field_550: unknown }>(100);
// 831 obf: bootstrap.ra.u
let field_4463 = 0;
// 831 obf: bootstrap.ra.m
let field_4464 = 0;

// 831 obf: bootstrap.ra.i
const method_4101 = Mouse.method_107;

// 831 obf: bootstrap.ra.g
const method_4102 = Mouse.method_108;

// 831 obf: bootstrap.ra.d
const method_4103 = Mouse.method_109;

// 831 obf: bootstrap.ra.c
const method_4104 = Mouse.method_110;

// 831 obf: bootstrap.ra.b
const method_4105 = Mouse.method_111;

// 831 obf: bootstrap.ra.I
const method_4106 = Mouse.method_112;

// 831 obf: bootstrap.ra.H
const method_4107 = Mouse.method_113;

// 831 obf: bootstrap.ra.n
method_4090 = (arg0): void => {
    method_4100(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 831 obf: bootstrap.ra.h
method_4091 = (arg0): void => {
    field_4454[arg0.button] = false;
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.x
method_4092 = (arg0): void => {
    const var1 = (field_4450 as typeof field_4450 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4452 = arg0.clientX - (var1 as { left: number }).left;
    field_4453 = arg0.clientY - (var1 as { top: number }).top;
    field_4462[field_4463] = {
        x: field_4452,
        y: field_4453,
        field_550: arg0.timeStamp
    };
    field_4463++;
    if (field_4463 >= field_4462.length) {
        field_4463 = 0;
    }
    if (field_4463 === field_4464) {
        field_4464++;
        if (field_4464 >= field_4462.length) {
            field_4464 = 0;
        }
    }
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.t
method_4093 = (arg0): void => {
    field_4458 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.v
method_4094 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4454.length; var1++) {
        field_4454[var1] = false;
    }
};

// 831 obf: bootstrap.ra.A
method_4095 = (arg0?: unknown): boolean => {
    return false;
};

// 831 obf: bootstrap.ra.e
method_4096 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4100(var1.pageX, var1.pageY, field_4457);
    field_4452 = var1.pageX;
    field_4453 = var1.pageY;
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.a
method_4097 = (arg0): void => {
    field_4454[field_4457] = false;
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.k
method_4098 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.ra.j
method_4099 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4452 = var1.pageX;
    field_4453 = var1.pageY;
    arg0.preventDefault();
};

// 831 obf: bootstrap.ra.y
method_4100 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4450 as typeof field_4450 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4454[arg2] = true;
    field_4455 = arg0;
    field_4456 = arg1;
    field_4459[field_4460] = {
        position: {
            x: field_4452,
            y: field_4453
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4460++;
    if (field_4460 >= field_4459.length) {
        field_4460 = 0;
    }
    if (field_4460 === field_4461) {
        field_4461++;
        if (field_4461 >= field_4459.length) {
            field_4461 = 0;
        }
    }
};
