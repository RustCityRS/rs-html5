// 855 obf: bootstrap.bbg.h
let method_4059: (arg0: {
    // 855 obf: bootstrap.clientX
    clientX: number;
    // 855 obf: bootstrap.clientY
    clientY: number;
    // 855 obf: bootstrap.button
    button: number;

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.d
let method_4060: (arg0: {
    // 855 obf: bootstrap.button
    button: number;

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.y
let method_4061: (arg0: {
    // 855 obf: bootstrap.clientX
    clientX: number;
    // 855 obf: bootstrap.clientY
    clientY: number;
    // 855 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.t
let method_4062: (arg0: {
    // 855 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.x
let method_4063: (arg0?: unknown) => void;
// 855 obf: bootstrap.bbg.C
let method_4064: (arg0?: unknown) => boolean;
// 855 obf: bootstrap.bbg.b
let method_4065: (arg0: {
    // 855 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.a
let method_4066: (arg0: {
    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.g
let method_4067: (arg0?: unknown) => void;
// 855 obf: bootstrap.bbg.e
let method_4068: (arg0: {
    // 855 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 855 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 855 obf: bootstrap.bbg.A
let method_4069: (arg0: number, arg1: number, arg2: number) => void;

// 855 obf: bootstrap.bbg.I
let field_4386: typeof document;

// 855 obf: bootstrap.bbg.m
let field_4388 = -1;
let field_4389 = -1;
// 855 obf: bootstrap.bbg.K
const field_4390 = [false, false, false];
// 855 obf: bootstrap.bbg.G
let field_4391: number;
let field_4392: number;

// 855 obf: bootstrap.bbg.E
// 855 obf: bootstrap.bbg
export class Mouse {
    private constructor() {}

    // 855 obf: bootstrap.bbg._jvh
    static readonly field_426: number = 0;

    // 855 obf: bootstrap.bbg._jvj
    static readonly field_427: number = 1;

    // 855 obf: bootstrap.bbg._jvl
    static readonly field_428: number = 2;

    // 855 obf: bootstrap.bbg._jvn
    static method_219(arg0: number): void {
        field_4393 = arg0;
    }

    // 855 obf: bootstrap.bbg._bg
    static method_1(arg0?: string): void {
        field_4386 = document;
        if (arg0 !== undefined) {
            (field_4386 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4386 === undefined) {
            throw new Error('1118 ' + arg0);
        }
        field_4386.onmousedown = method_4059;
        field_4386.onmouseup = method_4060;
        field_4386.onmousemove = method_4061;
        (
            field_4386 as typeof field_4386 & {
                onmousewheel: (arg0: {
                    // 855 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 855 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4062;
        (field_4386 as typeof field_4386 & { method_228: (arg0?: unknown) => void }).method_228 = method_4063;
        field_4386.oncontextmenu = method_4064;
        if (field_4386.addEventListener) {
            (
                field_4386.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 855 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4386.addEventListener
            )(
                'touchstart',
                method_4065 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 855 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4386.addEventListener('touchend', method_4066, false);
            field_4386.addEventListener('touchcancel', method_4066, false);
            field_4386.addEventListener('touchleave', method_4067, false);
            (
                field_4386.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 855 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4386.addEventListener
            )(
                'touchmove',
                method_4068 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 855 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 855 obf: bootstrap.bbg._jvq
    static resetPool(): void {
        field_4386.onmousedown = null;
        field_4386.onmouseup = null;
        field_4386.onmousemove = null;
        (field_4386 as typeof field_4386 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4386 as typeof field_4386 & { method_228: unknown }).method_228 = null;
        field_4386.oncontextmenu = null;
        if (field_4386.removeEventListener) {
            (field_4386.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4386.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4386.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4386.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4386.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4386.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4386.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4386.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4386.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4386.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 855 obf: bootstrap.bbg._jvr
    static method_220(arg0: number): boolean {
        if (field_4390[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.bbg._jvt
    static method_221(): boolean {
        for (let var1 = 0; var1 < field_4390.length; var1++) {
            if (field_4390[var1]) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bbg._jvu
    static method_222(): { x: number; y: number } {
        return {
            x: field_4388,
            y: field_4389
        };
    }

    // 855 obf: bootstrap.bbg._jvv
    static method_223(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4397 === field_4396) {
            return undefined;
        }
        return field_4395[field_4397];
    }

    // 855 obf: bootstrap.bbg._jvw
    static method_224(): void {
        if (field_4397 !== field_4396) {
            field_4397++;
            if (field_4397 >= field_4395.length) {
                field_4397 = 0;
            }
        }
    }

    // 855 obf: bootstrap.bbg._jvy
    static method_225(): { x: number; y: number } {
        const var1 = {
            x: field_4388 - field_4391,
            y: field_4389 - field_4392
        };
        field_4391 = field_4388;
        field_4392 = field_4389;
        return var1;
    }

    // 855 obf: bootstrap.bbg._jvz
    static method_226(): number {
        const var1 = field_4394;
        field_4394 = 0;
        return var1;
    }

    // 855 obf: bootstrap.bbg._jwb
    static method_227(): { x: number; y: number; field_429: unknown } | undefined {
        if (field_4400 === field_4399) {
            return undefined;
        }
        const var1 = field_4398[field_4400];
        field_4400++;
        if (field_4400 >= field_4398.length) {
            field_4400 = 0;
        }
        return var1;
    }
}

// 855 obf: bootstrap.bbg.J
let field_4393 = Mouse.field_427;

// 855 obf: bootstrap.bbg.q
let field_4394 = 0;
// 855 obf: bootstrap.bbg.r
const field_4395 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 855 obf: bootstrap.bbg.B
let field_4396 = 0;
// 855 obf: bootstrap.bbg.H
let field_4397 = 0;
// 855 obf: bootstrap.bbg.D
const field_4398 = new Array<{ x: number; y: number; field_429: unknown }>(100);
// 855 obf: bootstrap.bbg.v
let field_4399 = 0;
// 855 obf: bootstrap.bbg.c
let field_4400 = 0;

// 855 obf: bootstrap.bbg.z
const method_4070 = Mouse.method_220;

// 855 obf: bootstrap.bbg.u
const method_4071 = Mouse.method_221;

// 855 obf: bootstrap.bbg.s
const method_4072 = Mouse.method_222;

// 855 obf: bootstrap.bbg.o
const method_4073 = Mouse.method_223;

// 855 obf: bootstrap.bbg.n
const method_4074 = Mouse.method_224;

// 855 obf: bootstrap.bbg.j
const method_4075 = Mouse.method_225;

// 855 obf: bootstrap.bbg.i
const method_4076 = Mouse.method_226;

// 855 obf: bootstrap.bbg.h
method_4059 = (arg0): void => {
    method_4069(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 855 obf: bootstrap.bbg.d
method_4060 = (arg0): void => {
    field_4390[arg0.button] = false;
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.y
method_4061 = (arg0): void => {
    const var1 = (field_4386 as typeof field_4386 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4388 = arg0.clientX - (var1 as { left: number }).left;
    field_4389 = arg0.clientY - (var1 as { top: number }).top;
    field_4398[field_4399] = {
        x: field_4388,
        y: field_4389,
        field_429: arg0.timeStamp
    };
    field_4399++;
    if (field_4399 >= field_4398.length) {
        field_4399 = 0;
    }
    if (field_4399 === field_4400) {
        field_4400++;
        if (field_4400 >= field_4398.length) {
            field_4400 = 0;
        }
    }
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.t
method_4062 = (arg0): void => {
    field_4394 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.x
method_4063 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4390.length; var1++) {
        field_4390[var1] = false;
    }
};

// 855 obf: bootstrap.bbg.C
method_4064 = (arg0?: unknown): boolean => {
    return false;
};

// 855 obf: bootstrap.bbg.b
method_4065 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4069(var1.pageX, var1.pageY, field_4393);
    field_4388 = var1.pageX;
    field_4389 = var1.pageY;
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.a
method_4066 = (arg0): void => {
    field_4390[field_4393] = false;
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.g
method_4067 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bbg.e
method_4068 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4388 = var1.pageX;
    field_4389 = var1.pageY;
    arg0.preventDefault();
};

// 855 obf: bootstrap.bbg.A
method_4069 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4386 as typeof field_4386 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4390[arg2] = true;
    field_4391 = arg0;
    field_4392 = arg1;
    field_4395[field_4396] = {
        position: {
            x: field_4388,
            y: field_4389
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4396++;
    if (field_4396 >= field_4395.length) {
        field_4396 = 0;
    }
    if (field_4396 === field_4397) {
        field_4397++;
        if (field_4397 >= field_4395.length) {
            field_4397 = 0;
        }
    }
};
