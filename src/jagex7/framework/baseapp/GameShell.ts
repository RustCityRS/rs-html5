import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_115 } from '../../unidentified/class_115';

// 831 obf: bootstrap.bce.c
let method_4115: () => void;
// 831 obf: bootstrap.bce.y
let field_4479: number | undefined;
// 831 obf: bootstrap.bce.m
let field_4480: number | undefined;
// 831 obf: bootstrap.bce.N
let method_4116: () => void;
// 831 obf: bootstrap.bce.aa
let method_4117: (arg0: boolean) => void;
// 831 obf: bootstrap.bce.af
let method_4118: (arg0: {
    // 831 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 831 obf: bootstrap._bxl
    field_387: unknown;
}) => void;
// 831 obf: bootstrap.bce.T
let method_4119: (arg0: {
    // 831 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 831 obf: bootstrap._bxl
    field_387: unknown;
}) => void;
// 831 obf: bootstrap.bce.aj
let method_4120: () => void;

// 831 obf: bootstrap.bce.g
let field_4481: number;

// 831 obf: bootstrap.bce.D
let field_4482: number;

// 831 obf: bootstrap.bce.ad
let field_4483 = false;
// 831 obf: bootstrap.bce.t
let field_4484 = true;

// 831 obf: bootstrap.bce.M
let method_4121: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 831 obf: bootstrap.bce.h
let method_4122: () => unknown;
// 831 obf: bootstrap.bce.I
let method_4123: () => unknown;
// 831 obf: bootstrap.bce.k
let method_4124: () => unknown;
// 831 obf: bootstrap.bce.J
let method_4125: (arg0: {
    // 831 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 831 obf: bootstrap._bxl
    field_387: unknown;
}) => unknown;
// 831 obf: bootstrap.bce.E
let method_4126: (arg0: class_115) => unknown;
// 831 obf: bootstrap.bce.X
let field_4485: string;

// 831 obf: bootstrap.bce.A
let field_4486: string;
// 831 obf: bootstrap.bce.x
const method_4127 = BrowserRuntime.method_37(window, 'requestAnimationFrame');
// 831 obf: bootstrap.bce.K
const method_4128 = BrowserRuntime.method_37(window, 'cancelAnimationFrame');

// 831 obf: bootstrap.bce.v
let field_4488: unknown;
// 831 obf: bootstrap.bce.C
let field_4489: number;
// 831 obf: bootstrap.bce.Z
let field_4490 = 0;
// 831 obf: bootstrap.bce.P
let field_4491: number;
// 831 obf: bootstrap.bce.R
let field_4492: number;
// 831 obf: bootstrap.bce.a
let field_4493: number;
// 831 obf: bootstrap.bce.W
let field_4494: boolean;
// 831 obf: bootstrap.bce.o
let field_4495 = 0;
let field_4496 = 0;

// 831 obf: bootstrap.bce.ac
let field_4497 = 0;
let field_4498 = 0;

// 831 obf: bootstrap.bce.Y
let field_4499 = true;

// 831 obf: bootstrap.bce.S
const field_4500 = 30;
// 831 obf: bootstrap.bce.n
const field_4501 = new Array<number>(field_4500);
// 831 obf: bootstrap.bce.b
let field_4502 = 0;
// 831 obf: bootstrap.bce.Q
let field_4503 = 0;

// 831 obf: bootstrap.bce.i
let field_4504: number | undefined;
// 831 obf: bootstrap.bce.e
let field_4505 = true;

// 831 obf: bootstrap.bce.c
method_4115 = (): void => {
    field_4504 = undefined;
    field_4479 = undefined;
    field_4480 = undefined;
};

