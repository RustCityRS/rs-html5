// 789 obf: bootstrap.bpz.j
let method_4208: (arg0: {
    // 789 obf: bootstrap.clientX
    clientX: number;
    // 789 obf: bootstrap.clientY
    clientY: number;
    // 789 obf: bootstrap.button
    button: number;

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.f
let method_4209: (arg0: {
    // 789 obf: bootstrap.button
    button: number;

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.s
let method_4210: (arg0: {
    // 789 obf: bootstrap.clientX
    clientX: number;
    // 789 obf: bootstrap.clientY
    clientY: number;
    // 789 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.q
let method_4211: (arg0: {
    // 789 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.r
let method_4212: (arg0?: unknown) => void;
// 789 obf: bootstrap.bpz.v
let method_4213: (arg0?: unknown) => boolean;
// 789 obf: bootstrap.bpz.e
let method_4214: (arg0: {
    // 789 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.c
let method_4215: (arg0: {
    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.i
let method_4216: (arg0?: unknown) => void;
// 789 obf: bootstrap.bpz.h
let method_4217: (arg0: {
    // 789 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 789 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 789 obf: bootstrap.bpz.t
let method_4218: (arg0: number, arg1: number, arg2: number) => void;

// 789 obf: bootstrap.bpz.D
let field_4604: typeof document;

// 789 obf: bootstrap.bpz.m
let field_4606 = -1;
let field_4607 = -1;
// 789 obf: bootstrap.bpz.H
const field_4608 = [false, false, false];
// 789 obf: bootstrap.bpz.A
let field_4609: number;
let field_4610: number;

// 789 obf: bootstrap.bpz.y
// 789 obf: bootstrap.bpz
export class Mouse {
    private constructor() {}

    // 789 obf: bootstrap.bpz._jmv
    static readonly field_759: number = 0;

    // 789 obf: bootstrap.bpz._jmx
    static readonly field_760: number = 1;

    // 789 obf: bootstrap.bpz._jmz
    static readonly field_761: number = 2;

    // 789 obf: bootstrap.bpz._jna
    static method_717(arg0: number): void {
        field_4611 = arg0;
    }

    // 789 obf: bootstrap.bpz._bi
    static method_27(arg0?: string): void {
        field_4604 = document;
        if (arg0 !== undefined) {
            (field_4604 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_4604 === undefined) {
            throw new Error('755 ' + arg0);
        }
        field_4604.onmousedown = method_4208;
        field_4604.onmouseup = method_4209;
        field_4604.onmousemove = method_4210;
        (
            field_4604 as typeof field_4604 & {
                onmousewheel: (arg0: {
                    // 789 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 789 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_4211;
        (field_4604 as typeof field_4604 & { method_726: (arg0?: unknown) => void }).method_726 = method_4212;
        field_4604.oncontextmenu = method_4213;
        if (field_4604.addEventListener) {
            (
                field_4604.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 789 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4604.addEventListener
            )(
                'touchstart',
                method_4214 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 789 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_4604.addEventListener('touchend', method_4215, false);
            field_4604.addEventListener('touchcancel', method_4215, false);
            field_4604.addEventListener('touchleave', method_4216, false);
            (
                field_4604.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 789 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_4604.addEventListener
            )(
                'touchmove',
                method_4217 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 789 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 789 obf: bootstrap.bpz._jnd
    static resetPool(): void {
        field_4604.onmousedown = null;
        field_4604.onmouseup = null;
        field_4604.onmousemove = null;
        (field_4604 as typeof field_4604 & { onmousewheel: unknown }).onmousewheel = null;
        (field_4604 as typeof field_4604 & { method_726: unknown }).method_726 = null;
        field_4604.oncontextmenu = null;
        if (field_4604.removeEventListener) {
            (field_4604.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4604.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_4604.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4604.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_4604.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4604.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_4604.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4604.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_4604.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_4604.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 789 obf: bootstrap.bpz._jne
    static method_718(arg0: number): boolean {
        if (field_4608[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.bpz._jng
    static method_719(): boolean {
        for (let var1 = 0; var1 < field_4608.length; var1++) {
            if (field_4608[var1]) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.bpz._jni
    static method_720(): { x: number; y: number } {
        return {
            x: field_4606,
            y: field_4607
        };
    }

    // 789 obf: bootstrap.bpz._jnk
    static method_721(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_4615 === field_4614) {
            return undefined;
        }
        return field_4613[field_4615];
    }

    // 789 obf: bootstrap.bpz._jnm
    static method_722(): void {
        if (field_4615 !== field_4614) {
            field_4615++;
            if (field_4615 >= field_4613.length) {
                field_4615 = 0;
            }
        }
    }

    // 789 obf: bootstrap.bpz._jnn
    static method_723(): { x: number; y: number } {
        const var1 = {
            x: field_4606 - field_4609,
            y: field_4607 - field_4610
        };
        field_4609 = field_4606;
        field_4610 = field_4607;
        return var1;
    }

    // 789 obf: bootstrap.bpz._jnp
    static method_724(): number {
        const var1 = field_4612;
        field_4612 = 0;
        return var1;
    }

    // 789 obf: bootstrap.bpz._jnq
    static method_725(): { x: number; y: number; field_762: unknown } | undefined {
        if (field_4618 === field_4617) {
            return undefined;
        }
        const var1 = field_4616[field_4618];
        field_4618++;
        if (field_4618 >= field_4616.length) {
            field_4618 = 0;
        }
        return var1;
    }
}

// 789 obf: bootstrap.bpz.G
let field_4611 = Mouse.field_760;

// 789 obf: bootstrap.bpz.n
let field_4612 = 0;
// 789 obf: bootstrap.bpz.o
const field_4613 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 789 obf: bootstrap.bpz.u
let field_4614 = 0;
// 789 obf: bootstrap.bpz.C
let field_4615 = 0;
// 789 obf: bootstrap.bpz.x
const field_4616 = new Array<{ x: number; y: number; field_762: unknown }>(100);
// 789 obf: bootstrap.bpz.g
let field_4617 = 0;
// 789 obf: bootstrap.bpz.a
let field_4618 = 0;

// 789 obf: bootstrap.bpz.d
const method_4219 = Mouse.method_718;

// 789 obf: bootstrap.bpz.b
const method_4220 = Mouse.method_719;

// 789 obf: bootstrap.bpz.J
const method_4221 = Mouse.method_720;

// 789 obf: bootstrap.bpz.I
const method_4222 = Mouse.method_721;

// 789 obf: bootstrap.bpz.F
const method_4223 = Mouse.method_722;

// 789 obf: bootstrap.bpz.E
const method_4224 = Mouse.method_723;

// 789 obf: bootstrap.bpz.B
const method_4225 = Mouse.method_724;

// 789 obf: bootstrap.bpz.j
method_4208 = (arg0): void => {
    method_4218(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 789 obf: bootstrap.bpz.f
method_4209 = (arg0): void => {
    field_4608[arg0.button] = false;
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.s
method_4210 = (arg0): void => {
    const var1 = (field_4604 as typeof field_4604 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_4606 = arg0.clientX - (var1 as { left: number }).left;
    field_4607 = arg0.clientY - (var1 as { top: number }).top;
    field_4616[field_4617] = {
        x: field_4606,
        y: field_4607,
        field_762: arg0.timeStamp
    };
    field_4617++;
    if (field_4617 >= field_4616.length) {
        field_4617 = 0;
    }
    if (field_4617 === field_4618) {
        field_4618++;
        if (field_4618 >= field_4616.length) {
            field_4618 = 0;
        }
    }
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.q
method_4211 = (arg0): void => {
    field_4612 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.r
method_4212 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_4608.length; var1++) {
        field_4608[var1] = false;
    }
};

// 789 obf: bootstrap.bpz.v
method_4213 = (arg0?: unknown): boolean => {
    return false;
};

// 789 obf: bootstrap.bpz.e
method_4214 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_4218(var1.pageX, var1.pageY, field_4611);
    field_4606 = var1.pageX;
    field_4607 = var1.pageY;
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.c
method_4215 = (arg0): void => {
    field_4608[field_4611] = false;
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.i
method_4216 = (arg0?: unknown): void => {};

// 789 obf: bootstrap.bpz.h
method_4217 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_4606 = var1.pageX;
    field_4607 = var1.pageY;
    arg0.preventDefault();
};

// 789 obf: bootstrap.bpz.t
method_4218 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_4604 as typeof field_4604 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_4608[arg2] = true;
    field_4609 = arg0;
    field_4610 = arg1;
    field_4613[field_4614] = {
        position: {
            x: field_4606,
            y: field_4607
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_4614++;
    if (field_4614 >= field_4613.length) {
        field_4614 = 0;
    }
    if (field_4614 === field_4615) {
        field_4615++;
        if (field_4615 >= field_4613.length) {
            field_4615 = 0;
        }
    }
};
