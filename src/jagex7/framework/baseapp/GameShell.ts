import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_128 } from '../../unidentified/class_128';
import { class_43 } from '../../unidentified/class_43';

// 789 obf: bootstrap.bho.d
let method_4310: () => void;
// 789 obf: bootstrap.bho.z
let field_4796: number | undefined;
// 789 obf: bootstrap.bho.n
let field_4797: number | undefined;
// 789 obf: bootstrap.bho.M
let method_4311: () => void;
// 789 obf: bootstrap.bho.T
let method_4312: () => void;
// 789 obf: bootstrap.bho.Z
let method_4313: (arg0: boolean) => void;
// 789 obf: bootstrap.bho.ae
let method_4314: (arg0: {
    // 789 obf: bootstrap.stack
    stack: unknown;
}) => void;
// 789 obf: bootstrap.bho.B
let method_4315: () => void;

// 789 obf: bootstrap.bho.g
let field_4798: number;

// 789 obf: bootstrap.bho.ag
let field_4799: number;

// 789 obf: bootstrap.bho.ac
let field_4800 = false;
// 789 obf: bootstrap.bho.u
let field_4801 = true;

// 789 obf: bootstrap.bho.L
let method_4316: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 789 obf: bootstrap.bho.h
let method_4317: () => unknown;
// 789 obf: bootstrap.bho.I
let method_4318: () => unknown;
// 789 obf: bootstrap.bho.k
let method_4319: () => unknown;
// 789 obf: bootstrap.bho.c
let method_4320: (arg0: {
    // 789 obf: bootstrap.stack
    stack: unknown;
}) => unknown;
// 789 obf: bootstrap.bho.ah
let method_4321: (arg0: class_43) => unknown;
// 789 obf: bootstrap.bho.W
let field_4802: string;

// 789 obf: bootstrap.bho.C
let field_4803: string;
// 789 obf: bootstrap.bho.y
const method_4322 = BrowserRuntime.method_37(window, 'requestAnimationFrame');
// 789 obf: bootstrap.bho.J
const method_4323 = BrowserRuntime.method_37(window, 'cancelAnimationFrame');

// 789 obf: bootstrap.bho.x
let field_4805: unknown;
// 789 obf: bootstrap.bho.F
let field_4806: number;
// 789 obf: bootstrap.bho.Y
let field_4807 = 0;
// 789 obf: bootstrap.bho.O
let field_4808: number;
// 789 obf: bootstrap.bho.Q
let field_4809: number;
// 789 obf: bootstrap.bho.a
let field_4810: number;
// 789 obf: bootstrap.bho.V
let field_4811: boolean;
// 789 obf: bootstrap.bho.s
let field_4812 = 0;
let field_4813 = 0;

// 789 obf: bootstrap.bho.E
let field_4814 = 0;
let field_4815 = 0;

// 789 obf: bootstrap.bho.X
let field_4816 = true;

// 789 obf: bootstrap.bho.R
const field_4817 = 30;
// 789 obf: bootstrap.bho.o
const field_4818 = new Array<number>(field_4817);
// 789 obf: bootstrap.bho.b
let field_4819 = 0;
// 789 obf: bootstrap.bho.P
let field_4820 = 0;

// 789 obf: bootstrap.bho.j
let field_4821: number | undefined;
// 789 obf: bootstrap.bho.f
let field_4822 = true;

// 789 obf: bootstrap.bho.d
method_4310 = (): void => {
    field_4821 = undefined;
    field_4796 = undefined;
    field_4797 = undefined;
};

