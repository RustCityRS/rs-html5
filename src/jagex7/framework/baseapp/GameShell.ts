import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { class_126 } from '../../unidentified/class_126';
import { class_120 } from '../../unidentified/class_120';

// 780 obf: bootstrap.blj.c
let method_4098: () => void;
// 780 obf: bootstrap.blj.y
let field_4403: number | undefined;
// 780 obf: bootstrap.blj.o
let field_4404: number | undefined;
// 780 obf: bootstrap.blj.K
let method_4099: () => void;
// 780 obf: bootstrap.blj.aa
let method_4100: (arg0: boolean) => void;
// 780 obf: bootstrap.blj.ag
let method_4101: (arg0: {
    // 780 obf: bootstrap.stack
    stack: unknown;
}) => void;
// 780 obf: bootstrap.blj.I
let method_4102: () => void;

// 780 obf: bootstrap.blj.f
let field_4405: number;

// 780 obf: bootstrap.blj.j
let field_4406: number;

// 780 obf: bootstrap.blj.ad
let field_4407 = false;
// 780 obf: bootstrap.blj.u
let field_4408 = true;

// 780 obf: bootstrap.blj.J
let method_4103: (arg0: number, arg1: number, arg2: string, arg3: string) => unknown;
// 780 obf: bootstrap.blj.h
let method_4104: () => unknown;
// 780 obf: bootstrap.blj.F
let method_4105: () => unknown;
// 780 obf: bootstrap.blj.m
let method_4106: () => unknown;
// 780 obf: bootstrap.blj.n
let method_4107: (arg0: {
    // 780 obf: bootstrap.stack
    stack: unknown;
}) => unknown;
// 780 obf: bootstrap.blj.k
let method_4108: (arg0: class_126) => unknown;
// 780 obf: bootstrap.blj.W
let field_4409: string;

// 780 obf: bootstrap.blj.A
let field_4411: string;
// 780 obf: bootstrap.blj.x
const method_4109 = BrowserRuntime.method_17(window, 'requestAnimationFrame');
// 780 obf: bootstrap.blj.G
const method_4110 = BrowserRuntime.method_17(window, 'cancelAnimationFrame');
// 780 obf: bootstrap.blj.g
const field_4412 = 20;

// 780 obf: bootstrap.blj.v
let field_4413: unknown;
// 780 obf: bootstrap.blj.C
let field_4414: number;
// 780 obf: bootstrap.blj.Z
let field_4415 = 0;
// 780 obf: bootstrap.blj.M
let field_4416: number;
// 780 obf: bootstrap.blj.O
let field_4417: number;
// 780 obf: bootstrap.blj.a
let field_4418: number;
// 780 obf: bootstrap.blj.U
let field_4419: boolean;

// 780 obf: bootstrap.blj.S
const method_4115 = (arg0: number): void => {
    const var1 = arg0 - field_4417;
    if (var1 > 0) {
        method_4098();
        field_4422 = (field_4423 / var1) * 1e3;
        if (field_4423 > 0) {
            field_4431 = Math.floor(field_4432 / field_4423);
        } else {
            field_4431 = 99999;
        }
        field_4423 = 0;
        field_4432 = 0;
        field_4417 = arg0;
    }
};

// 780 obf: bootstrap.blj.T
// 780 obf: bootstrap.blj
export class GameShell {
    private constructor() {}

    // 780 obf: bootstrap.blj._cjh
    static method_453(): number {
        return field_4405;
    }

    // 780 obf: bootstrap.blj._cjj
    static method_454(): number {
        return field_4406;
    }

    // 780 obf: bootstrap.blj._gsx
    static method_455(): void {
        field_4408 = false;
    }

    // 780 obf: bootstrap.blj._gsy
    static method_456(): boolean {
        return !field_4407;
    }

    // 780 obf: bootstrap.blj._gsz
    static method_457(): string {
        return field_4409;
    }

    // 780 obf: bootstrap.blj._gtb
    static readonly field_698: number = 1e3 / field_4412;

