import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_90 } from '../../unidentified/class_90';

// 855 obf: bootstrap.bjj.c
let method_4118: () => void;
// 855 obf: bootstrap.bjj.y
let field_4461: number | undefined;
// 855 obf: bootstrap.bjj.m
let field_4462: number | undefined;
// 855 obf: bootstrap.bjj.M
let method_4119: () => void;
// 855 obf: bootstrap.bjj.T
let method_4120: () => void;
// 855 obf: bootstrap.bjj.ab
let method_4121: (arg0: boolean) => void;
// 855 obf: bootstrap.bjj.ag
let method_4122: (arg0: {
    // 855 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 855 obf: bootstrap._bwk
    field_581: unknown;
}) => void;
// 855 obf: bootstrap.bjj.s
let method_4123: () => void;

// 855 obf: bootstrap.bjj.h
let field_4463: number;

// 855 obf: bootstrap.bjj.U
let field_4464: number;

// 855 obf: bootstrap.bjj.ae
let field_4465 = false;
// 855 obf: bootstrap.bjj.t
let field_4466 = true;

// 855 obf: bootstrap.bjj.L
let method_4124: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 855 obf: bootstrap.bjj.i
let method_4125: () => unknown;
// 855 obf: bootstrap.bjj.H
let method_4126: () => unknown;
// 855 obf: bootstrap.bjj.k
let method_4127: () => unknown;
// 855 obf: bootstrap.bjj.ad
let method_4128: (arg0: {
    // 855 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 855 obf: bootstrap._bwk
    field_581: unknown;
}) => unknown;
// 855 obf: bootstrap.bjj.W
let method_4129: (arg0: class_90) => unknown;
// 855 obf: bootstrap.bjj.Y
let field_4467: string;

// 855 obf: bootstrap.bjj.A
let field_4468: string;
// 855 obf: bootstrap.bjj.x
const method_4130 = BrowserRuntime.method_17(window, 'requestAnimationFrame');
// 855 obf: bootstrap.bjj.I
const method_4131 = BrowserRuntime.method_17(window, 'cancelAnimationFrame');

// 855 obf: bootstrap.bjj.v
let field_4470: unknown;
// 855 obf: bootstrap.bjj.C
let field_4471: number;
// 855 obf: bootstrap.bjj.aa
let field_4472 = 0;
// 855 obf: bootstrap.bjj.O
let field_4473: number;
// 855 obf: bootstrap.bjj.Q
let field_4474: number;
// 855 obf: bootstrap.bjj.a
let field_4475: number;
// 855 obf: bootstrap.bjj.X
let field_4476: boolean;
// 855 obf: bootstrap.bjj.F
let field_4477 = 0;
let field_4478 = 0;

// 855 obf: bootstrap.bjj.K
let field_4479 = 0;
let field_4480 = 0;

// 855 obf: bootstrap.bjj.Z
let field_4481 = true;

// 855 obf: bootstrap.bjj.R
const field_4482 = 30;
// 855 obf: bootstrap.bjj.n
const field_4483 = new Array<number>(field_4482);
// 855 obf: bootstrap.bjj.b
let field_4484 = 0;
// 855 obf: bootstrap.bjj.P
let field_4485 = 0;

// 855 obf: bootstrap.bjj.j
let field_4486: number | undefined;
// 855 obf: bootstrap.bjj.g
let field_4487 = true;

// 855 obf: bootstrap.bjj.c
method_4118 = (): void => {
    field_4486 = undefined;
    field_4461 = undefined;
    field_4462 = undefined;
};