// 831 obf: bootstrap.bce.u
const method_4129 = () => {
    if (field_4503 === 0) {
        field_4504 = 0;
        field_4480 = 0;
        field_4479 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4502 - 1;
    let var3 = 0;
    field_4479 = Number.MAX_VALUE;
    field_4480 = 0;
    while (var1 < field_4503) {
        if (var2 < 0) {
            var2 = field_4500 - 1;
        }
        const var4 = field_4501[var2--];
        var3 += var4;
        if (var4 < field_4479) {
            field_4479 = var4;
        }
        if (var4 > field_4480) {
            field_4480 = var4;
        }
        var1++;
    }
    field_4504 = Math.floor(var3 / field_4503);
    return field_4504;
};

// 831 obf: bootstrap.bce.F
let field_4506 = 0;
let field_4507 = 0;
// 831 obf: bootstrap.bce.ak
let field_4508 = 0;

// 831 obf: bootstrap.bce.q
let field_4509 = 0;

// 831 obf: bootstrap.bce.H
let field_4510: {
    // 831 obf: bootstrap.textContent
    textContent: number;
};
let field_4511: {
    // 831 obf: bootstrap.textContent
    textContent: number;
};
let field_4512: {
    // 831 obf: bootstrap.textContent
    textContent: string;
};
// 831 obf: bootstrap.bce.z
let field_4513: number;
// 831 obf: bootstrap.bce.L
const field_4514 = 1e3;
// 831 obf: bootstrap.bce.j
let field_4515: number;
// 831 obf: bootstrap.bce.ah
let field_4516: unknown;
// 831 obf: bootstrap.bce.B
let field_4517: unknown = null;

// 831 obf: bootstrap.bce.ab
const field_4518 = new class_115();

// 831 obf: bootstrap.bce.N
method_4116 = (): void => {
    const var1 = Date.now();
    field_4489 = var1;
    field_4491 = var1;
    field_4492 = var1;
    field_4493 = var1 - 1e3;
    {
        field_4513 = setInterval(method_4131, field_4514);
        field_4515 = method_4127.call(window, method_4132);
    }
};

// 831 obf: bootstrap.bce.U
const method_4131 = (): void => {
    method_4117(true);
};

// 831 obf: bootstrap.bce.ae
const method_4132 = (): void => {
    method_4117(false);
};

// 831 obf: bootstrap.bce.G
const method_4133 = (arg0: number): void => {
    const var1 = arg0 - field_4492;
    if (var1 > 0) {
        method_4115();
        field_4497 = (field_4498 / var1) * 1e3;
        if (field_4498 > 0) {
            field_4506 = Math.floor(field_4507 / field_4498);
        } else {
            field_4506 = 99999;
        }
        field_4498 = 0;
        field_4507 = 0;
        field_4492 = arg0;
    }
};

// 831 obf: bootstrap.bce._hbl
const field_552 = 20;

// 831 obf: bootstrap.bce.V
// 831 obf: bootstrap.bce
export class GameShell {
    private constructor() {}

    // 831 obf: bootstrap.bce._ckr
    static method_121(): number {
        return field_4481;
    }

    // 831 obf: bootstrap.bce._cks
    static method_122(): number {
        return field_4482;
    }

    // 831 obf: bootstrap.bce._hbg
    static method_123(): void {
        field_4484 = false;
    }

    // 831 obf: bootstrap.bce._hbh
    static method_124(): boolean {
        return !field_4483;
    }

    // 831 obf: bootstrap.bce._hbj
    static method_125(): string {
        return field_4485;
    }

    // 831 obf: bootstrap.bce._hbl
    static readonly field_552: number = field_552;

    // 831 obf: bootstrap.bce._hbm
    static readonly field_553: number = 1e3 / field_552;

    // 831 obf: bootstrap.bce._hbo
    static method_126(): number {
        return field_4495;
    }

    // 831 obf: bootstrap.bce._hbp
    static method_127(): number {
        return field_4497;
    }

    // 831 obf: bootstrap.bce._hbr
    static method_128(): void {
        field_4499 = !field_4499;
    }

    // 831 obf: bootstrap.bce._hbt
    static method_129(): boolean {
        return field_4499;
    }

    // 831 obf: bootstrap.bce._hbv
    static method_130(): number {
        return field_4503;
    }

    // 831 obf: bootstrap.bce._hbx
    static method_131(arg0: boolean): undefined {
        if (!field_4499) {
            return;
        }
        field_4505 = false;
        if (arg0) {
            field_4503 = 0;
        }
        method_4115();
    }

    // 831 obf: bootstrap.bce._hby
    static method_132(): number | undefined {
        if (field_4479 === undefined) {
            method_4129();
        }
        return field_4479;
    }

    // 831 obf: bootstrap.bce._hbz
    static method_133(): number | undefined {
        if (field_4480 === undefined) {
            method_4129();
        }
        return field_4480;
    }

    // 831 obf: bootstrap.bce._hcb
    static method_134(): number | undefined {
        if (field_4504 === undefined) {
            method_4129();
        }
        return field_4504;
    }

    // 831 obf: bootstrap.bce._hcd
    static method_135(): number {
        return field_4508;
    }

    // 831 obf: bootstrap.bce._hcf
    static method_136(): number {
        return field_4509;
    }

    // 831 obf: bootstrap.bce._hcg
    static method_137(): unknown {
        return field_4517;
    }

    // 831 obf: bootstrap.bce._hci
    static method_138(): {
        method_70: () => number;
        method_72: () => string;
        method_74: () => unknown;
        method_78: () => unknown;
        method_82: () => unknown;
        method_86: () => boolean;
    } {
        return field_4518;
    }

    // 831 obf: bootstrap.bce._bg
    // 831 obf: bootstrap.bce.ag
    static method_21(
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
        field_4481 = arg0;
        field_4482 = arg1;
        method_4121 = arg2;
        method_4122 = arg3;
        method_4123 = arg4;
        method_4124 = arg5;
        method_4125 = arg6 as (arg0: {
            // 831 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
            // 831 obf: bootstrap._bxl
            field_387: unknown;
        }) => unknown;
        method_4126 = arg10 as (arg0: {
            method_70: () => unknown;
            method_72: () => unknown;
            method_74: () => unknown;
            method_78: () => unknown;
            method_82: () => unknown;
            method_86: () => unknown;
        }) => unknown;
        field_4485 = arg7;
        field_4486 = arg8;
        window.focus();
        window.onunload = method_4120;
        {
            (
                DebugMonitor.method_120 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_120
            )((arg0): void => {
                field_4510 = arg0.getElementById('gamelps') as {
                    // 831 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4511 = arg0.getElementById('gamefps') as {
                    // 831 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4512 = arg0.getElementById('gameft') as {
                    // 831 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4126 !== undefined) {
                method_4126(field_4518);
            }
            const var1 = {
                fileSystem: field_4518.method_70(),
                webSocketsOnWebWorkers: field_4518.method_72()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (arg0: { fileSystem: number; webSocketsOnWebWorkers: string }, arg1: (arg0: unknown) => void) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4517 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4518.method_74() !== undefined) {
                    const var2 = GameShell.method_137();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4518.method_74() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('221 ');
                }
                (
                    LocalStoragePath.method_21 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_21 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_21)
                )(field_4518.method_78(), field_4518.method_82());
                {
                    if (field_4518.method_86()) {
                        GamepadInput.method_21();
                        Keyboard.method_21(undefined, true, arg9);
                        Mouse.method_21(field_4485);
                    }
                }
                try {
                    const var4 = method_4121(field_4481, field_4482, field_4485, field_4486);
                    if (!var4) {
                        field_4484 = false;
                    }
                } catch ($ex) {
                    method_4118(
                        $ex as {
                            // 831 obf: bootstrap.stack
                            stack: { indexOf: (arg0: unknown) => number };
                            // 831 obf: bootstrap._bxl
                            field_387: unknown;
                        }
                    );
                }
                if (!field_4484) {
                    if (var1 === undefined) {
                        method_4120();
                    } else {
                        var1(method_4120);
                    }
                } else {
                    method_4116();
                }
            });
        } catch ($ex) {
            method_4118(
                $ex as {
                    // 831 obf: bootstrap.stack
                    stack: { indexOf: (arg0: unknown) => number };
                    // 831 obf: bootstrap._bxl
                    field_387: unknown;
                }
            );
        }
    }

    // 831 obf: bootstrap.bce._hcm
    static readonly method_139: (arg0: number) => void = method_4133;
}

