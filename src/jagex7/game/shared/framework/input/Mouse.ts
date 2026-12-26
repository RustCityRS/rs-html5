// 780 obf: bootstrap.gm.f
let method_4050: (arg0: {
    // 780 obf: bootstrap.clientX
    clientX: number;
    // 780 obf: bootstrap.clientY
    clientY: number;
    // 780 obf: bootstrap.button
    button: number;

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.c
let method_4051: (arg0: {
    // 780 obf: bootstrap.button
    button: number;

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.q
let method_4052: (arg0: {
    // 780 obf: bootstrap.clientX
    clientX: number;
    // 780 obf: bootstrap.clientY
    clientY: number;
    // 780 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.n
let method_4053: (arg0: {
    // 780 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.p
let method_4054: (arg0?: unknown) => void;
// 780 obf: bootstrap.gm.x
let method_4055: (arg0?: unknown) => boolean;
// 780 obf: bootstrap.gm.b
let method_4056: (arg0: {
    // 780 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.a
let method_4057: (arg0: {
    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.e
let method_4058: (arg0?: unknown) => void;
// 780 obf: bootstrap.gm.d
let method_4059: (arg0: {
    // 780 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 780 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 780 obf: bootstrap.gm.s
let method_4060: (arg0: number, arg1: number, arg2: number) => void;

// Candidate method: _jkr = resetPool

// 780 obf: bootstrap.gm.G
let field_4345: typeof document;

// 780 obf: bootstrap.gm.i
let field_4347 = -1;
let field_4348 = -1;
// 780 obf: bootstrap.gm.I
const field_4349 = [false, false, false];
// 780 obf: bootstrap.gm.E
let field_4350: number;
let field_4351: number;

// 780 obf: bootstrap.gm.B
// 780 obf: bootstrap.gm
export class Mouse {
    private constructor() {}

    // 780 obf: bootstrap.gm._jkl
    static readonly field_659: number = 0;

    // 780 obf: bootstrap.gm._jkm
    static readonly field_660: number = 1;

    // 780 obf: bootstrap.gm._jkn
    static readonly field_661: number = 2;

    // 780 obf: bootstrap.gm._jko
    static method_396(arg0: number): void {
        field_4352 = arg0;
    }

    // 780 obf: bootstrap.gm._bi
    static method_7(arg0?: string): void {
        field_4345 = document;
        if (arg0 !== undefined) {
            (field_4345 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4345 === undefined) {
            throw new Error('940 ' + arg0);
        }
        field_4345.onmousedown = method_4050;
        field_4345.onmouseup = method_4051;
        field_4345.onmousemove = method_4052;
        (
            field_4345 as typeof field_4345 & {
                onmousewheel: (arg0: {
                    // 780 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 780 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4053;
        (field_4345 as typeof field_4345 & { method_405: (arg0?: unknown) => void }).method_405 = method_4054;
        field_4345.oncontextmenu = method_4055;
        if (field_4345.addEventListener) {
            (
                field_4345.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 780 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4345.addEventListener
            )(
                'touchstart',
                method_4056 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 780 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4345.addEventListener('touchend', method_4057, false);
            field_4345.addEventListener('touchcancel', method_4057, false);
            field_4345.addEventListener('touchleave', method_4058, false);
            (
                field_4345.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 780 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4345.addEventListener
            )(
                'touchmove',
                method_4059 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 780 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 780 obf: bootstrap.gm._jkr
    static method_258(): void {
        field_4345.onmousedown = null;
        field_4345.onmouseup = null;
        field_4345.onmousemove = null;
        (field_4345 as typeof field_4345 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4345 as typeof field_4345 & { method_405: unknown }).method_405 = null;
        field_4345.oncontextmenu = null;
        if (field_4345.removeEventListener) {
            (field_4345.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4345.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4345.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4345.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4345.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4345.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4345.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4345.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4345.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4345.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 780 obf: bootstrap.gm._jkt
    static method_397(arg0: number): boolean {
        if (field_4349[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.gm._jkv
    static method_398(): boolean {
        for (let var1 = 0; var1 < field_4349.length; var1++) {
            if (field_4349[var1]) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.gm._jkx
    static method_399(): { x: number; y: number } {
        return {
            x: field_4347,
            y: field_4348
        };
    }

    // 780 obf: bootstrap.gm._jky
    static method_400(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4356 === field_4355) {
            return undefined;
        }
        return field_4354[field_4356];
    }

    // 780 obf: bootstrap.gm._jkz
    static method_401(): void {
        if (field_4356 !== field_4355) {
            field_4356++;
            if (field_4356 >= field_4354.length) {
                field_4356 = 0;
            }
        }
    }

    // 780 obf: bootstrap.gm._jla
    static method_402(): { x: number; y: number } {
        const var1 = {
            x: field_4347 - field_4350,
            y: field_4348 - field_4351
        };
        field_4350 = field_4347;
        field_4351 = field_4348;
        return var1;
    }

    // 780 obf: bootstrap.gm._jlc
    static method_403(): number {
        const var1 = field_4353;
        field_4353 = 0;
        return var1;
    }

    // 780 obf: bootstrap.gm._jld
    static method_404(): { x: number; y: number; field_662: unknown } | undefined {
        if (field_4359 === field_4358) {
            return undefined;
        }
        const var1 = field_4357[field_4359];
        field_4359++;
        if (field_4359 >= field_4357.length) {
            field_4359 = 0;
        }
        return var1;
    }
}

// 780 obf: bootstrap.gm.H
let field_4352 = Mouse.field_660;

// 780 obf: bootstrap.gm.k
let field_4353 = 0;
// 780 obf: bootstrap.gm.m
const field_4354 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 780 obf: bootstrap.gm.v
let field_4355 = 0;
// 780 obf: bootstrap.gm.F
let field_4356 = 0;
// 780 obf: bootstrap.gm.z
const field_4357 = new Array<{ x: number; y: number; field_662: unknown }>(100);
// 780 obf: bootstrap.gm.r
let field_4358 = 0;
// 780 obf: bootstrap.gm.g
let field_4359 = 0;

// 780 obf: bootstrap.gm.C
const method_4061 = Mouse.method_397;

// 780 obf: bootstrap.gm.A
const method_4062 = Mouse.method_398;

// 780 obf: bootstrap.gm.y
const method_4063 = Mouse.method_399;

// 780 obf: bootstrap.gm.u
const method_4064 = Mouse.method_400;

// 780 obf: bootstrap.gm.t
const method_4065 = Mouse.method_401;

// 780 obf: bootstrap.gm.o
const method_4066 = Mouse.method_402;

// 780 obf: bootstrap.gm.j
const method_4067 = Mouse.method_403;

// 780 obf: bootstrap.gm.f
method_4050 = (arg0): void => {
    method_4060(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 780 obf: bootstrap.gm.c
method_4051 = (arg0): void => {
    field_4349[arg0.button] = false;
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.q
method_4052 = (arg0): void => {
    const var1 = (field_4345 as typeof field_4345 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4347 = arg0.clientX - (var1 as { left: number }).left;
    field_4348 = arg0.clientY - (var1 as { top: number }).top;
    field_4357[field_4358] = {
        x: field_4347,
        y: field_4348,
        field_662: arg0.timeStamp
    };
    field_4358++;
    if (field_4358 >= field_4357.length) {
        field_4358 = 0;
    }
    if (field_4358 === field_4359) {
        field_4359++;
        if (field_4359 >= field_4357.length) {
            field_4359 = 0;
        }
    }
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.n
method_4053 = (arg0): void => {
    field_4353 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.p
method_4054 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4349.length; var1++) {
        field_4349[var1] = false;
    }
};

// 780 obf: bootstrap.gm.x
method_4055 = (arg0?: unknown): boolean => {
    return false;
};

// 780 obf: bootstrap.gm.b
method_4056 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4060(var1.pageX, var1.pageY, field_4352);
    field_4347 = var1.pageX;
    field_4348 = var1.pageY;
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.a
method_4057 = (arg0): void => {
    field_4349[field_4352] = false;
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.e
method_4058 = (arg0?: unknown): void => {};

// 780 obf: bootstrap.gm.d
method_4059 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4347 = var1.pageX;
    field_4348 = var1.pageY;
    arg0.preventDefault();
};

// 780 obf: bootstrap.gm.s
method_4060 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4345 as typeof field_4345 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4349[arg2] = true;
    field_4350 = arg0;
    field_4351 = arg1;
    field_4354[field_4355] = {
        position: {
            x: field_4347,
            y: field_4348
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4355++;
    if (field_4355 >= field_4354.length) {
        field_4355 = 0;
    }
    if (field_4355 === field_4356) {
        field_4356++;
        if (field_4356 >= field_4354.length) {
            field_4356 = 0;
        }
    }
};