// 855 obf: bootstrap.bjj.u
const method_4132 = () => {
    if (field_4485 === 0) {
        field_4486 = 0;
        field_4462 = 0;
        field_4461 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4484 - 1;
    let var3 = 0;
    field_4461 = Number.MAX_VALUE;
    field_4462 = 0;
    while (var1 < field_4485) {
        if (var2 < 0) {
            var2 = field_4482 - 1;
        }
        const var4 = field_4483[var2--];
        var3 += var4;
        if (var4 < field_4461) {
            field_4461 = var4;
        }
        if (var4 > field_4462) {
            field_4462 = var4;
        }
        var1++;
    }
    field_4486 = Math.floor(var3 / field_4485);
    return field_4486;
};

// 855 obf: bootstrap.bjj.E
let field_4488 = 0;
let field_4489 = 0;
// 855 obf: bootstrap.bjj.ak
let field_4490 = 0;

// 855 obf: bootstrap.bjj.o
let field_4491 = 0;

// 855 obf: bootstrap.bjj.G
let field_4492: {
    // 855 obf: bootstrap.textContent
    textContent: number;
};
let field_4493: {
    // 855 obf: bootstrap.textContent
    textContent: number;
};
let field_4494: {
    // 855 obf: bootstrap.textContent
    textContent: string;
};
// 855 obf: bootstrap.bjj.z
let field_4495: number;
// 855 obf: bootstrap.bjj.J
const field_4496 = 1e3;
// 855 obf: bootstrap.bjj.D
let field_4497: number;
// 855 obf: bootstrap.bjj.ai
let field_4498: unknown;
// 855 obf: bootstrap.bjj.B
let field_4499: unknown = null;

// 855 obf: bootstrap.bjj.ac
const field_4500 = new class_90();

// 855 obf: bootstrap.bjj.M
method_4119 = (): void => {
    const var1 = Date.now();
    field_4471 = var1;
    field_4473 = var1;
    field_4474 = var1;
    field_4475 = var1 - 1e3;
    {
        field_4495 = setInterval(method_4120, field_4496);
        field_4497 = method_4130.call(window, method_4134);
    }
};

// 855 obf: bootstrap.bjj.T
method_4120 = (): void => {
    method_4121(true);
};

// 855 obf: bootstrap.bjj.af
const method_4134 = (): void => {
    method_4121(false);
};

// 855 obf: bootstrap.bjj.d
const method_4135 = (arg0: number): void => {
    const var1 = arg0 - field_4474;
    if (var1 > 0) {
        method_4118();
        field_4479 = (field_4480 / var1) * 1e3;
        if (field_4480 > 0) {
            field_4488 = Math.floor(field_4489 / field_4480);
        } else {
            field_4488 = 99999;
        }
        field_4480 = 0;
        field_4489 = 0;
        field_4474 = arg0;
    }
};

// 855 obf: bootstrap.bjj._gzw
const field_582 = 20;

// 855 obf: bootstrap.bjj.V
// 855 obf: bootstrap.bjj
export class GameShell {
    private constructor() {}

    // 855 obf: bootstrap.bjj._cjo
    static method_290(): number {
        return field_4463;
    }

    // 855 obf: bootstrap.bjj._cjp
    static method_291(): number {
        return field_4464;
    }

    // 855 obf: bootstrap.bjj._gzr
    static method_292(): void {
        field_4466 = false;
    }

    // 855 obf: bootstrap.bjj._gzt
    static method_293(): boolean {
        return !field_4465;
    }

    // 855 obf: bootstrap.bjj._gzv
    static method_294(): string {
        return field_4467;
    }

    // 855 obf: bootstrap.bjj._gzw
    static readonly field_582: number = field_582;

    // 855 obf: bootstrap.bjj._gzy
    static readonly field_583: number = 1e3 / field_582;

    // 855 obf: bootstrap.bjj._haa
    static method_295(): number {
        return field_4477;
    }

    // 855 obf: bootstrap.bjj._hab
    static method_296(): number {
        return field_4479;
    }

    // 855 obf: bootstrap.bjj._hac
    static method_297(): void {
        field_4481 = !field_4481;
    }

    // 855 obf: bootstrap.bjj._had
    static method_298(): boolean {
        return field_4481;
    }

    // 855 obf: bootstrap.bjj._haf
    static method_299(): number {
        return field_4485;
    }

    // 855 obf: bootstrap.bjj._hag
    static method_300(arg0: boolean): undefined {
        if (!field_4481) {
            return;
        }
        field_4487 = false;
        if (arg0) {
            field_4485 = 0;
        }
        method_4118();
    }

    // 855 obf: bootstrap.bjj._hai
    static method_301(): number | undefined {
        if (field_4461 === undefined) {
            method_4132();
        }
        return field_4461;
    }

    // 855 obf: bootstrap.bjj._haj
    static method_302(): number | undefined {
        if (field_4462 === undefined) {
            method_4132();
        }
        return field_4462;
    }

    // 855 obf: bootstrap.bjj._hal
    static method_303(): number | undefined {
        if (field_4486 === undefined) {
            method_4132();
        }
        return field_4486;
    }

    // 855 obf: bootstrap.bjj._han
    static method_304(): number {
        return field_4490;
    }

    // 855 obf: bootstrap.bjj._hao
    static method_305(): number {
        return field_4491;
    }

    // 855 obf: bootstrap.bjj._haq
    static method_306(): unknown {
        return field_4499;
    }

    // 855 obf: bootstrap.bjj._har
    static method_307(): {
        method_256: () => number;
        method_258: () => string;
        method_260: () => unknown;
        method_264: () => unknown;
        method_268: () => unknown;
        method_272: () => boolean;
    } {
        return field_4500;
    }

    // 855 obf: bootstrap.bjj._bg
    // 855 obf: bootstrap.bjj.ah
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
        field_4463 = arg0;
        field_4464 = arg1;
        method_4124 = arg2;
        method_4125 = arg3;
        method_4126 = arg4;
        method_4127 = arg5;
        method_4128 = arg6 as (arg0: {
            // 855 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
            // 855 obf: bootstrap._bwk
            field_581: unknown;
        }) => unknown;
        method_4129 = arg10 as (arg0: {
            method_256: () => unknown;
            method_258: () => unknown;
            method_260: () => unknown;
            method_264: () => unknown;
            method_268: () => unknown;
            method_272: () => unknown;
        }) => unknown;
        field_4467 = arg7;
        field_4468 = arg8;
        window.focus();
        window.onunload = method_4123;
        {
            (
                DebugMonitor.method_255 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_255
            )((arg0): void => {
                field_4492 = arg0.getElementById('gamelps') as {
                    // 855 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4493 = arg0.getElementById('gamefps') as {
                    // 855 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4494 = arg0.getElementById('gameft') as {
                    // 855 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4129 !== undefined) {
                method_4129(field_4500);
            }
            const var1 = {
                fileSystem: field_4500.method_256(),
                webSocketsOnWebWorkers: field_4500.method_258()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (arg0: { fileSystem: number; webSocketsOnWebWorkers: string }, arg1: (arg0: unknown) => void) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4499 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4500.method_260() !== undefined) {
                    const var2 = GameShell.method_306();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4500.method_260() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('1012 ');
                }
                (
                    LocalStoragePath.method_1 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1)
                )(field_4500.method_264(), field_4500.method_268());
                {
                    if (field_4500.method_272()) {
                        GamepadInput.method_1();
                        Keyboard.method_1(undefined, true, arg9);
                        Mouse.method_1(field_4467);
                    }
                }
                try {
                    const var4 = method_4124(field_4463, field_4464, field_4467, field_4468);
                    if (!var4) {
                        field_4466 = false;
                    }
                } catch ($ex) {
                    method_4122(
                        $ex as {
                            // 855 obf: bootstrap.stack
                            stack: { indexOf: (arg0: unknown) => number };
                            // 855 obf: bootstrap._bwk
                            field_581: unknown;
                        }
                    );
                }
                if (!field_4466) {
                    if (var1 === undefined) {
                        method_4123();
                    } else {
                        var1(method_4123);
                    }
                } else {
                    method_4119();
                }
            });
        } catch ($ex) {
            method_4122(
                $ex as {
                    // 855 obf: bootstrap.stack
                    stack: { indexOf: (arg0: unknown) => number };
                    // 855 obf: bootstrap._bwk
                    field_581: unknown;
                }
            );
        }
    }

    // 855 obf: bootstrap.bjj._hau
    static readonly method_308: (arg0: number) => void = method_4135;
}

