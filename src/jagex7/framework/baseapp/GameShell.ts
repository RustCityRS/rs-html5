import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_26 } from '../../unidentified/class_26';
import { class_133 } from '../../unidentified/class_133';

// 783 obf: bootstrap.ro.d
let method_3959: () => void;
// 783 obf: bootstrap.ro.y
let field_4238: number | undefined;
// 783 obf: bootstrap.ro.n
let field_4239: number | undefined;
// 783 obf: bootstrap.ro.M
let method_3960: () => void;
// 783 obf: bootstrap.ro.aa
let method_3961: (arg0: boolean) => void;
// 783 obf: bootstrap.ro.ae
let method_3962: (arg0: {
    // 783 obf: bootstrap.stack
    stack: unknown;
}) => void;
// 783 obf: bootstrap.ro.T
let method_3963: (arg0: {
    // 783 obf: bootstrap.stack
    stack: unknown;
}) => void;
// 783 obf: bootstrap.ro.P
let method_3964: () => void;

// 783 obf: bootstrap.ro.i
let field_4240: number;

// 783 obf: bootstrap.ro.A
let field_4241: number;

// 783 obf: bootstrap.ro.ac
let field_4242 = false;
// 783 obf: bootstrap.ro.t
let field_4243 = true;

// 783 obf: bootstrap.ro.L
let method_3965: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 783 obf: bootstrap.ro.j
let method_3966: () => unknown;
// 783 obf: bootstrap.ro.I
let method_3967: () => unknown;
// 783 obf: bootstrap.ro.m
let method_3968: () => unknown;
// 783 obf: bootstrap.ro.C
let method_3969: (arg0: {
    // 783 obf: bootstrap.stack
    stack: unknown;
}) => unknown;
// 783 obf: bootstrap.ro.B
let method_3970: (arg0: class_26) => unknown;
// 783 obf: bootstrap.ro.X
let field_4244: string;

// 783 obf: bootstrap.ro.D
let field_4245: string;
// 783 obf: bootstrap.ro.x
const method_3971 = BrowserRuntime.method_17(window, 'requestAnimationFrame');
// 783 obf: bootstrap.ro.J
const method_3972 = BrowserRuntime.method_17(window, 'cancelAnimationFrame');

// 783 obf: bootstrap.ro.v
let field_4247: unknown;
// 783 obf: bootstrap.ro.F
let field_4248: number;
// 783 obf: bootstrap.ro.Z
let field_4249 = 0;
// 783 obf: bootstrap.ro.O
let field_4250: number;
// 783 obf: bootstrap.ro.R
let field_4251: number;
// 783 obf: bootstrap.ro.a
let field_4252: number;
// 783 obf: bootstrap.ro.W
let field_4253: boolean;
// 783 obf: bootstrap.ro.g
let field_4254 = 0;
let field_4255 = 0;

// 783 obf: bootstrap.ro.e
let field_4256 = 0;
let field_4257 = 0;

// 783 obf: bootstrap.ro.Y
let field_4258 = true;

// 783 obf: bootstrap.ro.S
const field_4259 = 30;
// 783 obf: bootstrap.ro.o
const field_4260 = new Array<number>(field_4259);
// 783 obf: bootstrap.ro.b
let field_4261 = 0;
// 783 obf: bootstrap.ro.Q
let field_4262 = 0;

// 783 obf: bootstrap.ro.k
let field_4263: number | undefined;
// 783 obf: bootstrap.ro.h
let field_4264 = true;

// 783 obf: bootstrap.ro.d
method_3959 = (): void => {
    field_4263 = undefined;
    field_4238 = undefined;
    field_4239 = undefined;
};

