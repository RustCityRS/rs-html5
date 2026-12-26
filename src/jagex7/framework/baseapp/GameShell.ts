import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_1 } from '../../unidentified/class_1';

// 854 obf: bootstrap.ma.e
let method_4445: () => void;
// 854 obf: bootstrap.ma.A
let field_4995: number | undefined;
// 854 obf: bootstrap.ma.q
let field_4996: number | undefined;
// 854 obf: bootstrap.ma.O
let method_4446: () => void;
// 854 obf: bootstrap.ma.ac
let method_4447: (arg0: boolean) => void;
// 854 obf: bootstrap.ma.ag
let method_4448: (arg0: {
    // 854 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 854 obf: bootstrap._bws
    field_1098: unknown;
}) => void;
// 854 obf: bootstrap.ma.h
let method_4449: () => void;

// 854 obf: bootstrap.ma.j
let field_4997: number;

// 854 obf: bootstrap.ma.J
let field_4998: number;

// 854 obf: bootstrap.ma.ae
let field_4999 = false;
// 854 obf: bootstrap.ma.v
let field_5000 = true;

// 854 obf: bootstrap.ma.N
let method_4450: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 854 obf: bootstrap.ma.k
let method_4451: () => unknown;
// 854 obf: bootstrap.ma.H
let method_4452: () => unknown;
// 854 obf: bootstrap.ma.o
let method_4453: () => unknown;
// 854 obf: bootstrap.ma.R
let method_4454: (arg0: {
    // 854 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 854 obf: bootstrap._bws
    field_1098: unknown;
}) => unknown;
// 854 obf: bootstrap.ma.L
let method_4455: (arg0: class_1) => unknown;
// 854 obf: bootstrap.ma.Z
let field_5001: string;

// 854 obf: bootstrap.ma.C
let field_5002: string;
// 854 obf: bootstrap.ma.z
const method_4456 = BrowserRuntime.method_17(window, 'requestAnimationFrame');
// 854 obf: bootstrap.ma.I
const method_4457 = BrowserRuntime.method_17(window, 'cancelAnimationFrame');

// 854 obf: bootstrap.ma.y
let field_5004: unknown;
// 854 obf: bootstrap.ma.E
let field_5005: number;
// 854 obf: bootstrap.ma.ab
let field_5006 = 0;
// 854 obf: bootstrap.ma.Q
let field_5007: number;
// 854 obf: bootstrap.ma.T
let field_5008: number;
// 854 obf: bootstrap.ma.a
let field_5009: number;
// 854 obf: bootstrap.ma.Y
let field_5010: boolean;
// 854 obf: bootstrap.ma.d
let field_5011 = 0;
let field_5012 = 0;

// 854 obf: bootstrap.ma.M
let field_5013 = 0;
let field_5014 = 0;

// 854 obf: bootstrap.ma.aa
let field_5015 = true;

// 854 obf: bootstrap.ma.U
const field_5016 = 30;
// 854 obf: bootstrap.ma.r
const field_5017 = new Array<number>(field_5016);
// 854 obf: bootstrap.ma.c
let field_5018 = 0;
// 854 obf: bootstrap.ma.S
let field_5019 = 0;

// 854 obf: bootstrap.ma.m
let field_5020: number | undefined;
// 854 obf: bootstrap.ma.i
let field_5021 = true;

// 854 obf: bootstrap.ma.e
method_4445 = (): void => {
    field_5020 = undefined;
    field_4995 = undefined;
    field_4996 = undefined;
};