// 855 obf: bootstrap.bjj.ab
method_4121 = (arg0: boolean): void => {
    {
        clearInterval(field_4495);
        method_4131.call(window, field_4497);
    }
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4476 || arg0) {
        field_4475 = var1;
        field_4480 = 0;
        field_4489 = 0;
    }
    field_4476 = arg0;
    if (field_4473 < var2) {
        field_4477 = field_4478;
        field_4478 = 0;
        field_4473 = var1;
        {
            if (field_4492 !== null) {
                field_4492.textContent = field_4477;
            }
        }
    }
    if (field_4474 < var2 && field_4475 < var2) {
        method_4135(var1);
        if (field_4487) {
            field_4483[field_4484++] = field_4479;
            if (field_4484 === field_4482) {
                field_4484 = 0;
            }
            if (field_4485 < field_4482) {
                field_4485++;
            }
        } else {
            field_4487 = true;
        }
        {
            if (field_4493 !== null) {
                field_4493.textContent = field_4479;
            }
            if (field_4494 !== null) {
                field_4494.textContent = field_4488 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4471) / GameShell.field_582) - field_4472;
    if (var3 > 100) {
        field_4472 = Math.floor((var1 - field_4471) / GameShell.field_582) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            {
                GamepadInput.service();
            }
            method_4125();
            field_4478++;
            field_4472++;
        }
    } catch ($ex) {
        method_4122(
            $ex as {
                // 855 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 855 obf: bootstrap._bwk
                field_581: unknown;
            }
        );
    }
    try {
        method_4126();
    } catch ($ex_2) {
        method_4122(
            $ex_2 as {
                // 855 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 855 obf: bootstrap._bwk
                field_581: unknown;
            }
        );
    }
    field_4480++;
    field_4491++;
    const var4 = Date.now() - var1;
    field_4489 += var4;
    field_4490 += var4;
    if (!field_4466) {
        method_4123();
    } else {
        {
            field_4495 = setInterval(method_4120, field_4496);
            field_4497 = method_4130.call(window, method_4134);
        }
    }
};

