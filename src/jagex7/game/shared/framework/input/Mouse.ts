// 854 obf: bootstrap.bzb.h
let method_4374: (arg0: {
    // 854 obf: bootstrap.clientX
    clientX: number;
    // 854 obf: bootstrap.clientY
    clientY: number;
    // 854 obf: bootstrap.button
    button: number;

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.d
let method_4375: (arg0: {
    // 854 obf: bootstrap.button
    button: number;

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.r
let method_4376: (arg0: {
    // 854 obf: bootstrap.clientX
    clientX: number;
    // 854 obf: bootstrap.clientY
    clientY: number;
    // 854 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.o
let method_4377: (arg0: {
    // 854 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.q
let method_4378: (arg0?: unknown) => void;
// 854 obf: bootstrap.bzb.z
let method_4379: (arg0?: unknown) => boolean;
// 854 obf: bootstrap.bzb.c
let method_4380: (arg0: {
    // 854 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.a
let method_4381: (arg0: {
    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.g
let method_4382: (arg0?: unknown) => void;
// 854 obf: bootstrap.bzb.e
let method_4383: (arg0: {
    // 854 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 854 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 854 obf: bootstrap.bzb.v
let method_4384: (arg0: number, arg1: number, arg2: number) => void;

// 854 obf: bootstrap.bzb.I
let field_4884: typeof document;

// 854 obf: bootstrap.bzb.k
let field_4886 = -1;
let field_4887 = -1;
// 854 obf: bootstrap.bzb.K
const field_4888 = [false, false, false];
// 854 obf: bootstrap.bzb.G
let field_4889: number;
let field_4890: number;

// 854 obf: bootstrap.bzb.E
// 854 obf: bootstrap.bzb
export class Mouse {
    private constructor() {}

    // 854 obf: bootstrap.bzb._jva
    static readonly field_1130: number = 0;

    // 854 obf: bootstrap.bzb._jvc
    static readonly field_1131: number = 1;

    // 854 obf: bootstrap.bzb._jvd
    static readonly field_1132: number = 2;

    // 854 obf: bootstrap.bzb._jve
    static method_1104(arg0: number): void {
        field_4891 = arg0;
    }

    // 854 obf: bootstrap.bzb._bg
    static method_1(arg0?: string): void {
        field_4884 = document;
        if (arg0 !== undefined) {
            (field_4884 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4884 === undefined) {
            throw new Error('1327 ' + arg0);
        }
        field_4884.onmousedown = method_4374;
        field_4884.onmouseup = method_4375;
        field_4884.onmousemove = method_4376;
        (
            field_4884 as typeof field_4884 & {
                onmousewheel: (arg0: {
                    // 854 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 854 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4377;
        (field_4884 as typeof field_4884 & { method_1113: (arg0?: unknown) => void }).method_1113 = method_4378;
        field_4884.oncontextmenu = method_4379;
        if (field_4884.addEventListener) {
            (
                field_4884.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 854 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4884.addEventListener
            )(
                'touchstart',
                method_4380 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 854 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4884.addEventListener('touchend', method_4381, false);
            field_4884.addEventListener('touchcancel', method_4381, false);
            field_4884.addEventListener('touchleave', method_4382, false);
            (
                field_4884.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 854 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4884.addEventListener
            )(
                'touchmove',
                method_4383 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 854 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 854 obf: bootstrap.bzb._jvh
    static resetPool(): void {
        field_4884.onmousedown = null;
        field_4884.onmouseup = null;
        field_4884.onmousemove = null;
        (field_4884 as typeof field_4884 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4884 as typeof field_4884 & { method_1113: unknown }).method_1113 = null;
        field_4884.oncontextmenu = null;
        if (field_4884.removeEventListener) {
            (field_4884.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4884.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4884.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4884.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4884.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4884.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4884.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4884.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4884.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4884.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 854 obf: bootstrap.bzb._jvj
    static method_1105(arg0: number): boolean {
        if (field_4888[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.bzb._jvk
    static method_1106(): boolean {
        for (let var1 = 0; var1 < field_4888.length; var1++) {
            if (field_4888[var1]) {
                return true;
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bzb._jvl
    static method_1107(): { x: number; y: number } {
        return {
            x: field_4886,
            y: field_4887
        };
    }

    // 854 obf: bootstrap.bzb._jvn
    static method_1108(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4895 === field_4894) {
            return undefined;
        }
        return field_4893[field_4895];
    }

    // 854 obf: bootstrap.bzb._jvo
    static method_1109(): void {
        if (field_4895 !== field_4894) {
            field_4895++;
            if (field_4895 >= field_4893.length) {
                field_4895 = 0;
            }
        }
    }

    // 854 obf: bootstrap.bzb._jvp
    static method_1110(): { x: number; y: number } {
        const var1 = {
            x: field_4886 - field_4889,
            y: field_4887 - field_4890
        };
        field_4889 = field_4886;
        field_4890 = field_4887;
        return var1;
    }

    // 854 obf: bootstrap.bzb._jvq
    static method_1111(): number {
        const var1 = field_4892;
        field_4892 = 0;
        return var1;
    }

    // 854 obf: bootstrap.bzb._jvr
    static method_1112(): { x: number; y: number; field_68: unknown } | undefined {
        if (field_4898 === field_4897) {
            return undefined;
        }
        const var1 = field_4896[field_4898];
        field_4898++;
        if (field_4898 >= field_4896.length) {
            field_4898 = 0;
        }
        return var1;
    }
}

// 854 obf: bootstrap.bzb.J
let field_4891 = Mouse.field_1131;

// 854 obf: bootstrap.bzb.m
let field_4892 = 0;
// 854 obf: bootstrap.bzb.n
const field_4893 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 854 obf: bootstrap.bzb.y
let field_4894 = 0;
// 854 obf: bootstrap.bzb.H
let field_4895 = 0;
// 854 obf: bootstrap.bzb.C
const field_4896 = new Array<{ x: number; y: number; field_68: unknown }>(100);
// 854 obf: bootstrap.bzb.j
let field_4897 = 0;
// 854 obf: bootstrap.bzb.b
let field_4898 = 0;

// 854 obf: bootstrap.bzb.D
const method_4385 = Mouse.method_1105;

// 854 obf: bootstrap.bzb.B
const method_4386 = Mouse.method_1106;

// 854 obf: bootstrap.bzb.A
const method_4387 = Mouse.method_1107;

// 854 obf: bootstrap.bzb.x
const method_4388 = Mouse.method_1108;

// 854 obf: bootstrap.bzb.u
const method_4389 = Mouse.method_1109;

// 854 obf: bootstrap.bzb.t
const method_4390 = Mouse.method_1110;

// 854 obf: bootstrap.bzb.s
const method_4391 = Mouse.method_1111;

// 854 obf: bootstrap.bzb.h
method_4374 = (arg0): void => {
    method_4384(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 854 obf: bootstrap.bzb.d
method_4375 = (arg0): void => {
    field_4888[arg0.button] = false;
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.r
method_4376 = (arg0): void => {
    const var1 = (field_4884 as typeof field_4884 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4886 = arg0.clientX - (var1 as { left: number }).left;
    field_4887 = arg0.clientY - (var1 as { top: number }).top;
    field_4896[field_4897] = {
        x: field_4886,
        y: field_4887,
        field_68: arg0.timeStamp
    };
    field_4897++;
    if (field_4897 >= field_4896.length) {
        field_4897 = 0;
    }
    if (field_4897 === field_4898) {
        field_4898++;
        if (field_4898 >= field_4896.length) {
            field_4898 = 0;
        }
    }
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.o
method_4377 = (arg0): void => {
    field_4892 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.q
method_4378 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4888.length; var1++) {
        field_4888[var1] = false;
    }
};

// 854 obf: bootstrap.bzb.z
method_4379 = (arg0?: unknown): boolean => {
    return false;
};

// 854 obf: bootstrap.bzb.c
method_4380 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4384(var1.pageX, var1.pageY, field_4891);
    field_4886 = var1.pageX;
    field_4887 = var1.pageY;
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.a
method_4381 = (arg0): void => {
    field_4888[field_4891] = false;
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.g
method_4382 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.bzb.e
method_4383 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4886 = var1.pageX;
    field_4887 = var1.pageY;
    arg0.preventDefault();
};

// 854 obf: bootstrap.bzb.v
method_4384 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4884 as typeof field_4884 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4888[arg2] = true;
    field_4889 = arg0;
    field_4890 = arg1;
    field_4893[field_4894] = {
        position: {
            x: field_4886,
            y: field_4887
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4894++;
    if (field_4894 >= field_4893.length) {
        field_4894 = 0;
    }
    if (field_4894 === field_4895) {
        field_4895++;
        if (field_4895 >= field_4893.length) {
            field_4895 = 0;
        }
    }
};
