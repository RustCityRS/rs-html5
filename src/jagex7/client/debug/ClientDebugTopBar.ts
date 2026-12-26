import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientParameters } from '../ClientParameters';

// 855 obf: bootstrap.ba.i
let method_5362: () => void;
// 855 obf: bootstrap.ba.q
let method_5363: (arg0: string) => void;
// 855 obf: bootstrap.ba.c
let method_5364: () => void;
// 855 obf: bootstrap.ba.t
let method_5365: () => void;
// 855 obf: bootstrap.ba.g
let method_5366: () => void;
// 855 obf: bootstrap.ba.z
let method_5367: () => void;

// Candidate method: _bg = init

// 855 obf: bootstrap.ba.n
let field_6930: unknown;
// 855 obf: bootstrap.ba.a
let field_6931: unknown;
// 855 obf: bootstrap.ba.j
let field_6932 = false;

// 855 obf: bootstrap.ba.A
const field_6933 = {
    // 855 obf: bootstrap.ba._vxm
    field_4149: {
        field_4146: 'tab_profiling',
        field_4145: 'topBarProfilingLink'
    },
    // 855 obf: bootstrap.ba._vxq
    field_4150: {
        field_4146: 'tab_cs_errors',
        field_4145: 'topbarCSErrorsLink'
    },
    // 855 obf: bootstrap.ba._vxs
    field_4151: {
        field_4146: 'tab_cs_profiling',
        field_4145: 'topbarCSProfilingLink'
    },
    // 855 obf: bootstrap.ba._vxt
    field_4152: {
        field_4146: 'tab_cs_debug',
        field_4145: 'topbarCSDebugLink'
    },
    // 855 obf: bootstrap.ba._vxv
    field_4153: {
        field_4146: 'tab_audio_debug',
        field_4145: 'topbarAudioDebugLink'
    },
    // 855 obf: bootstrap.ba._vxw
    field_4154: {
        field_4146: 'tab_misc_debug',
        field_4145: 'topbarMiscDebugLink'
    }
};
// 855 obf: bootstrap.ba.x
let field_6934 = field_6933.field_4149;

// 855 obf: bootstrap.ba.o
const method_5368 = (): void => {
    for (const var1 in field_6933) {
        method_5369(
            (
                field_6933 as typeof field_6933 &
                    Record<
                        string,
                        {
                            // 855 obf: bootstrap._vxp
                            field_4145: unknown;
                            // 855 obf: bootstrap._vxo
                            field_4146: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_5362;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_5363('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_5364();
        method_5363('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_5365();
        method_5363('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_5366();
        method_5363('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1662();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1665();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1670();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_5367;
};

// 855 obf: bootstrap.ba.e
const method_5369 = (arg0: {
    // 855 obf: bootstrap._vxp
    field_4145: unknown;
    // 855 obf: bootstrap._vxo
    field_4146: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_4145).onclick =
        (): void => {
            method_5370(arg0);
        };
};

// 855 obf: bootstrap.ba.r
const method_5370 = (arg0: {
    // 855 obf: bootstrap._vxo
    field_4146: unknown;
}): void => {
    method_5371();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_4146
    ).style.display = 'block';
    field_6934 = arg0 as { field_4146: string; field_4145: string };
};

// 855 obf: bootstrap.ba.u
const method_5371 = (): void => {
    for (const var1 in field_6933) {
        const var2 = (field_6933 as typeof field_6933 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_4146: unknown }).field_4146
        ).style.display = 'none';
    }
};

// 855 obf: bootstrap.ba.B
const field_6935 = new Array<{ method_14: string; field_4155: unknown; opcode: unknown; field_4156: unknown; field_4157: unknown }>(0);

// 855 obf: bootstrap.ba.v
let field_6936 = false;

// 855 obf: bootstrap.ba.m
let field_6937:
    | { field_4158: number; field_4159: number; field_4147: number; field_30: number; field_4155: unknown; field_4160: number }[]
    | undefined = undefined;
// 855 obf: bootstrap.ba.k
let field_6938: { field_4148: number; field_2394: string }[] | undefined = undefined;
// 855 obf: bootstrap.ba.b
const field_6939 = new Array<{ method_14: string; field_4155: unknown; field_4160: number; field_4161: number }>(0);

// 855 obf: bootstrap.ba.i
method_5362 = (): void => {
    if (field_6936) {
        method_5373();
    } else {
        method_5372();
    }
};

// 855 obf: bootstrap.ba.C
const method_5372 = (): void => {
    field_6937 = new Array<{
        field_4158: number;
        field_4159: number;
        field_4147: number;
        field_30: number;
        field_4155: unknown;
        field_4160: number;
    }>(5e3);
    field_6938 = new Array<{ field_4148: number; field_2394: string }>(ClientScriptOpCode.field_2757 + 1);
    field_6936 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 855 obf: bootstrap.ba.d
const method_5373 = (): void => {
    field_6937 = undefined;
    field_6938 = undefined;
    field_6936 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 855 obf: bootstrap.ba.q
method_5363 = (arg0: string): void => {
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { display: string } } }).getElementById(
        'tab_cs_profiling_recentdiv'
    ).style.display = 'none';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { display: string } } }).getElementById(
        'tab_cs_profiling_mostrundiv'
    ).style.display = 'none';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { display: string } } }).getElementById(
        'tab_cs_profiling_mostcostlydiv'
    ).style.display = 'none';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { display: string } } }).getElementById(
        'tab_cs_profiling_mostopsdiv'
    ).style.display = 'none';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { display: string } } }).getElementById(arg0).style.display =
        'block';
};