// 854 obf: bootstrap.ma.x
const method_4458 = () => {
    if (field_5019 === 0) {
        field_5020 = 0;
        field_4996 = 0;
        field_4995 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_5018 - 1;
    let var3 = 0;
    field_4995 = Number.MAX_VALUE;
    field_4996 = 0;
    while (var1 < field_5019) {
        if (var2 < 0) {
            var2 = field_5016 - 1;
        }
        const var4 = field_5017[var2--];
        var3 += var4;
        if (var4 < field_4995) {
            field_4995 = var4;
        }
        if (var4 > field_4996) {
            field_4996 = var4;
        }
        var1++;
    }
    field_5020 = Math.floor(var3 / field_5019);
    return field_5020;
};

// 854 obf: bootstrap.ma.F
let field_5022 = 0;
let field_5023 = 0;
// 854 obf: bootstrap.ma.ak
let field_5024 = 0;

// 854 obf: bootstrap.ma.s
let field_5025 = 0;

// 854 obf: bootstrap.ma.G
let field_5026: {
    // 854 obf: bootstrap.textContent
    textContent: number;
};
let field_5027: {
    // 854 obf: bootstrap.textContent
    textContent: number;
};
let field_5028: {
    // 854 obf: bootstrap.textContent
    textContent: string;
};
// 854 obf: bootstrap.ma.B
let field_5029: number;
// 854 obf: bootstrap.ma.K
const field_5030 = 1e3;
// 854 obf: bootstrap.ma.b
let field_5031: number;
// 854 obf: bootstrap.ma.ai
let field_5032: unknown;
// 854 obf: bootstrap.ma.D
let field_5033: unknown = null;

// 854 obf: bootstrap.ma.ad
const field_5034 = new class_1();

// 854 obf: bootstrap.ma.O
method_4446 = (): void => {
    const var1 = Date.now();
    field_5005 = var1;
    field_5007 = var1;
    field_5008 = var1;
    field_5009 = var1 - 1e3;
    {
        field_5029 = setInterval(method_4460, field_5030);
        field_5031 = method_4456.call(window, method_4461);
    }
};

// 854 obf: bootstrap.ma.W
const method_4460 = (): void => {
    method_4447(true);
};

// 854 obf: bootstrap.ma.af
const method_4461 = (): void => {
    method_4447(false);
};

// 854 obf: bootstrap.ma.n
const method_4462 = (arg0: number): void => {
    const var1 = arg0 - field_5008;
    if (var1 > 0) {
        method_4445();
        field_5013 = (field_5014 / var1) * 1e3;
        if (field_5014 > 0) {
            field_5022 = Math.floor(field_5023 / field_5014);
        } else {
            field_5022 = 99999;
        }
        field_5014 = 0;
        field_5023 = 0;
        field_5008 = arg0;
    }
};

// 854 obf: bootstrap.ma._gzj
const field_1328 = 20;

// 854 obf: bootstrap.ma.X
// 854 obf: bootstrap.ma
export class GameShell {
    private constructor() {}

    // 854 obf: bootstrap.ma._ckh
    static method_1202(): number {
        return field_4997;
    }

    // 854 obf: bootstrap.ma._cki
    static method_1203(): number {
        return field_4998;
    }

    // 854 obf: bootstrap.ma._gzg
    static method_1204(): void {
        field_5000 = false;
    }

    // 854 obf: bootstrap.ma._gzh
    static method_1205(): boolean {
        return !field_4999;
    }

    // 854 obf: bootstrap.ma._gzi
    static method_1206(): string {
        return field_5001;
    }

    // 854 obf: bootstrap.ma._gzj
    static readonly field_1328: number = field_1328;

    // 854 obf: bootstrap.ma._gzl
    static readonly field_1329: number = 1e3 / field_1328;

    // 854 obf: bootstrap.ma._gzm
    static method_1207(): number {
        return field_5011;
    }

    // 854 obf: bootstrap.ma._gzo
    static method_1208(): number {
        return field_5013;
    }

    // 854 obf: bootstrap.ma._gzp
    static method_1209(): void {
        field_5015 = !field_5015;
    }

    // 854 obf: bootstrap.ma._gzr
    static method_1210(): boolean {
        return field_5015;
    }

    // 854 obf: bootstrap.ma._gzs
    static method_1211(): number {
        return field_5019;
    }

    // 854 obf: bootstrap.ma._gzt
    static method_1212(arg0: boolean): undefined {
        if (!field_5015) {
            return;
        }
        field_5021 = false;
        if (arg0) {
            field_5019 = 0;
        }
        method_4445();
    }

    // 854 obf: bootstrap.ma._gzu
    static method_1213(): number | undefined {
        if (field_4995 === undefined) {
            method_4458();
        }
        return field_4995;
    }

    // 854 obf: bootstrap.ma._gzw
    static method_1214(): number | undefined {
        if (field_4996 === undefined) {
            method_4458();
        }
        return field_4996;
    }

    // 854 obf: bootstrap.ma._gzx
    static method_1215(): number | undefined {
        if (field_5020 === undefined) {
            method_4458();
        }
        return field_5020;
    }

    // 854 obf: bootstrap.ma._gzz
    static method_1216(): number {
        return field_5024;
    }

    // 854 obf: bootstrap.ma._hab
    static method_1217(): number {
        return field_5025;
    }

    // 854 obf: bootstrap.ma._had
    static method_1218(): unknown {
        return field_5033;
    }

    // 854 obf: bootstrap.ma._hae
    static method_1219(): {
        method_1184: () => number;
        method_1186: () => string;
        method_1188: () => unknown;
        method_1192: () => unknown;
        method_1196: () => unknown;
        method_1200: () => boolean;
    } {
        return field_5034;
    }

    // 854 obf: bootstrap.ma._bg
    // 854 obf: bootstrap.ma.ah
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
        field_4997 = arg0;
        field_4998 = arg1;
        method_4450 = arg2;
        method_4451 = arg3;
        method_4452 = arg4;
        method_4453 = arg5;
        method_4454 = arg6 as (arg0: {
            // 854 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
            // 854 obf: bootstrap._bws
            field_1098: unknown;
        }) => unknown;
        method_4455 = arg10 as (arg0: {
            method_1184: () => unknown;
            method_1186: () => unknown;
            method_1188: () => unknown;
            method_1192: () => unknown;
            method_1196: () => unknown;
            method_1200: () => unknown;
        }) => unknown;
        field_5001 = arg7;
        field_5002 = arg8;
        window.focus();
        window.onunload = method_4449;
        {
            (
                DebugMonitor.method_1175 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_1175
            )((arg0): void => {
                field_5026 = arg0.getElementById('gamelps') as {
                    // 854 obf: bootstrap.textContent
                    textContent: number;
                };
                field_5027 = arg0.getElementById('gamefps') as {
                    // 854 obf: bootstrap.textContent
                    textContent: number;
                };
                field_5028 = arg0.getElementById('gameft') as {
                    // 854 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4455 !== undefined) {
                method_4455(field_5034);
            }
            const var1 = {
                fileSystem: field_5034.method_1184(),
                webSocketsOnWebWorkers: field_5034.method_1186()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (arg0: { fileSystem: number; webSocketsOnWebWorkers: string }, arg1: (arg0: unknown) => void) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_5033 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_5034.method_1188() !== undefined) {
                    const var2 = GameShell.method_1218();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_5034.method_1188() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('1221 ');
                }
                (
                    LocalStoragePath.method_1 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1)
                )(field_5034.method_1192(), field_5034.method_1196());
                {
                    if (field_5034.method_1200()) {
                        GamepadInput.method_1();
                        Keyboard.method_1(undefined, true, arg9);
                        Mouse.method_1(field_5001);
                    }
                }
                try {
                    const var4 = method_4450(field_4997, field_4998, field_5001, field_5002);
                    if (!var4) {
                        field_5000 = false;
                    }
                } catch ($ex) {
                    method_4448(
                        $ex as {
                            // 854 obf: bootstrap.stack
                            stack: { indexOf: (arg0: unknown) => number };
                            // 854 obf: bootstrap._bws
                            field_1098: unknown;
                        }
                    );
                }
                if (!field_5000) {
                    if (var1 === undefined) {
                        method_4449();
                    } else {
                        var1(method_4449);
                    }
                } else {
                    method_4446();
                }
            });
        } catch ($ex) {
            method_4448(
                $ex as {
                    // 854 obf: bootstrap.stack
                    stack: { indexOf: (arg0: unknown) => number };
                    // 854 obf: bootstrap._bws
                    field_1098: unknown;
                }
            );
        }
    }

    // 854 obf: bootstrap.ma._hah
    static readonly method_1220: (arg0: number) => void = method_4462;
}