    // 780 obf: bootstrap.blj._gtf
    static method_458(): number {
        return field_4420;
    }

    // 780 obf: bootstrap.blj._gth
    static method_459(): number {
        return field_4422;
    }

    // 780 obf: bootstrap.blj._gtj
    static method_460(): void {
        field_4424 = !field_4424;
    }

    // 780 obf: bootstrap.blj._gtl
    static method_461(): boolean {
        return field_4424;
    }

    // 780 obf: bootstrap.blj._gtm
    static method_462(): number {
        return field_4428;
    }

    // 780 obf: bootstrap.blj._gto
    static method_463(arg0: boolean): undefined {
        if (!field_4424) {
            return;
        }
        field_4430 = false;
        if (arg0) {
            field_4428 = 0;
        }
        method_4098();
    }

    // 780 obf: bootstrap.blj._gtp
    static method_464(): number | undefined {
        if (field_4403 === undefined) {
            method_4111();
        }
        return field_4403;
    }

    // 780 obf: bootstrap.blj._gtq
    static method_465(): number | undefined {
        if (field_4404 === undefined) {
            method_4111();
        }
        return field_4404;
    }

    // 780 obf: bootstrap.blj._gts
    static method_466(): number | undefined {
        if (field_4429 === undefined) {
            method_4111();
        }
        return field_4429;
    }

    // 780 obf: bootstrap.blj._gtu
    static method_467(): number {
        return field_4433;
    }

    // 780 obf: bootstrap.blj._gtv
    static method_468(): number {
        return field_4434;
    }

    // 780 obf: bootstrap.blj._gtx
    static method_469(): unknown {
        return field_4441;
    }

    // 780 obf: bootstrap.blj._gtz
    static method_470(): {
        method_406: () => number;
        method_408: () => string;
        method_410: () => unknown;
        method_414: () => unknown;
        method_418: () => unknown;
    } {
        return field_4442;
    }

    // 780 obf: bootstrap.blj._bi
    // 780 obf: bootstrap.blj.ab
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
        arg10: unknown
    ): void {
        field_4405 = arg0;
        field_4406 = arg1;
        method_4103 = arg2;
        method_4104 = arg3;
        method_4105 = arg4;
        method_4106 = arg5;
        method_4107 = arg6 as (arg0: {
            // 780 obf: bootstrap.stack
            stack: unknown;
        }) => unknown;
        method_4108 = arg10 as (arg0: {
            method_406: () => unknown;
            method_408: () => unknown;
            method_410: () => unknown;
            method_414: () => unknown;
            method_418: () => unknown;
        }) => unknown;
        field_4409 = arg7;
        field_4411 = arg8;
        window.focus();
        window.onunload = method_4102;
        {
            (
                DebugMonitor.method_448 as ((
                    arg0: (arg0: { getElementById: (arg0: string) => { textContent: number } | { textContent: string } }) => void
                ) => void) &
                    typeof DebugMonitor.method_448
            )((arg0): void => {
                field_4435 = arg0.getElementById('gamelps') as {
                    // 780 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4436 = arg0.getElementById('gamefps') as {
                    // 780 obf: bootstrap.textContent
                    textContent: number;
                };
                field_4437 = arg0.getElementById('gameft') as {
                    // 780 obf: bootstrap.textContent
                    textContent: string;
                };
            });
        }
        try {
            if (method_4108 !== undefined) {
                method_4108(field_4442);
            }
            const var1 = {
                fileSystemQuota: field_4442.method_406(),
                webSocketsOnWebWorkers: field_4442.method_408()
            };
            (
                WebGLSupportQuery as typeof WebGLSupportQuery & {
                    testFeatureSet: (
                        arg0: { fileSystemQuota: number; webSocketsOnWebWorkers: string },
                        arg1: (arg0: unknown) => void
                    ) => void;
                }
            ).testFeatureSet(var1, (arg0: unknown): void => {
                field_4441 = arg0;
                let var1: ((arg0: () => void) => unknown) | undefined = undefined;
                if (field_4442.method_410() !== undefined) {
                    const var2 = GameShell.method_469();
                    (var2 as { supportedBrowser: boolean }).supportedBrowser = true;
                    const var3 = JSON.stringify(var2);
                    var1 = HTTPRequest.get(field_4442.method_410() + encodeURIComponent(var3));
                }
                if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isTypedArraysSupported: () => unknown }).isTypedArraysSupported()) {
                    throw new Error('836 ');
                }
                (
                    LocalStoragePath.method_7 as ((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_7 as ((
                        arg0: unknown,
                        arg1: unknown
                    ) => void) &
                        (((arg0: undefined, arg1: undefined) => void) & typeof LocalStoragePath.method_7)
                )(field_4442.method_414(), field_4442.method_418());
                class_120.method_7();
                Keyboard.method_7(undefined, true, arg9);
                Mouse.method_7(field_4409);
                try {
                    const var4 = method_4103(field_4405, field_4406, field_4409, field_4411);
                    if (!var4) {
                        field_4408 = false;
                    }
                } catch ($ex) {
                    method_4101(
                        $ex as {
                            // 780 obf: bootstrap.stack
                            stack: unknown;
                        }
                    );
                }
                if (!field_4408) {
                    if (var1 === undefined) {
                        method_4102();
                    } else {
                        var1(method_4102);
                    }
                } else {
                    method_4099();
                }
            });
        } catch ($ex) {
            method_4101(
                $ex as {
                    // 780 obf: bootstrap.stack
                    stack: unknown;
                }
            );
        }
    }

    // 780 obf: bootstrap.blj._guf
    static readonly method_471: (arg0: number) => void = method_4115;
}

