// 783 obf: bootstrap.bte.g
let method_3920: (arg0: {
    // 783 obf: bootstrap.clientX
    clientX: number;
    // 783 obf: bootstrap.clientY
    clientY: number;
    // 783 obf: bootstrap.button
    button: number;

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.c
let method_3921: (arg0: {
    // 783 obf: bootstrap.button
    button: number;

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.t
let method_3922: (arg0: {
    // 783 obf: bootstrap.clientX
    clientX: number;
    // 783 obf: bootstrap.clientY
    clientY: number;
    // 783 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.r
let method_3923: (arg0: {
    // 783 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.s
let method_3924: (arg0?: unknown) => void;
// 783 obf: bootstrap.bte.z
let method_3925: (arg0?: unknown) => boolean;
// 783 obf: bootstrap.bte.b
let method_3926: (arg0: {
    // 783 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.a
let method_3927: (arg0: {
    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.e
let method_3928: (arg0?: unknown) => void;
// 783 obf: bootstrap.bte.d
let method_3929: (arg0: {
    // 783 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 783 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 783 obf: bootstrap.bte.u
let method_3930: (arg0: number, arg1: number, arg2: number) => void;

// Candidate method: _jkx = resetPool

// 783 obf: bootstrap.bte.H
let field_4188: typeof document;

// 783 obf: bootstrap.bte.k
let field_4190 = -1;
let field_4191 = -1;
// 783 obf: bootstrap.bte.J
const field_4192 = [false, false, false];
// 783 obf: bootstrap.bte.E
let field_4193: number;
let field_4194: number;

// 783 obf: bootstrap.bte.C
// 783 obf: bootstrap.bte
export class Mouse {
    private constructor() {}

    // 783 obf: bootstrap.bte._jkp
    static readonly field_512: number = 0;

    // 783 obf: bootstrap.bte._jkq
    static readonly field_513: number = 1;

    // 783 obf: bootstrap.bte._jks
    static readonly field_514: number = 2;

    // 783 obf: bootstrap.bte._jku
    static method_328(arg0: number): void {
        field_4195 = arg0;
    }

    // 783 obf: bootstrap.bte._bg
    static method_1(arg0?: string): void {
        field_4188 = document;
        if (arg0 !== undefined) {
            (field_4188 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4188 === undefined) {
            throw new Error('1217 ' + arg0);
        }
        field_4188.onmousedown = method_3920;
        field_4188.onmouseup = method_3921;
        field_4188.onmousemove = method_3922;
        (
            field_4188 as typeof field_4188 & {
                onmousewheel: (arg0: {
                    // 783 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 783 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_3923;
        (field_4188 as typeof field_4188 & { method_338: (arg0?: unknown) => void }).method_338 = method_3924;
        field_4188.oncontextmenu = method_3925;
        if (field_4188.addEventListener) {
            (
                field_4188.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 783 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4188.addEventListener
            )(
                'touchstart',
                method_3926 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 783 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4188.addEventListener('touchend', method_3927, false);
            field_4188.addEventListener('touchcancel', method_3927, false);
            field_4188.addEventListener('touchleave', method_3928, false);
            (
                field_4188.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 783 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4188.addEventListener
            )(
                'touchmove',
                method_3929 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 783 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 783 obf: bootstrap.bte._jkx
    static method_329(): void {
        field_4188.onmousedown = null;
        field_4188.onmouseup = null;
        field_4188.onmousemove = null;
        (field_4188 as typeof field_4188 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4188 as typeof field_4188 & { method_338: unknown }).method_338 = null;
        field_4188.oncontextmenu = null;
        if (field_4188.removeEventListener) {
            (field_4188.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4188.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4188.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4188.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4188.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4188.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4188.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4188.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4188.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4188.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 783 obf: bootstrap.bte._jky
    static method_330(arg0: number): boolean {
        if (field_4192[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.bte._jkz
    static method_331(): boolean {
        for (let var1 = 0; var1 < field_4192.length; var1++) {
            if (field_4192[var1]) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bte._jlb
    static method_332(): { x: number; y: number } {
        return {
            x: field_4190,
            y: field_4191
        };
    }

    // 783 obf: bootstrap.bte._jld
    static method_333(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4199 === field_4198) {
            return undefined;
        }
        return field_4197[field_4199];
    }

    // 783 obf: bootstrap.bte._jlf
    static method_334(): void {
        if (field_4199 !== field_4198) {
            field_4199++;
            if (field_4199 >= field_4197.length) {
                field_4199 = 0;
            }
        }
    }

    // 783 obf: bootstrap.bte._jlh
    static method_335(): { x: number; y: number } {
        const var1 = {
            x: field_4190 - field_4193,
            y: field_4191 - field_4194
        };
        field_4193 = field_4190;
        field_4194 = field_4191;
        return var1;
    }

    // 783 obf: bootstrap.bte._jli
    static method_336(): number {
        const var1 = field_4196;
        field_4196 = 0;
        return var1;
    }

    // 783 obf: bootstrap.bte._jlj
    static method_337(): { x: number; y: number; field_515: unknown } | undefined {
        if (field_4202 === field_4201) {
            return undefined;
        }
        const var1 = field_4200[field_4202];
        field_4202++;
        if (field_4202 >= field_4200.length) {
            field_4202 = 0;
        }
        return var1;
    }
}

// 783 obf: bootstrap.bte.I
let field_4195 = Mouse.field_513;

// 783 obf: bootstrap.bte.n
let field_4196 = 0;
// 783 obf: bootstrap.bte.o
const field_4197 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 783 obf: bootstrap.bte.y
let field_4198 = 0;
// 783 obf: bootstrap.bte.G
let field_4199 = 0;
// 783 obf: bootstrap.bte.B
const field_4200 = new Array<{ x: number; y: number; field_515: unknown }>(100);
// 783 obf: bootstrap.bte.F
let field_4201 = 0;
// 783 obf: bootstrap.bte.A
let field_4202 = 0;

// 783 obf: bootstrap.bte.x
const method_3931 = Mouse.method_330;

// 783 obf: bootstrap.bte.v
const method_3932 = Mouse.method_331;

// 783 obf: bootstrap.bte.q
const method_3933 = Mouse.method_332;

// 783 obf: bootstrap.bte.m
const method_3934 = Mouse.method_333;

// 783 obf: bootstrap.bte.i
const method_3935 = Mouse.method_334;

// 783 obf: bootstrap.bte.h
const method_3936 = Mouse.method_335;

// 783 obf: bootstrap.bte.f
const method_3937 = Mouse.method_336;

// 783 obf: bootstrap.bte.g
method_3920 = (arg0): void => {
    method_3930(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 783 obf: bootstrap.bte.c
method_3921 = (arg0): void => {
    field_4192[arg0.button] = false;
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.t
method_3922 = (arg0): void => {
    const var1 = (field_4188 as typeof field_4188 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4190 = arg0.clientX - (var1 as { left: number }).left;
    field_4191 = arg0.clientY - (var1 as { top: number }).top;
    field_4200[field_4201] = {
        x: field_4190,
        y: field_4191,
        field_515: arg0.timeStamp
    };
    field_4201++;
    if (field_4201 >= field_4200.length) {
        field_4201 = 0;
    }
    if (field_4201 === field_4202) {
        field_4202++;
        if (field_4202 >= field_4200.length) {
            field_4202 = 0;
        }
    }
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.r
method_3923 = (arg0): void => {
    field_4196 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.s
method_3924 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4192.length; var1++) {
        field_4192[var1] = false;
    }
};

// 783 obf: bootstrap.bte.z
method_3925 = (arg0?: unknown): boolean => {
    return false;
};

// 783 obf: bootstrap.bte.b
method_3926 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_3930(var1.pageX, var1.pageY, field_4195);
    field_4190 = var1.pageX;
    field_4191 = var1.pageY;
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.a
method_3927 = (arg0): void => {
    field_4192[field_4195] = false;
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.e
method_3928 = (arg0?: unknown): void => {};

// 783 obf: bootstrap.bte.d
method_3929 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4190 = var1.pageX;
    field_4191 = var1.pageY;
    arg0.preventDefault();
};

// 783 obf: bootstrap.bte.u
method_3930 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4188 as typeof field_4188 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4192[arg2] = true;
    field_4193 = arg0;
    field_4194 = arg1;
    field_4197[field_4198] = {
        position: {
            x: field_4190,
            y: field_4191
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4198++;
    if (field_4198 >= field_4197.length) {
        field_4198 = 0;
    }
    if (field_4198 === field_4199) {
        field_4199++;
        if (field_4199 >= field_4197.length) {
            field_4199 = 0;
        }
    }
};
