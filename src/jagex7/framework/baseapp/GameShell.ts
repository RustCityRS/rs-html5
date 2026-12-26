import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_60 } from '../../unidentified/class_60';
import { class_132 } from '../../unidentified/class_132';

// 822 obf: bootstrap.bjc.c
let method_4395: () => void;
// 822 obf: bootstrap.bjc.y
let field_4860: number | undefined;
// 822 obf: bootstrap.bjc.n
let field_4861: number | undefined;
// 822 obf: bootstrap.bjc.L
let method_4396: () => void;
// 822 obf: bootstrap.bjc.ac
let method_4397: (arg0: boolean) => void;
// 822 obf: bootstrap.bjc.ag
let method_4398: (arg0: {
    // 822 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 822 obf: bootstrap._bwr
    field_970: unknown;
}) => void;
// 822 obf: bootstrap.bjc.j
let method_4399: () => void;

// 822 obf: bootstrap.bjc.g
let field_4862: number;

// 822 obf: bootstrap.bjc.P
let field_4863: number;

// 822 obf: bootstrap.bjc.ae
let field_4864 = false;
// 822 obf: bootstrap.bjc.t
let field_4865 = true;

// 822 obf: bootstrap.bjc.K
let method_4400: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 822 obf: bootstrap.bjc.h
let method_4401: () => unknown;
// 822 obf: bootstrap.bjc.H
let method_4402: () => unknown;
// 822 obf: bootstrap.bjc.m
let method_4403: () => unknown;
// 822 obf: bootstrap.bjc.W
let method_4404: (arg0: {
    // 822 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 822 obf: bootstrap._bwr
    field_970: unknown;
}) => unknown;
// 822 obf: bootstrap.bjc.R
let method_4405: (arg0: class_132) => unknown;
// 822 obf: bootstrap.bjc.Z
let field_4866: string;

// 822 obf: bootstrap.bjc.C
let field_4867: string;
// 822 obf: bootstrap.bjc.x
const method_4406 = BrowserRuntime.method_17(window, 'requestAnimationFrame');
// 822 obf: bootstrap.bjc.I
const method_4407 = BrowserRuntime.method_17(window, 'cancelAnimationFrame');

// 822 obf: bootstrap.bjc.v
let field_4869: unknown;
// 822 obf: bootstrap.bjc.E
let field_4870: number;
// 822 obf: bootstrap.bjc.ab
let field_4871 = 0;
// 822 obf: bootstrap.bjc.N
let field_4872: number;
// 822 obf: bootstrap.bjc.Q
let field_4873: number;
// 822 obf: bootstrap.bjc.a
let field_4874: number;
// 822 obf: bootstrap.bjc.Y
let field_4875: boolean;
// 822 obf: bootstrap.bjc.B
let field_4876 = 0;
let field_4877 = 0;

// 822 obf: bootstrap.bjc.T
let field_4878 = 0;
let field_4879 = 0;

// 822 obf: bootstrap.bjc.aa
let field_4880 = true;

// 822 obf: bootstrap.bjc.S
const field_4881 = 30;
// 822 obf: bootstrap.bjc.o
const field_4882 = new Array<number>(field_4881);
// 822 obf: bootstrap.bjc.b
let field_4883 = 0;
// 822 obf: bootstrap.bjc.O
let field_4884 = 0;

// 822 obf: bootstrap.bjc.i
let field_4885: number | undefined;
// 822 obf: bootstrap.bjc.e
let field_4886 = true;

// 822 obf: bootstrap.bjc.c
method_4395 = (): void => {
    field_4885 = undefined;
    field_4860 = undefined;
    field_4861 = undefined;
};