// 789 obf: bootstrap.bho.v
const method_4324 = () => {
    if (field_4820 === 0) {
        field_4821 = 0;
        field_4797 = 0;
        field_4796 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4819 - 1;
    let var3 = 0;
    field_4796 = Number.MAX_VALUE;
    field_4797 = 0;
    while (var1 < field_4820) {
        if (var2 < 0) {
            var2 = field_4817 - 1;
        }
        const var4 = field_4818[var2--];
        var3 += var4;
        if (var4 < field_4796) {
            field_4796 = var4;
        }
        if (var4 > field_4797) {
            field_4797 = var4;
        }
        var1++;
    }
    field_4821 = Math.floor(var3 / field_4820);
    return field_4821;
};

// 789 obf: bootstrap.bho.G
let field_4823 = 0;
let field_4824 = 0;
// 789 obf: bootstrap.bho.ai
let field_4825 = 0;

// 789 obf: bootstrap.bho.q
let field_4826 = 0;

// 789 obf: bootstrap.bho.H
let field_4827: {
    // 789 obf: bootstrap.textContent
    textContent: number;
};
let field_4828: {
    // 789 obf: bootstrap.textContent
    textContent: number;
};
let field_4829: {
    // 789 obf: bootstrap.textContent
    textContent: string;
};
// 789 obf: bootstrap.bho.A
let field_4830: unknown;
// 789 obf: bootstrap.bho.K
const field_4831 = 1e3;
// 789 obf: bootstrap.bho.m
let field_4832: unknown;
// 789 obf: bootstrap.bho.D
let field_4833: unknown = null;

// 789 obf: bootstrap.bho.ab
const field_4834 = new class_43();

// 789 obf: bootstrap.bho.M
method_4311 = (): void => {
    const var1 = Date.now();
    field_4806 = var1;
    field_4808 = var1;
    field_4809 = var1;
    field_4810 = var1 - 1e3;
    field_4830 = setInterval(method_4312, field_4831);
    field_4832 = method_4322.call(window, method_4326);
};

// 789 obf: bootstrap.bho.T
method_4312 = (): void => {
    method_4313(true);
};

// 789 obf: bootstrap.bho.ad
const method_4326 = (): void => {
    method_4313(false);
};

// 789 obf: bootstrap.bho.i
const method_4327 = (arg0: number): void => {
    const var1 = arg0 - field_4809;
    if (var1 > 0) {
        method_4310();
        field_4814 = (field_4815 / var1) * 1e3;
        if (field_4815 > 0) {
            field_4823 = Math.floor(field_4824 / field_4815);
        } else {
            field_4823 = 99999;
        }
        field_4815 = 0;
        field_4824 = 0;
        field_4809 = arg0;
    }
};

// 789 obf: bootstrap.bho._gvd
const field_1029 = 20;

// 789 obf: bootstrap.bho.U
// 789 obf: bootstrap.bho
export class GameShell {
    private constructor() {}

    // 789 obf: bootstrap.bho._cjq
    static method_945(): number {
        return field_4798;
    }

    // 789 obf: bootstrap.bho._cjs
    static method_946(): number {
        return field_4799;
    }

    // 789 obf: bootstrap.bho._guz
    static method_947(): void {
        field_4801 = false;
    }

    // 789 obf: bootstrap.bho._gva
    static method_948(): boolean {
        return !field_4800;
    }

    // 789 obf: bootstrap.bho._gvb
    static method_949(): string {
        return field_4802;
    }

    // 789 obf: bootstrap.bho._gvd
    static readonly field_1029: number = field_1029;

    // 789 obf: bootstrap.bho._gve
    static readonly field_1030: number = 1e3 / field_1029;

    // 789 obf: bootstrap.bho._gvg
    static method_950(): number {
        return field_4812;
    }

    // 789 obf: bootstrap.bho._gvi
    static method_951(): number {
        return field_4814;
    }

    // 789 obf: bootstrap.bho._gvj
    static method_952(): void {
        field_4816 = !field_4816;
    }

    // 789 obf: bootstrap.bho._gvk
    static method_953(): boolean {
        return field_4816;
    }

    // 789 obf: bootstrap.bho._gvl
    static method_954(): number {
        return field_4820;
    }

    // 789 obf: bootstrap.bho._gvn
    static method_955(arg0: boolean): undefined {
        if (!field_4816) {
            return;
        }
        field_4822 = false;
        if (arg0) {
            field_4820 = 0;
        }
        method_4310();
    }

    // 789 obf: bootstrap.bho._gvp
    static method_956(): number | undefined {
        if (field_4796 === undefined) {
            method_4324();
        }
        return field_4796;
    }

    // 789 obf: bootstrap.bho._gvr
    static method_957(): number | undefined {
        if (field_4797 === undefined) {
            method_4324();
        }
        return field_4797;
    }

    // 789 obf: bootstrap.bho._gvt
    static method_958(): number | undefined {
        if (field_4821 === undefined) {
            method_4324();
        }
        return field_4821;
    }

    // 789 obf: bootstrap.bho._gvu
    static method_959(): number {
        return field_4825;
    }

    // 789 obf: bootstrap.bho._gvv
    static method_960(): number {
        return field_4826;
    }

    // 789 obf: bootstrap.bho._gvw
    static method_961(): unknown {
        return field_4833;
    }

    // 789 obf: bootstrap.bho._gvx
    static method_962(): {
        method_834: () => number;
        method_836: () => string;
        method_838: () => unknown;
        method_842: () => unknown;
        method_846: () => unknown;
        method_850: () => boolean;
    } {
        return field_4834;
    }

    // 789 obf: bootstrap.bho._bi
    // 789 obf: bootstrap.bho.aa
    static method_27(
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
        field_4798 = arg0;
        field_4799 = arg1;
        method_4316 = arg2;
        method_4317 = arg3;
        method_4318 = arg4;
        method_4319 = arg5;
        method_4320 = arg6 as (arg0: {
            // 789 obf: bootstrap.stack
            stack: unknown;
        }) => unknown;
        method_4321 = arg10 as (arg0: {
            method_834: () => unknown;
            method_836: () => unknown;
            method_838: () => unknown;
            method_842: () => unknown;
            method_846: () => unknown;
            method_850: () => unknown;
        }) => unknown;
        field_4802 = arg7;
        field_4803 = arg8;
        window.focus();
        window.onunload = method_4315;
        {
            (
                DebugMonitor.method_731 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_731
            )((arg0): void => {
                field_4827 = arg0.getElementById('gamelps') as {
                    // 789 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4828 = arg0.getElementById('gamefps') as {
                    // 789 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4829 = arg0.getElementById('gameft') as {
                    // 789 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4321 !== undefined) {
                method_4321(field_4834);
            }
            const var1 = {
                fileSystemQuota: field_4834.method_834(),
                webSocketsOnWebWorkers: field_4834.method_836()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (
                        arg0: { fileSystemQuota: number; webSocketsOnWebWorkers: string },
                        arg1: (arg0: unknown) => void
                    ) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4833 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4834.method_838() !== undefined) {
                    const var2 = GameShell.method_961();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4834.method_838() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('650 ');
                }
                (
                    LocalStoragePath.method_27 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_27 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_27)
                )(field_4834.method_842(), field_4834.method_846());
                if (field_4834.method_850()) {
                    class_128.method_27();
                    Keyboard.method_27(undefined, true, arg9);
                    Mouse.method_27(field_4802);
                }
                try {
                    const var4 = method_4316(field_4798, field_4799, field_4802, field_4803);
                    if (!var4) {
                        field_4801 = false;
                    }
                } catch ($ex) {
                    method_4314(
                        $ex as {
                            // 789 obf: bootstrap.stack
                            stack: unknown;
                        }
                    );
                }
                if (!field_4801) {
                    if (var1 === undefined) {
                        method_4315();
                    } else {
                        var1(method_4315);
                    }
                } else {
                    method_4311();
                }
            });
        } catch ($ex) {
            method_4314(
                $ex as {
                    // 789 obf: bootstrap.stack
                    stack: unknown;
                }
            );
        }
    }

    // 789 obf: bootstrap.bho._gwd
    static readonly method_963: (arg0: number) => void = method_4327;
}