// 780 obf: bootstrap.blj.X
let field_4420 = 0;
let field_4421 = 0;

// 780 obf: bootstrap.blj.af
let field_4422 = 0;
let field_4423 = 0;

// 780 obf: bootstrap.blj.Y
let field_4424 = true;

// 780 obf: bootstrap.blj.P
const field_4425 = 30;
// 780 obf: bootstrap.blj.p
const field_4426 = new Array<number>(field_4425);
// 780 obf: bootstrap.blj.b
let field_4427 = 0;
// 780 obf: bootstrap.blj.N
let field_4428 = 0;

// 780 obf: bootstrap.blj.i
let field_4429: number | undefined;
// 780 obf: bootstrap.blj.e
let field_4430 = true;

// 780 obf: bootstrap.blj.c
method_4098 = (): void => {
    field_4429 = undefined;
    field_4403 = undefined;
    field_4404 = undefined;
};

// 780 obf: bootstrap.blj.t
const method_4111 = () => {
    if (field_4428 === 0) {
        field_4429 = 0;
        field_4404 = 0;
        field_4403 = 0;
        return;
    }
    let var1 = 0;
    let var2 = field_4427 - 1;
    let var3 = 0;
    field_4403 = Number.MAX_VALUE;
    field_4404 = 0;
    while (var1 < field_4428) {
        if (var2 < 0) {
            var2 = field_4425 - 1;
        }
        const var4 = field_4426[var2--];
        var3 += var4;
        if (var4 < field_4403) {
            field_4403 = var4;
        }
        if (var4 > field_4404) {
            field_4404 = var4;
        }
        var1++;
    }
    field_4429 = Math.floor(var3 / field_4428);
    return field_4429;
};

// 780 obf: bootstrap.blj.D
let field_4431 = 0;
let field_4432 = 0;
// 780 obf: bootstrap.blj.ai
let field_4433 = 0;

// 780 obf: bootstrap.blj.q
let field_4434 = 0;