// 831 obf: bootstrap.bce.aa
method_4117 = (arg0: boolean): void => {
    {
        clearInterval(field_4513);
        method_4128.call(window, field_4515);
    }
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4494 || arg0) {
        field_4493 = var1;
        field_4498 = 0;
        field_4507 = 0;
    }
    field_4494 = arg0;
    if (field_4491 < var2) {
        field_4495 = field_4496;
        field_4496 = 0;
        field_4491 = var1;
        {
            if (field_4510 !== null) {
                field_4510.textContent = field_4495;
            }
        }
    }
    if (field_4492 < var2 && field_4493 < var2) {
        method_4133(var1);
        if (field_4505) {
            field_4501[field_4502++] = field_4497;
            if (field_4502 === field_4500) {
                field_4502 = 0;
            }
            if (field_4503 < field_4500) {
                field_4503++;
            }
        } else {
            field_4505 = true;
        }
        {
            if (field_4511 !== null) {
                field_4511.textContent = field_4497;
            }
            if (field_4512 !== null) {
                field_4512.textContent = field_4506 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4489) / GameShell.field_552) - field_4490;
    if (var3 > 100) {
        field_4490 = Math.floor((var1 - field_4489) / GameShell.field_552) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            {
                GamepadInput.service();
            }
            method_4122();
            field_4496++;
            field_4490++;
        }
    } catch ($ex) {
        method_4118(
            $ex as {
                // 831 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 831 obf: bootstrap._bxl
                field_387: unknown;
            }
        );
    }
    try {
        method_4123();
    } catch ($ex_2) {
        method_4118(
            $ex_2 as {
                // 831 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 831 obf: bootstrap._bxl
                field_387: unknown;
            }
        );
    }
    field_4498++;
    field_4509++;
    const var4 = Date.now() - var1;
    field_4507 += var4;
    field_4508 += var4;
    if (!field_4484) {
        method_4120();
    } else {
        {
            field_4513 = setInterval(method_4131, field_4514);
            field_4515 = method_4127.call(window, method_4132);
        }
    }
};

// 831 obf: bootstrap.bce.af
method_4118 = (arg0): void => {
    method_4119(arg0);
    field_4484 = false;
    if (
        !(
            globalThis as typeof globalThis & {
                // 831 obf: bootstrap._kmx
                field_95: boolean;

                // 831 obf: bootstrap._knb
                method_37<T extends object, K extends keyof T>(target: T, key: K): T[K];
            }
        ).field_95
    ) {
        clearInterval(field_4516 as number | undefined);
    }
    if (method_4125 !== undefined) {
        method_4125(arg0);
    }
};

// 831 obf: bootstrap.bce.T
method_4119 = (arg0): void => {
    field_4483 = true;
    const var1 = document.getElementById(field_4485);
    if (var1 !== null) {
        const var2 = document.getElementById(field_4486);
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
        if (arg0.field_387 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_387) === -1)) {
            var3 += arg0.field_387 + '\n';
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

// 831 obf: bootstrap.bce.aj
method_4120 = (): void => {
    {
        if (field_4518.method_86()) {
            Mouse.resetPool();
        }
    }
    window.onunload = null;
    if (method_4124 !== undefined) {
        method_4124();
    }
};