// 789 obf: bootstrap.bho.Z
method_4313 = (arg0: boolean): void => {
    clearInterval(field_4830 as number | undefined);
    method_4323.call(window, field_4832 as number);
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4811 || arg0) {
        field_4810 = var1;
        field_4815 = 0;
        field_4824 = 0;
    }
    field_4811 = arg0;
    if (field_4808 < var2) {
        field_4812 = field_4813;
        field_4813 = 0;
        field_4808 = var1;
        {
            if (field_4827 !== null) {
                field_4827.textContent = field_4812;
            }
        }
    }
    if (field_4809 < var2 && field_4810 < var2) {
        method_4327(var1);
        if (field_4822) {
            field_4818[field_4819++] = field_4814;
            if (field_4819 === field_4817) {
                field_4819 = 0;
            }
            if (field_4820 < field_4817) {
                field_4820++;
            }
        } else {
            field_4822 = true;
        }
        {
            if (field_4828 !== null) {
                field_4828.textContent = field_4814;
            }
            if (field_4829 !== null) {
                field_4829.textContent = field_4823 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4806) / GameShell.field_1029) - field_4807;
    if (var3 > 100) {
        field_4807 = Math.floor((var1 - field_4806) / GameShell.field_1029) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            class_128.method_138();
            method_4317();
            field_4813++;
            field_4807++;
        }
    } catch ($ex) {
        method_4314(
            $ex as {
                // 789 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    try {
        method_4318();
    } catch ($ex_2) {
        method_4314(
            $ex_2 as {
                // 789 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    field_4815++;
    field_4826++;
    const var4 = Date.now() - var1;
    field_4824 += var4;
    field_4825 += var4;
    if (!field_4801) {
        method_4315();
    } else {
        field_4830 = setInterval(method_4312, field_4831);
        field_4832 = method_4322.call(window, method_4326);
    }
};

// 789 obf: bootstrap.bho.ae
method_4314 = (arg0): void => {
    method_4328(arg0);
    field_4801 = false;
    if (method_4320 !== undefined) {
        method_4320(arg0);
    }
};

// 789 obf: bootstrap.bho.S
const method_4328 = (arg0: {
    // 789 obf: bootstrap.stack
    stack: unknown;
}): void => {
    const var1 = document.getElementById(field_4802);
    const var2 = document.getElementById(field_4803);
    if (var2 !== null) {
        var1!.removeChild(var2);
    }
    field_4800 = true;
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

// 789 obf: bootstrap.bho.B
method_4315 = (): void => {
    if (field_4834.method_850()) {
        Mouse.resetPool();
    }
    window.onunload = null;
    if (method_4319 !== undefined) {
        method_4319();
    }
};