// 822 obf: bootstrap.bjc.u
const method_4408 = () => {
    if (field_4884 === 0) {
        field_4885 = 0;
        field_4861 = 0;
        field_4860 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4883 - 1;
    let var3 = 0;
    field_4860 = Number.MAX_VALUE;
    field_4861 = 0;
    while (var1 < field_4884) {
        if (var2 < 0) {
            var2 = field_4881 - 1;
        }
        const var4 = field_4882[var2--];
        var3 += var4;
        if (var4 < field_4860) {
            field_4860 = var4;
        }
        if (var4 > field_4861) {
            field_4861 = var4;
        }
        var1++;
    }
    field_4885 = Math.floor(var3 / field_4884);
    return field_4885;
};

// 822 obf: bootstrap.bjc.F
let field_4887 = 0;
let field_4888 = 0;
// 822 obf: bootstrap.bjc.ak
let field_4889 = 0;

// 822 obf: bootstrap.bjc.q
let field_4890 = 0;

// 822 obf: bootstrap.bjc.G
let field_4891: {
    // 822 obf: bootstrap.textContent
    textContent: number;
};
let field_4892: {
    // 822 obf: bootstrap.textContent
    textContent: number;
};
let field_4893: {
    // 822 obf: bootstrap.textContent
    textContent: string;
};
// 822 obf: bootstrap.bjc.A
let field_4894: number;
// 822 obf: bootstrap.bjc.J
const field_4895 = 1e3;
// 822 obf: bootstrap.bjc.z
let field_4896: number;
// 822 obf: bootstrap.bjc.ai
let field_4897: unknown;
// 822 obf: bootstrap.bjc.D
let field_4898: unknown = null;

// 822 obf: bootstrap.bjc.ad
const field_4899 = new class_132();

// 822 obf: bootstrap.bjc.L
method_4396 = (): void => {
    const var1 = Date.now();
    field_4870 = var1;
    field_4872 = var1;
    field_4873 = var1;
    field_4874 = var1 - 1e3;
    {
        field_4894 = setInterval(method_4410, field_4895);
        field_4896 = method_4406.call(window, method_4411);
    }
};

// 822 obf: bootstrap.bjc.V
const method_4410 = (): void => {
    method_4397(true);
};

// 822 obf: bootstrap.bjc.af
const method_4411 = (): void => {
    method_4397(false);
};

// 822 obf: bootstrap.bjc.k
const method_4412 = (arg0: number): void => {
    const var1 = arg0 - field_4873;
    if (var1 > 0) {
        method_4395();
        field_4878 = (field_4879 / var1) * 1e3;
        if (field_4879 > 0) {
            field_4887 = Math.floor(field_4888 / field_4879);
        } else {
            field_4887 = 99999;
        }
        field_4879 = 0;
        field_4888 = 0;
        field_4873 = arg0;
    }
};

// 822 obf: bootstrap.bjc._gzg
const field_1005 = 20;

// 822 obf: bootstrap.bjc.X
// 822 obf: bootstrap.bjc
export class GameShell {
    private constructor() {}

    // 822 obf: bootstrap.bjc._cjv
    static method_996(): number {
        return field_4862;
    }

    // 822 obf: bootstrap.bjc._cjw
    static method_997(): number {
        return field_4863;
    }

    // 822 obf: bootstrap.bjc._gzd
    static method_998(): void {
        field_4865 = false;
    }

    // 822 obf: bootstrap.bjc._gze
    static method_999(): boolean {
        return !field_4864;
    }

    // 822 obf: bootstrap.bjc._gzf
    static method_1000(): string {
        return field_4866;
    }

    // 822 obf: bootstrap.bjc._gzg
    static readonly field_1005: number = field_1005;

    // 822 obf: bootstrap.bjc._gzh
    static readonly field_1006: number = 1e3 / field_1005;

    // 822 obf: bootstrap.bjc._gzi
    static method_1001(): number {
        return field_4876;
    }

    // 822 obf: bootstrap.bjc._gzj
    static method_1002(): number {
        return field_4878;
    }

    // 822 obf: bootstrap.bjc._gzl
    static method_1003(): void {
        field_4880 = !field_4880;
    }

    // 822 obf: bootstrap.bjc._gzn
    static method_1004(): boolean {
        return field_4880;
    }

    // 822 obf: bootstrap.bjc._gzp
    static method_1005(): number {
        return field_4884;
    }

    // 822 obf: bootstrap.bjc._gzq
    static method_1006(arg0: boolean): undefined {
        if (!field_4880) {
            return;
        }
        field_4886 = false;
        if (arg0) {
            field_4884 = 0;
        }
        method_4395();
    }

    // 822 obf: bootstrap.bjc._gzr
    static method_1007(): number | undefined {
        if (field_4860 === undefined) {
            method_4408();
        }
        return field_4860;
    }

    // 822 obf: bootstrap.bjc._gzs
    static method_1008(): number | undefined {
        if (field_4861 === undefined) {
            method_4408();
        }
        return field_4861;
    }

    // 822 obf: bootstrap.bjc._gzt
    static method_1009(): number | undefined {
        if (field_4885 === undefined) {
            method_4408();
        }
        return field_4885;
    }

    // 822 obf: bootstrap.bjc._gzu
    static method_1010(): number {
        return field_4889;
    }

    // 822 obf: bootstrap.bjc._gzw
    static method_1011(): number {
        return field_4890;
    }

    // 822 obf: bootstrap.bjc._gzy
    static method_1012(): unknown {
        return field_4898;
    }

    // 822 obf: bootstrap.bjc._haa
    static method_1013(): {
        method_968: () => number;
        method_970: () => string;
        method_972: () => unknown;
        method_976: () => unknown;
        method_980: () => unknown;
        method_984: () => boolean;
    } {
        return field_4899;
    }

    // 822 obf: bootstrap.bjc._bg
    // 822 obf: bootstrap.bjc.ah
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
        field_4862 = arg0;
        field_4863 = arg1;
        method_4400 = arg2;
        method_4401 = arg3;
        method_4402 = arg4;
        method_4403 = arg5;
        method_4404 = arg6 as (arg0: {
            // 822 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
            // 822 obf: bootstrap._bwr
            field_970: unknown;
        }) => unknown;
        method_4405 = arg10 as (arg0: {
            method_968: () => unknown;
            method_970: () => unknown;
            method_972: () => unknown;
            method_976: () => unknown;
            method_980: () => unknown;
            method_984: () => unknown;
        }) => unknown;
        field_4866 = arg7;
        field_4867 = arg8;
        window.focus();
        window.onunload = method_4399;
        {
            (
                DebugMonitor.method_219 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_219
            )((arg0): void => {
                field_4891 = arg0.getElementById('gamelps') as {
                    // 822 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4892 = arg0.getElementById('gamefps') as {
                    // 822 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4893 = arg0.getElementById('gameft') as {
                    // 822 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4405 !== undefined) {
                method_4405(field_4899);
            }
            const var1 = {
                fileSystem: field_4899.method_968(),
                webSocketsOnWebWorkers: field_4899.method_970()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (arg0: { fileSystem: number; webSocketsOnWebWorkers: string }, arg1: (arg0: unknown) => void) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4898 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4899.method_972() !== undefined) {
                    const var2 = GameShell.method_1012();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4899.method_972() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('958 ');
                }
                (
                    LocalStoragePath.method_1 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_1)
                )(field_4899.method_976(), field_4899.method_980());
                {
                    if (field_4899.method_984()) {
                        class_60.method_1();
                        Keyboard.method_1(undefined, true, arg9);
                        Mouse.method_1(field_4866);
                    }
                }
                try {
                    const var4 = method_4400(field_4862, field_4863, field_4866, field_4867);
                    if (!var4) {
                        field_4865 = false;
                    }
                } catch ($ex) {
                    method_4398(
                        $ex as {
                            // 822 obf: bootstrap.stack
                            stack: { indexOf: (arg0: unknown) => number };
                            // 822 obf: bootstrap._bwr
                            field_970: unknown;
                        }
                    );
                }
                if (!field_4865) {
                    if (var1 === undefined) {
                        method_4399();
                    } else {
                        var1(method_4399);
                    }
                } else {
                    method_4396();
                }
            });
        } catch ($ex) {
            method_4398(
                $ex as {
                    // 822 obf: bootstrap.stack
                    stack: { indexOf: (arg0: unknown) => number };
                    // 822 obf: bootstrap._bwr
                    field_970: unknown;
                }
            );
        }
    }

    // 822 obf: bootstrap.bjc._hag
    static readonly method_1014: (arg0: number) => void = method_4412;
}

