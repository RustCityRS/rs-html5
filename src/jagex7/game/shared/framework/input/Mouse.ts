// 858 obf: bootstrap.pi.o
let method_3173: (arg0: {
    // 858 obf: bootstrap.clientX
    clientX: number;
    // 858 obf: bootstrap.clientY
    clientY: number;
    // 858 obf: bootstrap.button
    button: number;

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.i
let method_3174: (arg0: {
    // 858 obf: bootstrap.button
    button: number;

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.y
let method_3175: (arg0: {
    // 858 obf: bootstrap.clientX
    clientX: number;
    // 858 obf: bootstrap.clientY
    clientY: number;
    // 858 obf: bootstrap.timeStamp
    timeStamp: unknown;

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.v
let method_3176: (arg0: {
    // 858 obf: bootstrap.wheelDelta
    wheelDelta: number;

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.x
let method_3177: (arg0?: unknown) => void;
// 858 obf: bootstrap.pi.B
let method_3178: (arg0?: unknown) => boolean;
// 858 obf: bootstrap.pi.g
let method_3179: (arg0: {
    // 858 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.b
let method_3180: (arg0: {
    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.n
let method_3181: (arg0?: unknown) => void;
// 858 obf: bootstrap.pi.j
let method_3182: (arg0: {
    // 858 obf: bootstrap.targetTouches
    targetTouches: { pageX: number; pageY: number }[];

    // 858 obf: bootstrap.preventDefault
    preventDefault: () => void;
}) => void;
// 858 obf: bootstrap.pi.z
let method_3183: (arg0: number, arg1: number, arg2: number) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.pi.H
let field_3144: typeof document;

// 858 obf: bootstrap.pi.s
let field_3146 = -1;
let field_3147 = -1;
// 858 obf: bootstrap.pi.J
const field_3148 = [false, false, false];
// 858 obf: bootstrap.pi.F
let field_3149: number;
let field_3150: number;

// 858 obf: bootstrap.pi.D
// 858 obf: bootstrap.pi
export class Mouse {
    private constructor() {}

    // 858 obf: bootstrap.pi._jvr
    static readonly field_911: number = 0;

    // 858 obf: bootstrap.pi._jvt
    static readonly field_912: number = 1;

    // 858 obf: bootstrap.pi._jvv
    static readonly field_913: number = 2;

    // 858 obf: bootstrap.pi._jvx
    static method_853(arg0: number): void {
        field_3151 = arg0;
    }

    // 858 obf: bootstrap.pi._bf
    static method_7(arg0?: string): void {
        field_3144 = document;
        if (arg0 !== undefined) {
            (field_3144 as Document | HTMLElement | null) = document.getElementById(arg0);
        }
        if (field_3144 === undefined) {
            throw new Error('1191 ' + arg0);
        }
        field_3144.onmousedown = method_3173;
        field_3144.onmouseup = method_3174;
        field_3144.onmousemove = method_3175;
        (
            field_3144 as typeof field_3144 & {
                onmousewheel: (arg0: {
                    // 858 obf: bootstrap.wheelDelta
                    wheelDelta: number;

                    // 858 obf: bootstrap.preventDefault
                    preventDefault: () => void;
                }) => void;
            }
        ).onmousewheel = method_3176;
        (field_3144 as typeof field_3144 & { method_862: (arg0?: unknown) => void }).method_862 = method_3177;
        field_3144.oncontextmenu = method_3178;
        if (field_3144.addEventListener) {
            (
                field_3144.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 858 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_3144.addEventListener
            )(
                'touchstart',
                method_3179 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 858 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
            field_3144.addEventListener('touchend', method_3180, false);
            field_3144.addEventListener('touchcancel', method_3180, false);
            field_3144.addEventListener('touchleave', method_3181, false);
            (
                field_3144.addEventListener as ((
                    arg0: string,
                    arg1:
                        | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                        | ((arg0: {
                              // 858 obf: bootstrap.preventDefault
                              preventDefault: () => void;
                          }) => void)
                        | ((arg0?: unknown) => void),
                    arg2: boolean
                ) => void) &
                    typeof field_3144.addEventListener
            )(
                'touchmove',
                method_3182 as
                    | ((arg0: { targetTouches: { pageX: unknown; pageY: unknown }[]; preventDefault: () => void }) => void)
                    | ((arg0: {
                          // 858 obf: bootstrap.preventDefault
                          preventDefault: () => void;
                      }) => void)
                    | ((arg0?: unknown) => void),
                false
            );
        }
    }

    // 858 obf: bootstrap.pi._jvz
    static resetPool(): void {
        field_3144.onmousedown = null;
        field_3144.onmouseup = null;
        field_3144.onmousemove = null;
        (field_3144 as typeof field_3144 & { onmousewheel: unknown }).onmousewheel = null;
        (field_3144 as typeof field_3144 & { method_862: unknown }).method_862 = null;
        field_3144.oncontextmenu = null;
        if (field_3144.removeEventListener) {
            (field_3144.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_3144.removeEventListener)(
                'touchstart',
                null,
                false
            );
            (field_3144.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_3144.removeEventListener)(
                'touchend',
                null,
                false
            );
            (field_3144.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_3144.removeEventListener)(
                'touchcancel',
                null,
                false
            );
            (field_3144.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_3144.removeEventListener)(
                'touchleave',
                null,
                false
            );
            (field_3144.removeEventListener as ((arg0: string, arg1: null, arg2: boolean) => void) & typeof field_3144.removeEventListener)(
                'touchmove',
                null,
                false
            );
        }
    }

    // 858 obf: bootstrap.pi._jwb
    static method_854(arg0: number): boolean {
        if (field_3148[arg0]) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.pi._jwd
    static method_855(): boolean {
        for (let var1 = 0; var1 < field_3148.length; var1++) {
            if (field_3148[var1]) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.pi._jwf
    static method_856(): { x: number; y: number } {
        return {
            x: field_3146,
            y: field_3147
        };
    }

    // 858 obf: bootstrap.pi._jwg
    static method_857(): { position: { x: number; y: number }; button: number; timeStamp: unknown } | undefined {
        if (field_3155 === field_3154) {
            return undefined;
        }
        return field_3153[field_3155];
    }

    // 858 obf: bootstrap.pi._jwi
    static method_858(): void {
        if (field_3155 !== field_3154) {
            field_3155++;
            if (field_3155 >= field_3153.length) {
                field_3155 = 0;
            }
        }
    }

    // 858 obf: bootstrap.pi._jwk
    static method_859(): { x: number; y: number } {
        const var1 = {
            x: field_3146 - field_3149,
            y: field_3147 - field_3150
        };
        field_3149 = field_3146;
        field_3150 = field_3147;
        return var1;
    }

    // 858 obf: bootstrap.pi._jwl
    static method_860(): number {
        const var1 = field_3152;
        field_3152 = 0;
        return var1;
    }

    // 858 obf: bootstrap.pi._jwm
    static method_861(): { x: number; y: number; field_914: unknown } | undefined {
        if (field_3158 === field_3157) {
            return undefined;
        }
        const var1 = field_3156[field_3158];
        field_3158++;
        if (field_3158 >= field_3156.length) {
            field_3158 = 0;
        }
        return var1;
    }
}

// 858 obf: bootstrap.pi.I
let field_3151 = Mouse.field_912;

// 858 obf: bootstrap.pi.t
let field_3152 = 0;
// 858 obf: bootstrap.pi.u
const field_3153 = new Array<{ position: { x: number; y: number }; button: number; timeStamp: unknown }>(10);
// 858 obf: bootstrap.pi.A
let field_3154 = 0;
// 858 obf: bootstrap.pi.G
let field_3155 = 0;
// 858 obf: bootstrap.pi.C
const field_3156 = new Array<{ x: number; y: number; field_914: unknown }>(100);
// 858 obf: bootstrap.pi.q
let field_3157 = 0;
// 858 obf: bootstrap.pi.m
let field_3158 = 0;

// 858 obf: bootstrap.pi.k
const method_3184 = Mouse.method_854;

// 858 obf: bootstrap.pi.h
const method_3185 = Mouse.method_855;

// 858 obf: bootstrap.pi.e
const method_3186 = Mouse.method_856;

// 858 obf: bootstrap.pi.d
const method_3187 = Mouse.method_857;

// 858 obf: bootstrap.pi.c
const method_3188 = Mouse.method_858;

// 858 obf: bootstrap.pi.a
const method_3189 = Mouse.method_859;

// 858 obf: bootstrap.pi.K
const method_3190 = Mouse.method_860;

// 858 obf: bootstrap.pi.o
method_3173 = (arg0): void => {
    method_3183(arg0.clientX, arg0.clientY, arg0.button);
    arg0.preventDefault();
    window.focus();
};

// 858 obf: bootstrap.pi.i
method_3174 = (arg0): void => {
    field_3148[arg0.button] = false;
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.y
method_3175 = (arg0): void => {
    const var1 = (field_3144 as typeof field_3144 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    field_3146 = arg0.clientX - (var1 as { left: number }).left;
    field_3147 = arg0.clientY - (var1 as { top: number }).top;
    field_3156[field_3157] = {
        x: field_3146,
        y: field_3147,
        field_914: arg0.timeStamp
    };
    field_3157++;
    if (field_3157 >= field_3156.length) {
        field_3157 = 0;
    }
    if (field_3157 === field_3158) {
        field_3158++;
        if (field_3158 >= field_3156.length) {
            field_3158 = 0;
        }
    }
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.v
method_3176 = (arg0): void => {
    field_3152 += arg0.wheelDelta;
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.x
method_3177 = (arg0?: unknown): void => {
    for (let var1 = 0; var1 < field_3148.length; var1++) {
        field_3148[var1] = false;
    }
};

// 858 obf: bootstrap.pi.B
method_3178 = (arg0?: unknown): boolean => {
    return false;
};

// 858 obf: bootstrap.pi.g
method_3179 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    method_3183(var1.pageX, var1.pageY, field_3151);
    field_3146 = var1.pageX;
    field_3147 = var1.pageY;
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.b
method_3180 = (arg0): void => {
    field_3148[field_3151] = false;
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.n
method_3181 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.pi.j
method_3182 = (arg0): void => {
    const var1 = arg0.targetTouches[0];
    field_3146 = var1.pageX;
    field_3147 = var1.pageY;
    arg0.preventDefault();
};

// 858 obf: bootstrap.pi.z
method_3183 = (arg0: number, arg1: number, arg2: number): void => {
    const var1 = (field_3144 as typeof field_3144 & { getBoundingClientRect: () => unknown }).getBoundingClientRect();
    arg0 -= (var1 as { left: number }).left;
    arg1 -= (var1 as { top: number }).top;
    field_3148[arg2] = true;
    field_3149 = arg0;
    field_3150 = arg1;
    field_3153[field_3154] = {
        position: {
            x: field_3146,
            y: field_3147
        },
        button: arg2,
        timeStamp: Date.now()
    };
    field_3154++;
    if (field_3154 >= field_3153.length) {
        field_3154 = 0;
    }
    if (field_3154 === field_3155) {
        field_3155++;
        if (field_3155 >= field_3153.length) {
            field_3155 = 0;
        }
    }
};