// 783 obf: bootstrap.ro.u
const method_3973 = () => {
    if (field_4262 === 0) {
        field_4263 = 0;
        field_4239 = 0;
        field_4238 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4261 - 1;
    let var3 = 0;
    field_4238 = Number.MAX_VALUE;
    field_4239 = 0;
    while (var1 < field_4262) {
        if (var2 < 0) {
            var2 = field_4259 - 1;
        }
        const var4 = field_4260[var2--];
        var3 += var4;
        if (var4 < field_4238) {
            field_4238 = var4;
        }
        if (var4 > field_4239) {
            field_4239 = var4;
        }
        var1++;
    }
    field_4263 = Math.floor(var3 / field_4262);
    return field_4263;
};

// 783 obf: bootstrap.ro.G
let field_4265 = 0;
let field_4266 = 0;
// 783 obf: bootstrap.ro.ai
let field_4267 = 0;

// 783 obf: bootstrap.ro.q
let field_4268 = 0;

// 783 obf: bootstrap.ro.H
let field_4269: {
    // 783 obf: bootstrap.textContent
    textContent: number;
};
let field_4270: {
    // 783 obf: bootstrap.textContent
    textContent: number;
};
let field_4271: {
    // 783 obf: bootstrap.textContent
    textContent: string;
};
// 783 obf: bootstrap.ro.z
let field_4272: unknown;
// 783 obf: bootstrap.ro.K
const field_4273 = 1e3;
// 783 obf: bootstrap.ro.c
let field_4274: unknown;
// 783 obf: bootstrap.ro.E
let field_4275: unknown = null;

// 783 obf: bootstrap.ro.ab
const field_4276 = new class_26();

// 783 obf: bootstrap.ro.M
method_3960 = (): void => {
    const var1 = Date.now();
    field_4248 = var1;
    field_4250 = var1;
    field_4251 = var1;
    field_4252 = var1 - 1e3;
    field_4272 = setInterval(method_3975, field_4273);
    field_4274 = method_3971.call(window, method_3976);
};

// 783 obf: bootstrap.ro.U
const method_3975 = (): void => {
    method_3961(true);
};

// 783 obf: bootstrap.ro.ad
const method_3976 = (): void => {
    method_3961(false);
};

// 783 obf: bootstrap.ro.ah
const method_3977 = (arg0: number): void => {
    const var1 = arg0 - field_4251;
    if (var1 > 0) {
        method_3959();
        field_4256 = (field_4257 / var1) * 1e3;
        if (field_4257 > 0) {
            field_4265 = Math.floor(field_4266 / field_4257);
        } else {
            field_4265 = 99999;
        }
        field_4257 = 0;
        field_4266 = 0;
        field_4251 = arg0;
    }
};

// 783 obf: bootstrap.ro._gsr
const field_541 = 20;

// 783 obf: bootstrap.ro.V
// 783 obf: bootstrap.ro
export class GameShell {
    private constructor() {}

    // 783 obf: bootstrap.ro._ciw
    static method_365(): number {
        return field_4240;
    }

    // 783 obf: bootstrap.ro._cix
    static method_366(): number {
        return field_4241;
    }

    // 783 obf: bootstrap.ro._gsm
    static method_367(): void {
        field_4243 = false;
    }

    // 783 obf: bootstrap.ro._gsn
    static method_368(): boolean {
        return !field_4242;
    }

    // 783 obf: bootstrap.ro._gsp
    static method_369(): string {
        return field_4244;
    }

    // 783 obf: bootstrap.ro._gsr
    static readonly field_541: number = field_541;

    // 783 obf: bootstrap.ro._gst
    static readonly field_542: number = 1e3 / field_541;

    // 783 obf: bootstrap.ro._gsu
    static method_370(): number {
        return field_4254;
    }

    // 783 obf: bootstrap.ro._gsw
    static method_371(): number {
        return field_4256;
    }

    // 783 obf: bootstrap.ro._gsy
    static method_372(): void {
        field_4258 = !field_4258;
    }

    // 783 obf: bootstrap.ro._gta
    static method_373(): boolean {
        return field_4258;
    }

    // 783 obf: bootstrap.ro._gtc
    static method_374(): number {
        return field_4262;
    }

    // 783 obf: bootstrap.ro._gtd
    static method_375(arg0: boolean): undefined {
        if (!field_4258) {
            return;
        }
        field_4264 = false;
        if (arg0) {
            field_4262 = 0;
        }
        method_3959();
    }

    // 783 obf: bootstrap.ro._gtf
    static method_376(): number | undefined {
        if (field_4238 === undefined) {
            method_3973();
        }
        return field_4238;
    }

    // 783 obf: bootstrap.ro._gth
    static method_377(): number | undefined {
        if (field_4239 === undefined) {
            method_3973();
        }
        return field_4239;
    }

    // 783 obf: bootstrap.ro._gtj
    static method_378(): number | undefined {
        if (field_4263 === undefined) {
            method_3973();
        }
        return field_4263;
    }

    // 783 obf: bootstrap.ro._gtl
    static method_379(): number {
        return field_4267;
    }

    // 783 obf: bootstrap.ro._gtn
    static method_380(): number {
        return field_4268;
    }

    // 783 obf: bootstrap.ro._gto
    static method_381(): unknown {
        return field_4275;
    }

    // 783 obf: bootstrap.ro._gtq
    static method_382(): {
        method_346: () => number;
        method_348: () => string;
        method_350: () => unknown;
        method_354: () => unknown;
        method_358: () => unknown;
    } {
        return field_4276;
    }

    // 783 obf: bootstrap.ro._bg
    // 783 obf: bootstrap.ro.af
    static method_1(
        arg0: number,
        arg1: number,
        arg2: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown,
        arg3: () => unknown,
        arg4: () => unknown,
        arg5: () => unknown,
        arg6: unknown,
        arg7: string,
        arg8: string,
        arg9: boolean,
        arg10: unknown
    ): void {
        field_4240 = arg0;
        field_4241 = arg1;
        method_3965 = arg2;
        method_3966 = arg3;
        method_3967 = arg4;
        method_3968 = arg5;
        method_3969 = arg6 as (arg0: {
            // 783 obf: bootstrap.stack
            stack: unknown;
        }) => unknown;
        method_3970 = arg10 as (arg0: {
            method_346: () => unknown;
            method_348: () => unknown;
            method_350: () => unknown;
            method_354: () => unknown;
            method_358: () => unknown;
        }) => unknown;
        field_4244 = arg7;
        field_4245 = arg8;
        window.focus();
        window.onunload = method_3964;
        {
            (
                DebugMonitor.method_345 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_345
            )((arg0): void => {
                field_4269 = arg0.getElementById('gamelps') as {
                    // 783 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4270 = arg0.getElementById('gamefps') as {
                    // 783 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4271 = arg0.getElementById('gameft') as {
                    // 783 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_3970 !== undefined) {
                method_3970(field_4276);
            }
            const var1 = {
                fileSystemQuota: field_4276.method_346(),
                webSocketsOnWebWorkers: field_4276.method_348()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (
                        arg0: { fileSystemQuota: number; webSocketsOnWebWorkers: string },
                        arg1: (arg0: unknown) => void
                    ) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4275 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4276.method_350() !== undefined) {
                    const var2 = GameShell.method_381();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4276.method_350() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('1112 ');
                }
                (
                    LocalStoragePath.method_1 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1)
                )(field_4276.method_354(), field_4276.method_358());
                class_133.method_1();
                Keyboard.method_1(undefined, true, arg9);
                Mouse.method_1(field_4244);
                try {
                    const var4 = method_3965(field_4240, field_4241, field_4244, field_4245);
                    if (!var4) {
                        field_4243 = false;
                    }
                } catch ($ex) {
                    method_3962(
                        $ex as {
                            // 783 obf: bootstrap.stack
                            stack: unknown;
                        }
                    );
                }
                if (!field_4243) {
                    if (var1 === undefined) {
                        method_3964();
                    } else {
                        var1(method_3964);
                    }
                } else {
                    method_3960();
                }
            });
        } catch ($ex) {
            method_3962(
                $ex as {
                    // 783 obf: bootstrap.stack
                    stack: unknown;
                }
            );
        }
    }

    // 783 obf: bootstrap.ro._gtw
    static readonly method_383: (arg0: number) => void = method_3977;
}