// 855 obf: bootstrap.bjj.ag
method_4122 = (arg0): void => {
    method_4136(arg0);
    field_4466 = false;
    if (
        !(
            globalThis as typeof globalThis & {
                // 855 obf: bootstrap._kla
                field_38: boolean;

                // 855 obf: bootstrap._klg
                method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
            }
        ).field_38
    ) {
        clearInterval(field_4498 as number | undefined);
    }
    if (method_4128 !== undefined) {
        method_4128(arg0);
    }
};

// 855 obf: bootstrap.bjj.S
const method_4136 = (arg0: {
    // 855 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 855 obf: bootstrap._bwk
    field_581: unknown;
}): void => {
    field_4465 = true;
    const var1 = document.getElementById(field_4467);
    if (var1 !== null) {
        const var2 = document.getElementById(field_4468);
        if (var2 !== null) {
            var1.removeChild(var2);
        }
        var1.style.color = 'white';
        var1.style.fontSize = '16px';
        var1.innerHTML = "<div style='padding:20px;'>";
        var1.innerHTML +=
            "<div style='margin:20px;font-size:200%;font-weight:bold;'>Wowsers, something didn't quite go to plan, sorry.</div>";
        var1.innerHTML +=
            "<div style='margin:20px;'>If this is the first time you've seen this page, please refresh the page and try again.</div>";
        var1.innerHTML +=
            "<div style='margin:20px;'>If this happens repeatedly, please submit a bug report with the information below and what you were doing at the time the crash occured.</div>";
        var1.innerHTML += "<div style='border:1px solid white;margin:20px;'>" + arg0.stack + '</div>';
        var1.innerHTML += '</div>';
    } else {
        let var3 = '';
        if (arg0.field_581 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_581) === -1)) {
            var3 += arg0.field_581 + '\n';
        }
        if (arg0.stack !== undefined) {
            var3 += arg0.stack;
        }
        const var4 = document.getElementsByTagName('body')[0];
        var4.innerHTML =
            '<h3 style="margin: 10px;">Oops, looks like we made a mistake</h3><p style="margin: 10px; font-weight: bold;">If this is the first time you\'ve seen this error, please reload the page or close the app and try again.</p><p style="margin: 10px;">If it persists, please submit a bug report with the information below, and what you were doing at the time:</p><p style="margin: 10px;">' +
            var3 +
            '</p><p style="margin: 10px;"><button onclick="window.location.reload(false);">Reload</button>';
        var4.setAttribute('class', '');
        var4.setAttribute('style', 'color:white;');
    }
};

// 855 obf: bootstrap.bjj.s
method_4123 = (): void => {
    {
        if (field_4500.method_272()) {
            Mouse.resetPool();
        }
    }
    window.onunload = null;
    if (method_4127 !== undefined) {
        method_4127();
    }
};