// 780 obf: bootstrap.blj.E
let field_4435: {
    // 780 obf: bootstrap.textContent
    textContent: number;
};
let field_4436: {
    // 780 obf: bootstrap.textContent
    textContent: number;
};
let field_4437: {
    // 780 obf: bootstrap.textContent
    textContent: string;
};
// 780 obf: bootstrap.blj.z
let field_4438: unknown;
// 780 obf: bootstrap.blj.H
const field_4439 = 1e3;
// 780 obf: bootstrap.blj.V
let field_4440: unknown;
// 780 obf: bootstrap.blj.B
let field_4441: unknown = null;

// 780 obf: bootstrap.blj.ac
const field_4442 = new class_126();

// 780 obf: bootstrap.blj.K
method_4099 = (): void => {
    const var1 = Date.now();
    field_4414 = var1;
    field_4416 = var1;
    field_4417 = var1;
    field_4418 = var1 - 1e3;
    field_4438 = setInterval(method_4113, field_4439);
    field_4440 = method_4109.call(window, method_4114);
};

// 780 obf: bootstrap.blj.R
const method_4113 = (): void => {
    method_4100(true);
};

// 780 obf: bootstrap.blj.ae
const method_4114 = (): void => {
    method_4100(false);
};

// 780 obf: bootstrap.blj.aa
method_4100 = (arg0: boolean): void => {
    clearInterval(field_4438 as number | undefined);
    method_4110.call(window, field_4440 as number);
    const var1 = Date.now();
    const var2 = var1 - 1e3;
    if (field_4419 || arg0) {
        field_4418 = var1;
        field_4423 = 0;
        field_4432 = 0;
    }
    field_4419 = arg0;
    if (field_4416 < var2) {
        field_4420 = field_4421;
        field_4421 = 0;
        field_4416 = var1;
        {
            if (field_4435 !== null) {
                field_4435.textContent = field_4420;
            }
        }
    }
    if (field_4417 < var2 && field_4418 < var2) {
        method_4115(var1);
        if (field_4430) {
            field_4426[field_4427++] = field_4422;
            if (field_4427 === field_4425) {
                field_4427 = 0;
            }
            if (field_4428 < field_4425) {
                field_4428++;
            }
        } else {
            field_4430 = true;
        }
        {
            if (field_4436 !== null) {
                field_4436.textContent = field_4422;
            }
            if (field_4437 !== null) {
                field_4437.textContent = field_4431 + 'ms';
            }
        }
    }
    let var3 = Math.floor((var1 - field_4414) / field_4412) - field_4415;
    if (var3 > 100) {
        field_4415 = Math.floor((var1 - field_4414) / field_4412) - 100;
        var3 = 100;
    }
    try {
        for (; var3 > 0; var3--) {
            class_120.method_452();
            method_4104();
            field_4421++;
            field_4415++;
        }
    } catch ($ex) {
        method_4101(
            $ex as {
                // 780 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    try {
        method_4105();
    } catch ($ex_2) {
        method_4101(
            $ex_2 as {
                // 780 obf: bootstrap.stack
                stack: unknown;
            }
        );
    }
    field_4423++;
    field_4434++;
    const var4 = Date.now() - var1;
    field_4432 += var4;
    field_4433 += var4;
    if (!field_4408) {
        method_4102();
    } else {
        field_4438 = setInterval(method_4113, field_4439);
        field_4440 = method_4109.call(window, method_4114);
    }
};

// 780 obf: bootstrap.blj.ag
method_4101 = (arg0): void => {
    method_4116(arg0);
    field_4408 = false;
    if (method_4107 !== undefined) {
        method_4107(arg0);
    }
};

// 780 obf: bootstrap.blj.Q
const method_4116 = (arg0: {
    // 780 obf: bootstrap.stack
    stack: unknown;
}): void => {
    const var1 = document.getElementById(field_4409);
    const var2 = document.getElementById(field_4411);
    if (var2 !== null) {
        var1!.removeChild(var2);
    }
    field_4407 = true;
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

// 780 obf: bootstrap.blj.I
method_4102 = (): void => {
    Mouse.method_258();
    window.onunload = null;
    if (method_4106 !== undefined) {
        method_4106();
    }
};