// 783 obf: bootstrap.ro.aa
method_3961 = (arg0: boolean): void => {
    clearInterval(field_4272 as number | undefined);
    method_3972.call(window, field_4274 as number);
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4253 || arg0) {
        field_4252 = var1;
        field_4257 = 0;
        field_4266 = 0;
    }
    field_4253 = arg0;
    if (field_4250 < var2) {
        field_4254 = field_4255;
        field_4255 = 0;
        field_4250 = var1;
        {
            if (field_4269 !== null) {
                field_4269.textContent = field_4254;
            }
        }
    }
    if (field_4251 < var2 && field_4252 < var2) {
        method_3977(var1);
        if (field_4264) {
            field_4260[field_4261++] = field_4256;
            if (field_4261 === field_4259) {
                field_4261 = 0;
            }
            if (field_4262 < field_4259) {
                field_4262++;
            }
        } else {
            field_4264 = true;
        }
        {
            if (field_4270 !== null) {
                field_4270.textContent = field_4256;
            }
            if (field_4271 !== null) {
                field_4271.textContent = field_4265 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4248) / GameShell.field_541) - field_4249;
    if (var3 > 100) {
        field_4249 = Math.floor((var1 - field_4248) / GameShell.field_541) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            class_133.method_46();
            method_3966();
            field_4255++;
            field_4249++;
        }
    } catch ($ex) {
        method_3962(
            $ex as {
                // 783 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    try {
        method_3967();
    } catch ($ex_2) {
        method_3962(
            $ex_2 as {
                // 783 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    field_4257++;
    field_4268++;
    const var4 = Date.now() - var1;
    field_4266 += var4;
    field_4267 += var4;
    if (!field_4243) {
        method_3964();
    } else {
        field_4272 = setInterval(method_3975, field_4273);
        field_4274 = method_3971.call(window, method_3976);
    }
};

// 783 obf: bootstrap.ro.ae
method_3962 = (arg0): void => {
    method_3963(arg0);
    field_4243 = false;
    if (method_3969 !== undefined) {
        method_3969(arg0);
    }
};

// 783 obf: bootstrap.ro.T
method_3963 = (arg0): void => {
    const var1 = document.getElementById(field_4244);
    const var2 = document.getElementById(field_4245);
    if (var2 !== null) {
        var1!.removeChild(var2);
    }
    field_4242 = true;
    var1!.style.color = 'white';
    var1!.style.fontSize = '16px';
    var1!.innerHTML = "<div style='padding:20px;'>";
    var1!.innerHTML += "<div style='margin:20px;font-size:200%;font-weight:bold;'>Wowsers, something didn't quite go to plan, sorry.</div>";
    var1!.innerHTML +=
        "<div style='margin:20px;'>If this is the first time you've seen this page, please refresh the page and try again.</div>";
    var1!.innerHTML +=
        "<div style='margin:20px;'>If this happens repeatedly, please submit a bug report with the information below and what you were doing at the time the crash occured.</div>";
    var1!.innerHTML += "<div style='border:1px solid white;margin:20px;'>" + arg0.stack + '</div>';
    var1!.innerHTML += '</div>';
};

// 783 obf: bootstrap.ro.P
method_3964 = (): void => {
    Mouse.method_329();
    window.onunload = null;
    if (method_3968 !== undefined) {
        method_3968();
    }
};
