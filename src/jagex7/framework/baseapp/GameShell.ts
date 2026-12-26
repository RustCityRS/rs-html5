import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { SystemInitParams } from '../sysinitparams/SystemInitParams';

// 858 obf: bootstrap.bpn.c
let method_3191: () => void;
// 858 obf: bootstrap.bpn.A
let field_3159: number | undefined;
// 858 obf: bootstrap.bpn.o
let field_3160: number | undefined;
// 858 obf: bootstrap.bpn.O
let method_3192: () => void;
// 858 obf: bootstrap.bpn.ac
let method_3193: (arg0: boolean) => void;
// 858 obf: bootstrap.bpn.ag
let method_3194: (arg0: {
    // 858 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 858 obf: bootstrap._bxo
    field_860: unknown;
}) => void;
// 858 obf: bootstrap.bpn.d
let method_3195: () => void;

// 858 obf: bootstrap.bpn.i
let field_3161: number;

// 858 obf: bootstrap.bpn.G
let field_3162: number;

// 858 obf: bootstrap.bpn.ae
let field_3163 = false;
// 858 obf: bootstrap.bpn.v
let field_3164 = true;

// 858 obf: bootstrap.bpn.N
let method_3196: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 858 obf: bootstrap.bpn.j
let method_3197: () => unknown;
// 858 obf: bootstrap.bpn.J
let method_3198: () => unknown;
// 858 obf: bootstrap.bpn.m
let method_3199: () => unknown;
// 858 obf: bootstrap.bpn.M
let method_3200: (arg0: {
    // 858 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 858 obf: bootstrap._bxo
    field_860: unknown;
}) => unknown;
// 858 obf: bootstrap.bpn.I
let method_3201: (arg0: SystemInitParams) => unknown;
// 858 obf: bootstrap.bpn.Z
let field_3165: string;

// 858 obf: bootstrap.bpn.C
let field_3166: string;
// 858 obf: bootstrap.bpn.z
const method_3202 = BrowserRuntime.method_16(window, 'requestAnimationFrame');
// 858 obf: bootstrap.bpn.K
const method_3203 = BrowserRuntime.method_16(window, 'cancelAnimationFrame');

// 858 obf: bootstrap.bpn.y
let field_3168: unknown;
// 858 obf: bootstrap.bpn.E
let field_3169: number;
// 858 obf: bootstrap.bpn.ab
let field_3170 = 0;
// 858 obf: bootstrap.bpn.R
let field_3171: number;
// 858 obf: bootstrap.bpn.T
let field_3172: number;
// 858 obf: bootstrap.bpn.a
let field_3173: number;
// 858 obf: bootstrap.bpn.Y
let field_3174: boolean;
// 858 obf: bootstrap.bpn.t
let field_3175 = 0;
let field_3176 = 0;

// 858 obf: bootstrap.bpn.Q
let field_3177 = 0;
let field_3178 = 0;

// 858 obf: bootstrap.bpn.aa
let field_3179 = true;

// 858 obf: bootstrap.bpn.U
const field_3180 = 30;
// 858 obf: bootstrap.bpn.q
const field_3181 = new Array<number>(field_3180);
// 858 obf: bootstrap.bpn.b
let field_3182 = 0;
// 858 obf: bootstrap.bpn.S
let field_3183 = 0;

// 858 obf: bootstrap.bpn.k
let field_3184: number | undefined;
// 858 obf: bootstrap.bpn.h
let field_3185 = true;

// 858 obf: bootstrap.bpn.c
method_3191 = (): void => {
    field_3184 = undefined;
    field_3159 = undefined;
    field_3160 = undefined;
};