// 822 obf: bootstrap.bjc.ac
method_4397 = (arg0: boolean): void => {
    {
        clearInterval(field_4894);
        method_4407.call(window, field_4896);
    }
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4875 || arg0) {
        field_4874 = var1;
        field_4879 = 0;
        field_4888 = 0;
    }
    field_4875 = arg0;
    if (field_4872 < var2) {
        field_4876 = field_4877;
        field_4877 = 0;
        field_4872 = var1;
        {
            if (field_4891 !== null) {
                field_4891.textContent = field_4876;
            }
        }
    }
    if (field_4873 < var2 && field_4874 < var2) {
        method_4412(var1);
        if (field_4886) {
            field_4882[field_4883++] = field_4878;
            if (field_4883 === field_4881) {
                field_4883 = 0;
            }
            if (field_4884 < field_4881) {
                field_4884++;
            }
        } else {
            field_4886 = true;
        }
        {
            if (field_4892 !== null) {
                field_4892.textContent = field_4878;
            }
            if (field_4893 !== null) {
                field_4893.textContent = field_4887 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4870) / GameShell.field_1005) - field_4871;
    if (var3 > 100) {
        field_4871 = Math.floor((var1 - field_4870) / GameShell.field_1005) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            {
                class_60.service();
            }
            method_4401();
            field_4877++;
            field_4871++;
        }
    } catch ($ex) {
        method_4398(
            $ex as {
                // 822 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 822 obf: bootstrap._bwr
                field_970: unknown;
            }
        );
    }
    try {
        method_4402();
    } catch ($ex_2) {
        method_4398(
            $ex_2 as {
                // 822 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 822 obf: bootstrap._bwr
                field_970: unknown;
            }
        );
    }
    field_4879++;
    field_4890++;
    const var4 = Date.now() - var1;
    field_4888 += var4;
    field_4889 += var4;
    if (!field_4865) {
        method_4399();
    } else {
        {
            field_4894 = setInterval(method_4410, field_4895);
            field_4896 = method_4406.call(window, method_4411);
        }
    }
};

// 822 obf: bootstrap.bjc.ag
method_4398 = (arg0): void => {
    method_4413(arg0);
    field_4865 = false;
    if (
        !(
            globalThis as typeof globalThis & {
                // 822 obf: bootstrap._kgs
                field_38: boolean;

                // 822 obf: bootstrap._kgw
                method_17<T extends object, K extends keyof T>(target: T, key: K): T[K];
            }
        ).field_38
    ) {
        clearInterval(field_4897 as number | undefined);
    }
    if (method_4404 !== undefined) {
        method_4404(arg0);
    }
};

// 822 obf: bootstrap.bjc.U
const method_4413 = (arg0: {
    // 822 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 822 obf: bootstrap._bwr
    field_970: unknown;
}): void => {
    field_4864 = true;
    const var1 = document.getElementById(field_4866);
    if (var1 !== null) {
        const var2 = document.getElementById(field_4867);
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
        if (arg0.field_970 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_970) === -1)) {
            var3 += arg0.field_970 + '\n';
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

// 822 obf: bootstrap.bjc.j
method_4399 = (): void => {
    {
        if (field_4899.method_984()) {
            Mouse.resetPool();
        }
    }
    window.onunload = null;
    if (method_4403 !== undefined) {
        method_4403();
    }
};