// 854 obf: bootstrap.ma.ac
method_4447 = (arg0: boolean): void => {
    {
        clearInterval(field_5029);
        method_4457.call(window, field_5031);
    }
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_5010 || arg0) {
        field_5009 = var1;
        field_5014 = 0;
        field_5023 = 0;
    }
    field_5010 = arg0;
    if (field_5007 < var2) {
        field_5011 = field_5012;
        field_5012 = 0;
        field_5007 = var1;
        {
            if (field_5026 !== null) {
                field_5026.textContent = field_5011;
            }
        }
    }
    if (field_5008 < var2 && field_5009 < var2) {
        method_4462(var1);
        if (field_5021) {
            field_5017[field_5018++] = field_5013;
            if (field_5018 === field_5016) {
                field_5018 = 0;
            }
            if (field_5019 < field_5016) {
                field_5019++;
            }
        } else {
            field_5021 = true;
        }
        {
            if (field_5027 !== null) {
                field_5027.textContent = field_5013;
            }
            if (field_5028 !== null) {
                field_5028.textContent = field_5022 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_5005) / GameShell.field_1328) - field_5006;
    if (var3 > 100) {
        field_5006 = Math.floor((var1 - field_5005) / GameShell.field_1328) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            {
                GamepadInput.service();
            }
            method_4451();
            field_5012++;
            field_5006++;
        }
    } catch ($ex) {
        method_4448(
            $ex as {
                // 854 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 854 obf: bootstrap._bws
                field_1098: unknown;
            }
        );
    }
    try {
        method_4452();
    } catch ($ex_2) {
        method_4448(
            $ex_2 as {
                // 854 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 854 obf: bootstrap._bws
                field_1098: unknown;
            }
        );
    }
    field_5014++;
    field_5025++;
    const var4 = Date.now() - var1;
    field_5023 += var4;
    field_5024 += var4;
    if (!field_5000) {
        method_4449();
    } else {
        {
            field_5029 = setInterval(method_4460, field_5030);
            field_5031 = method_4456.call(window, method_4461);
        }
    }
};

// 854 obf: bootstrap.ma.ag
method_4448 = (arg0): void => {
    method_4463(arg0);
    field_5000 = false;
    if (
        !(
            globalThis as typeof globalThis & {
                // 854 obf: bootstrap._kkh
                field_38: boolean;

                // 854 obf: bootstrap._kkl
                method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
            }
        ).field_38
    ) {
        clearInterval(field_5032 as number | undefined);
    }
    if (method_4454 !== undefined) {
        method_4454(arg0);
    }
};

// 854 obf: bootstrap.ma.V
const method_4463 = (arg0: {
    // 854 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 854 obf: bootstrap._bws
    field_1098: unknown;
}): void => {
    field_4999 = true;
    const var1 = document.getElementById(field_5001);
    if (var1 !== null) {
        const var2 = document.getElementById(field_5002);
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
        if (arg0.field_1098 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_1098) === -1)) {
            var3 += arg0.field_1098 + '\n';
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

// 854 obf: bootstrap.ma.h
method_4449 = (): void => {
    {
        if (field_5034.method_1200()) {
            Mouse.resetPool();
        }
    }
    window.onunload = null;
    if (method_4453 !== undefined) {
        method_4453();
    }
};