// 858 obf: bootstrap.bpn.x
const method_3204 = () => {
    if (field_3183 === 0) {
        field_3184 = 0;
        field_3160 = 0;
        field_3159 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_3182 - 1;
    let var3 = 0;
    field_3159 = Number.MAX_VALUE;
    field_3160 = 0;
    while (var1 < field_3183) {
        if (var2 < 0) {
            var2 = field_3180 - 1;
        }
        const var4 = field_3181[var2--];
        var3 += var4;
        if (var4 < field_3159) {
            field_3159 = var4;
        }
        if (var4 > field_3160) {
            field_3160 = var4;
        }
        var1++;
    }
    field_3184 = Math.floor(var3 / field_3183);
    return field_3184;
};

// 858 obf: bootstrap.bpn.F
let field_3186 = 0;
let field_3187 = 0;
// 858 obf: bootstrap.bpn.ak
let field_3188 = 0;

// 858 obf: bootstrap.bpn.r
let field_3189 = 0;

// 858 obf: bootstrap.bpn.H
let field_3190: {
    // 858 obf: bootstrap.textContent
    textContent: number;
};
let field_3191: {
    // 858 obf: bootstrap.textContent
    textContent: number;
};
let field_3192: {
    // 858 obf: bootstrap.textContent
    textContent: string;
};
// 858 obf: bootstrap.bpn.B
let field_3193: number;
// 858 obf: bootstrap.bpn.L
const field_3194 = 1e3;
// 858 obf: bootstrap.bpn.n
let field_3195: number;
// 858 obf: bootstrap.bpn.ah
let field_3196: unknown;
// 858 obf: bootstrap.bpn.D
let field_3197: unknown = null;

// 858 obf: bootstrap.bpn.ad
const field_3198 = new SystemInitParams();

// 858 obf: bootstrap.bpn.O
method_3192 = (): void => {
    const var1 = Date.now();
    field_3169 = var1;
    field_3171 = var1;
    field_3172 = var1;
    field_3173 = var1 - 1e3;
    {
        field_3193 = setInterval(method_3206, field_3194);
        field_3195 = method_3202.call(window, method_3207);
    }
};

// 858 obf: bootstrap.bpn.W
const method_3206 = (): void => {
    method_3193(true);
};

// 858 obf: bootstrap.bpn.af
const method_3207 = (): void => {
    method_3193(false);
};

// 858 obf: bootstrap.bpn.g
const method_3208 = (arg0: number): void => {
    const var1 = arg0 - field_3172;
    if (var1 > 0) {
        method_3191();
        field_3177 = (field_3178 / var1) * 1e3;
        if (field_3178 > 0) {
            field_3186 = Math.floor(field_3187 / field_3178);
        } else {
            field_3186 = 99999;
        }
        field_3178 = 0;
        field_3187 = 0;
        field_3172 = arg0;
    }
};

// 858 obf: bootstrap.bpn._gyl
const field_915 = 20;

// 858 obf: bootstrap.bpn.X
// 858 obf: bootstrap.bpn
export class GameShell {
    private constructor() {}

    // 858 obf: bootstrap.bpn._clc
    static getBuildMajor(): number {
        return field_3161;
    }

    // 858 obf: bootstrap.bpn._cld
    static getBuildMinor(): number {
        return field_3162;
    }

    // 858 obf: bootstrap.bpn._gyi
    static method_863(): void {
        field_3164 = false;
    }

    // 858 obf: bootstrap.bpn._gyj
    static method_864(): boolean {
        return !field_3163;
    }

    // 858 obf: bootstrap.bpn._gyk
    static method_865(): string {
        return field_3165;
    }

    // 858 obf: bootstrap.bpn._gyl
    static readonly field_915: number = field_915;

    // 858 obf: bootstrap.bpn._gym
    static readonly field_916: number = 1e3 / field_915;

    // 858 obf: bootstrap.bpn._gyn
    static method_866(): number {
        return field_3175;
    }

    // 858 obf: bootstrap.bpn._gyp
    static getFPS(): number {
        return field_3177;
    }

    // 858 obf: bootstrap.bpn._gyr
    static method_867(): void {
        field_3179 = !field_3179;
    }

    // 858 obf: bootstrap.bpn._gys
    static method_868(): boolean {
        return field_3179;
    }

    // 858 obf: bootstrap.bpn._gyu
    static method_869(): number {
        return field_3183;
    }

    // 858 obf: bootstrap.bpn._gyv
    static method_870(arg0: boolean): undefined {
        if (!field_3179) {
            return;
        }
        field_3185 = false;
        if (arg0) {
            field_3183 = 0;
        }
        method_3191();
    }

    // 858 obf: bootstrap.bpn._gyx
    static getMinFPS(): number | undefined {
        if (field_3159 === undefined) {
            method_3204();
        }
        return field_3159;
    }

    // 858 obf: bootstrap.bpn._gyy
    static getMaxFPS(): number | undefined {
        if (field_3160 === undefined) {
            method_3204();
        }
        return field_3160;
    }

    // 858 obf: bootstrap.bpn._gza
    static getMeanFPS(): number | undefined {
        if (field_3184 === undefined) {
            method_3204();
        }
        return field_3184;
    }

    // 858 obf: bootstrap.bpn._gzb
    static method_871(): number {
        return field_3188;
    }

    // 858 obf: bootstrap.bpn._gzc
    static method_872(): number {
        return field_3189;
    }

    // 858 obf: bootstrap.bpn._gze
    static method_873(): unknown {
        return field_3197;
    }

    // 858 obf: bootstrap.bpn._gzg
    static method_874(): {
        getMaxDiskCacheSizeMB: () => number;
        getWorkerPrefix: () => string;
        getGameLogSpecs: () => unknown;
        getModeGame: () => unknown;
        method_841: () => unknown;
        method_843: () => boolean;
    } {
        return field_3198;
    }

    // 858 obf: bootstrap.bpn._bf
    // 858 obf: bootstrap.bpn.aj
    static method_7(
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
        arg10: (arg0: SystemInitParams) => unknown
    ): void {
        field_3161 = arg0;
        field_3162 = arg1;
        method_3196 = arg2;
        method_3197 = arg3;
        method_3198 = arg4;
        method_3199 = arg5;
        method_3200 = arg6 as (arg0: {
            // 858 obf: bootstrap.stack
            stack: { indexOf: (arg0: unknown) => number };
            // 858 obf: bootstrap._bxo
            field_860: unknown;
        }) => unknown;
        method_3201 = arg10;
        field_3165 = arg7;
        field_3166 = arg8;
        window.focus();
        window.onunload = method_3195;
        {
            (
                DebugMonitor.method_840 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_840
            )((arg0): void => {
                field_3190 = arg0.getElementById('gamelps') as {
                    // 858 obf: bootstrap.textContent
                    textContent: number;
                };
                field_3191 = arg0.getElementById('gamefps') as {
                    // 858 obf: bootstrap.textContent
                    textContent: number;
                };
                field_3192 = arg0.getElementById('gameft') as {
                    // 858 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_3201 !== undefined) {
                method_3201(field_3198);
            }
            const var1 = {
                fileSystem: field_3198.getMaxDiskCacheSizeMB(),
                webSocketsOnWebWorkers: field_3198.getWorkerPrefix()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (arg0: { fileSystem: number; webSocketsOnWebWorkers: string }, arg1: (arg0: unknown) => void) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_3197 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_3198.getGameLogSpecs() !== undefined) {
                    const var2 = GameShell.method_873();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_3198.getGameLogSpecs() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('1085 ');
                }
                (
                    LocalStoragePath.method_7 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_7 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_7)
                )(field_3198.getModeGame(), field_3198.method_841());
                {
                    if (field_3198.method_843()) {
                        GamepadInput.method_7();
                        Keyboard.method_7(undefined, true, arg9);
                        Mouse.method_7(field_3165);
                    }
                }
                try {
                    const var4 = method_3196(field_3161, field_3162, field_3165, field_3166);
                    if (!var4) {
                        field_3164 = false;
                    }
                } catch ($ex) {
                    method_3194(
                        $ex as {
                            // 858 obf: bootstrap.stack
                            stack: { indexOf: (arg0: unknown) => number };
                            // 858 obf: bootstrap._bxo
                            field_860: unknown;
                        }
                    );
                }
                if (!field_3164) {
                    if (var1 === undefined) {
                        method_3195();
                    } else {
                        var1(method_3195);
                    }
                } else {
                    method_3192();
                }
            });
        } catch ($ex) {
            method_3194(
                $ex as {
                    // 858 obf: bootstrap.stack
                    stack: { indexOf: (arg0: unknown) => number };
                    // 858 obf: bootstrap._bxo
                    field_860: unknown;
                }
            );
        }
    }

    // 858 obf: bootstrap.bpn._gzk
    static readonly method_875: (arg0: number) => void = method_3208;
}