// 855 obf: bootstrap.ba.c
method_5364 = () => {
    if (!field_6936) {
        return;
    }
    const var1 = field_6937!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 855 obf: bootstrap._vym
                field_4147: number;
            },
            arg1?: {
                // 855 obf: bootstrap._vym
                field_4147: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_4147 - arg0.field_4147;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostruntable');
    if (var2 !== null) {
        let var3 =
            "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Trigger</td><td>Trigger starts</td><td>Trigger pauses</td><td>Trigger finishes</td><td>Total time</td><td>Average time</td></tr>";
        for (let var4 = 0; var4 < 100; var4++) {
            if (var1[var4] === undefined) {
                break;
            }
            var3 += '<tr>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4155 + '(' + var1[var4].field_4160 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4158 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4159 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_4147 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_4147) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 855 obf: bootstrap.ba.t
method_5365 = () => {
    if (!field_6936) {
        return;
    }
    const var1 = field_6937!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 855 obf: bootstrap._nix
                field_30: number;
            },
            arg1?: {
                // 855 obf: bootstrap._nix
                field_30: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_30 - arg0.field_30;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
        'tab_cs_profiling_mostcostlytable'
    );
    if (var2 !== null) {
        let var3 =
            "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Trigger</td><td>Trigger starts</td><td>Trigger pauses</td><td>Trigger finishes</td><td>Total time</td><td>Average time</td></tr>";
        for (let var4 = 0; var4 < 100; var4++) {
            if (var1[var4] === undefined) {
                break;
            }
            var3 += '<tr>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4155 + '(' + var1[var4].field_4160 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4158 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4159 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4147 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_4147) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 855 obf: bootstrap.ba.g
method_5366 = () => {
    if (!field_6936) {
        return;
    }
    const var1 = field_6938!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 855 obf: bootstrap._vyv
                field_4148: number;
            },
            arg1?: {
                // 855 obf: bootstrap._vyv
                field_4148: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_4148 - arg0.field_4148;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2394 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4148 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 855 obf: bootstrap.ba.h
let field_6940 = false;

// 855 obf: bootstrap.ba.z
method_5367 = (): void => {
    if (field_6940) {
        method_5375();
    } else {
        method_5374();
    }
};

// 855 obf: bootstrap.ba.y
const method_5374 = (): void => {
    field_6940 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 855 obf: bootstrap.ba.D
const method_5375 = (): void => {
    field_6940 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 855 obf: bootstrap.ba.s
// 855 obf: bootstrap.ba
export class ClientDebugTopBar {
    private constructor() {}

    // 855 obf: bootstrap.ba.isOpen
    static isOpen(): boolean {
        return field_6932;
    }

    // 855 obf: bootstrap.ba._bg
    static method_1(arg0: unknown): void {
        field_6930 = arg0;
        field_6931 = LocalStoragePath.method_250('debugwindow');
        {
            DebugMonitor.method_251({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (ClientParameters.field_4124 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_451: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_255((): void => {
                if (DebugMonitor.isOpen()) {
                    field_6932 = true;
                    method_5368();
                }
            });
            DebugMonitor.method_254(field_6931 as number);
        }
    }

    // 855 obf: bootstrap.ba._vxz
    static method_3977(): void {
        field_6932 = true;
        DebugMonitor.open();
    }

    // 855 obf: bootstrap.ba._vya
    static method_3976(): void {
        field_6932 = false;
        DebugMonitor.close();
    }

    // 855 obf: bootstrap.ba._rw
    static method_124(): undefined {
        if (!field_6932) {
            return;
        }
    }

    // 855 obf: bootstrap.ba._iu
    static mainDraw(): void {}

    // 855 obf: bootstrap.ba._cra
    static method_4004(): void {
        if (field_6931 !== undefined) {
            DebugMonitor.method_253(field_6931 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 855 obf: bootstrap.ba._vyb
    static method_4005(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_6932) {
            return;
        }
        field_6935.push({
            method_14: TimeFormatter.method_3693(Date.now()),
            field_4155: arg0,
            opcode: arg1,
            field_4156: arg2,
            field_4157: arg3
        });
        if (field_6935.length > 10) {
            field_6935.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_6935.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6935[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6935[var3].field_4155 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6935[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6935[var3].field_4156 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6935[var3].field_4157 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 855 obf: bootstrap.ba._vyg
    static method_3849(): boolean {
        return field_6936;
    }

    // 855 obf: bootstrap.ba._vyh
    static method_3850(arg0: number, arg1: unknown): undefined {
        if (!field_6932) {
            return;
        }
        if (field_6937![arg0] === undefined) {
            field_6937![arg0] = {
                field_4155: arg1,
                field_4160: arg0,
                field_4158: 0,
                field_4159: 0,
                field_4147: 0,
                field_30: 0
            };
        }
        field_6937![arg0].field_4158++;
    }

    // 855 obf: bootstrap.ba._vyo
    static method_3853(arg0: number): undefined {
        if (!field_6932) {
            return;
        }
        if (field_6937![arg0] === undefined) {
            return;
        }
        field_6937![arg0].field_4159++;
    }

    // 855 obf: bootstrap.ba._vyq
    static method_3851(arg0: number, arg1: number): undefined {
        if (!field_6932) {
            return;
        }
        if (field_6937![arg0] === undefined) {
            return;
        }
        field_6937![arg0].field_4147++;
        field_6937![arg0].field_30 += arg1;
        field_6939.push({
            method_14: TimeFormatter.method_3693(Date.now()),
            field_4155: field_6937![arg0].field_4155,
            field_4160: arg0,
            field_4161: arg1
        });
        if (field_6939.length > 50) {
            field_6939.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_6939.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6939[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6939[var3].field_4155 + '(' + field_6939[var3].field_4160 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6939[var3].field_4161 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 855 obf: bootstrap.ba._vyu
    static method_3852(arg0: number): undefined {
        if (!field_6932) {
            return;
        }
        if (field_6938![arg0] === undefined) {
            field_6938![arg0] = {
                field_2394: ClientScriptOpCode.field_2686[arg0],
                field_4148: 0
            };
        }
        field_6938![arg0].field_4148++;
    }

    // 855 obf: bootstrap.ba._vyx
    static method_3861(): boolean {
        return field_6940;
    }

    // 855 obf: bootstrap.ba._vyy
    static method_3862(arg0: unknown[]): undefined {
        if (!field_6932 || !field_6940) {
            return;
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_misc_debug_table');
        let var2 = '';
        for (let var3 = 0; var3 < arg0.length; var3++) {
            var2 += "<tr><td style='background-color:#333333;padding-bottom:5px;'>" + arg0[var3] + '</td></tr>';
        }
        (var1 as { innerHTML: string }).innerHTML = var2;
    }
}
