// 822 obf: bootstrap.bwz.h
let method_4377: (arg0: {
    // 822 obf: bootstrap.clientX
    clientX: number;
    // 822 obf: bootstrap.clientY
    clientY: number;
    // 822 obf: bootstrap.button
    button: number;

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.d
let method_4378: (arg0: {
    // 822 obf: bootstrap.button
    button: number;

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.q
let method_4379: (arg0: {
    // 822 obf: bootstrap.clientX
    clientX: number;
    // 822 obf: bootstrap.clientY
    clientY: number;
    // 822 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.n
let method_4380: (arg0: {
    // 822 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.o
let method_4381: (arg0?: unknown) => void;
// 822 obf: bootstrap.bwz.u
let method_4382: (arg0?: unknown) => boolean;
// 822 obf: bootstrap.bwz.c
let method_4383: (arg0: {
    // 822 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.b
let method_4384: (arg0: {
    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.g
let method_4385: (arg0?: unknown) => void;
// 822 obf: bootstrap.bwz.e
let method_4386: (arg0: {
    // 822 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 822 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 822 obf: bootstrap.bwz.r
let method_4387: (arg0: number, arg1: number, arg2: number) => void;

// 822 obf: bootstrap.bwz.H
let field_4845: typeof document;

// 822 obf: bootstrap.bwz.j
let field_4847 = -1;
let field_4848 = -1;
// 822 obf: bootstrap.bwz.J
const field_4849 = [false, false, false];
// 822 obf: bootstrap.bwz.B
let field_4850: number;
let field_4851: number;

// 822 obf: bootstrap.bwz.x
// 822 obf: bootstrap.bwz
export class Mouse {
    private constructor() {}

    // 822 obf: bootstrap.bwz._jrq
    static readonly field_1001: number = 0;

    // 822 obf: bootstrap.bwz._jrr
    static readonly field_1002: number = 1;

    // 822 obf: bootstrap.bwz._jrs
    static readonly field_1003: number = 2;

    // 822 obf: bootstrap.bwz._jru
    static method_986(arg0: number): void {
        field_4852 = arg0;
    }

    // 822 obf: bootstrap.bwz._bg
    static method_1(arg0?: string): void {
        field_4845 = document;
        if (arg0 !== undefined) {
            (field_4845 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4845 === undefined) {
            throw new Error('1063 ' + arg0);
        }
        field_4845.onmousedown = method_4377;
        field_4845.onmouseup = method_4378;
        field_4845.onmousemove = method_4379;
        (
            field_4845 as typeof field_4845 & {
                onmousewheel: (arg0: {
                    // 822 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 822 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4380;
        (field_4845 as typeof field_4845 & { method_995: (arg0?: unknown) => void }).method_995 = method_4381;
        field_4845.oncontextmenu = method_4382;
        if (field_4845.addEventListener) {
            (
                field_4845.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 822 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4845.addEventListener
            )(
                'touchstart',
                method_4383 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 822 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4845.addEventListener('touchend', method_4384, false);
            field_4845.addEventListener('touchcancel', method_4384, false);
            field_4845.addEventListener('touchleave', method_4385, false);
            (
                field_4845.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 822 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4845.addEventListener
            )(
                'touchmove',
                method_4386 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 822 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 822 obf: bootstrap.bwz._jrx
    static resetPool(): void {
        field_4845.onmousedown = null;
        field_4845.onmouseup = null;
        field_4845.onmousemove = null;
        (field_4845 as typeof field_4845 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4845 as typeof field_4845 & { method_995: unknown }).method_995 = null;
        field_4845.oncontextmenu = null;
        if (field_4845.removeEventListener) {
            (field_4845.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4845.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4845.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4845.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4845.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4845.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4845.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4845.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4845.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4845.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 822 obf: bootstrap.bwz._jry
    static method_987(arg0: number): boolean {
        if (field_4849[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.bwz._jrz
    static method_988(): boolean {
        for (let var1 = 0; var1 < field_4849.length; var1++) {
            if (field_4849[var1]) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bwz._jsb
    static method_989(): { x: number; y: number } {
        return {
            x: field_4847,
            y: field_4848
        };
    }

    // 822 obf: bootstrap.bwz._jsc
    static method_990(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4856 === field_4855) {
            return undefined;
        }
        return field_4854[field_4856];
    }

    // 822 obf: bootstrap.bwz._jsd
    static method_991(): void {
        if (field_4856 !== field_4855) {
            field_4856++;
            if (field_4856 >= field_4854.length) {
                field_4856 = 0;
            }
        }
    }

    // 822 obf: bootstrap.bwz._jsf
    static method_992(): { x: number; y: number } {
        const var1 = {
            x: field_4847 - field_4850,
            y: field_4848 - field_4851
        };
        field_4850 = field_4847;
        field_4851 = field_4848;
        return var1;
    }

    // 822 obf: bootstrap.bwz._jsg
    static method_993(): number {
        const var1 = field_4853;
        field_4853 = 0;
        return var1;
    }

    // 822 obf: bootstrap.bwz._jsi
    static method_994(): { x: number; y: number; field_1004: unknown } | undefined {
        if (field_4859 === field_4858) {
            return undefined;
        }
        const var1 = field_4857[field_4859];
        field_4859++;
        if (field_4859 >= field_4857.length) {
            field_4859 = 0;
        }
        return var1;
    }
}

// 822 obf: bootstrap.bwz.I
let field_4852 = Mouse.field_1002;

// 822 obf: bootstrap.bwz.k
let field_4853 = 0;
// 822 obf: bootstrap.bwz.m
const field_4854 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 822 obf: bootstrap.bwz.s
let field_4855 = 0;
// 822 obf: bootstrap.bwz.G
let field_4856 = 0;
// 822 obf: bootstrap.bwz.v
const field_4857 = new Array<{ x: number; y: number; field_1004: unknown }>(100);
// 822 obf: bootstrap.bwz.D
let field_4858 = 0;
// 822 obf: bootstrap.bwz.t
let field_4859 = 0;

// 822 obf: bootstrap.bwz.a
const method_4388 = Mouse.method_987;

// 822 obf: bootstrap.bwz.K
const method_4389 = Mouse.method_988;

// 822 obf: bootstrap.bwz.F
const method_4390 = Mouse.method_989;

// 822 obf: bootstrap.bwz.E
const method_4391 = Mouse.method_990;

// 822 obf: bootstrap.bwz.C
const method_4392 = Mouse.method_991;

// 822 obf: bootstrap.bwz.z
const method_4393 = Mouse.method_992;

// 822 obf: bootstrap.bwz.y
const method_4394 = Mouse.method_993;

// 822 obf: bootstrap.bwz.h
method_4377 = (arg0): void => {
    method_4387(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 822 obf: bootstrap.bwz.d
method_4378 = (arg0): void => {
    field_4849[arg0.button] = false;
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.q
method_4379 = (arg0): void => {
    const var1 = (field_4845 as typeof field_4845 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4847 = arg0.clientX - (var1 as { left: number }).left;
    field_4848 = arg0.clientY - (var1 as { top: number }).top;
    field_4857[field_4858] = {
        x: field_4847,
        y: field_4848,
        field_1004: arg0.timeStamp
    };
    field_4858++;
    if (field_4858 >= field_4857.length) {
        field_4858 = 0;
    }
    if (field_4858 === field_4859) {
        field_4859++;
        if (field_4859 >= field_4857.length) {
            field_4859 = 0;
        }
    }
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.n
method_4380 = (arg0): void => {
    field_4853 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.o
method_4381 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4849.length; var1++) {
        field_4849[var1] = false;
    }
};

// 822 obf: bootstrap.bwz.u
method_4382 = (arg0?: unknown): boolean => {
    return false;
};

// 822 obf: bootstrap.bwz.c
method_4383 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4387(var1.pageX, var1.pageY, field_4852);
    field_4847 = var1.pageX;
    field_4848 = var1.pageY;
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.b
method_4384 = (arg0): void => {
    field_4849[field_4852] = false;
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.g
method_4385 = (arg0?: unknown): void => {};

// 822 obf: bootstrap.bwz.e
method_4386 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4847 = var1.pageX;
    field_4848 = var1.pageY;
    arg0.preventDefault();
};

// 822 obf: bootstrap.bwz.r
method_4387 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4845 as typeof field_4845 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4849[arg2] = true;
    field_4850 = arg0;
    field_4851 = arg1;
    field_4854[field_4855] = {
        position: {
            x: field_4847,
            y: field_4848
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4855++;
    if (field_4855 >= field_4854.length) {
        field_4855 = 0;
    }
    if (field_4855 === field_4856) {
        field_4856++;
        if (field_4856 >= field_4854.length) {
            field_4856 = 0;
        }
    }
};