// 858 obf: bootstrap.bpn.ac
method_3193 = (arg0: boolean): void => {
    {
        clearInterval(field_3193);
        method_3203.call(window, field_3195);
    }
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_3174 || arg0) {
        field_3173 = var1;
        field_3178 = 0;
        field_3187 = 0;
    }
    field_3174 = arg0;
    if (field_3171 < var2) {
        field_3175 = field_3176;
        field_3176 = 0;
        field_3171 = var1;
        {
            if (field_3190 !== null) {
                field_3190.textContent = field_3175;
            }
        }
    }
    if (field_3172 < var2 && field_3173 < var2) {
        method_3208(var1);
        if (field_3185) {
            field_3181[field_3182++] = field_3177;
            if (field_3182 === field_3180) {
                field_3182 = 0;
            }
            if (field_3183 < field_3180) {
                field_3183++;
            }
        } else {
            field_3185 = true;
        }
        {
            if (field_3191 !== null) {
                field_3191.textContent = field_3177;
            }
            if (field_3192 !== null) {
                field_3192.textContent = field_3186 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_3169) / GameShell.field_915) - field_3170;
    if (var3 > 100) {
        field_3170 = Math.floor((var1 - field_3169) / GameShell.field_915) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            {
                GamepadInput.service();
            }
            method_3197();
            field_3176++;
            field_3170++;
        }
    } catch ($ex) {
        method_3194(
            $ex as {
                // 858 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 858 obf: bootstrap._bxo
                field_860: unknown;
            }
        );
    }
    try {
        method_3198();
    } catch ($ex_2) {
        method_3194(
            $ex_2 as {
                // 858 obf: bootstrap.stack
                stack: { indexOf: (arg0: unknown) => number };
                // 858 obf: bootstrap._bxo
                field_860: unknown;
            }
        );
    }
    field_3178++;
    field_3189++;
    const var4 = Date.now() - var1;
    field_3187 += var4;
    field_3188 += var4;
    if (!field_3164) {
        method_3195();
    } else {
        {
            field_3193 = setInterval(method_3206, field_3194);
            field_3195 = method_3202.call(window, method_3207);
        }
    }
};

// 858 obf: bootstrap.bpn.ag
method_3194 = (arg0): void => {
    method_3209(arg0);
    field_3164 = false;
    if (
        !(
            globalThis as typeof globalThis & {
                // 858 obf: bootstrap._kku
                field_30: boolean;

                // 858 obf: bootstrap._kla
                method_16<T extends object, K extends keyof T>(target: T, key: K): T[K];
            }
        ).field_30
    ) {
        clearInterval(field_3196 as number | undefined);
    }
    if (method_3200 !== undefined) {
        method_3200(arg0);
    }
};

// 858 obf: bootstrap.bpn.V
const method_3209 = (arg0: {
    // 858 obf: bootstrap.stack
    stack: { indexOf: (arg0: unknown) => number };
    // 858 obf: bootstrap._bxo
    field_860: unknown;
}): void => {
    field_3163 = true;
    const var1 = document.getElementById(field_3165);
    if (var1 !== null) {
        const var2 = document.getElementById(field_3166);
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
        if (arg0.field_860 !== undefined && (arg0.stack === undefined || arg0.stack.indexOf(arg0.field_860) === -1)) {
            var3 += arg0.field_860 + '\n';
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

// 858 obf: bootstrap.bpn.d
method_3195 = (): void => {
    {
        if (field_3198.method_843()) {
            Mouse.resetPool();
        }
    }
    window.onunload = null;
    if (method_3199 !== undefined) {
        method_3199();
    }
};
