import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_157 } from '../../unidentified/class_157';

// 783 obf: bootstrap.rm.h
let method_5053: () => void;
// 783 obf: bootstrap.rm.n
let method_5054: (arg0: string) => void;
// 783 obf: bootstrap.rm.c
let method_5055: () => void;
// 783 obf: bootstrap.rm.s
let method_5056: () => void;
// 783 obf: bootstrap.rm.f
let method_5057: () => void;
// 783 obf: bootstrap.rm.y
let method_5058: () => void;

// Candidate method: _bg = init

// 783 obf: bootstrap.rm.o
let field_6437: unknown;
// 783 obf: bootstrap.rm.a
let field_6438: unknown;
// 783 obf: bootstrap.rm.i
let field_6439 = false;

// 783 obf: bootstrap.rm.z
const field_6440 = {
    // 783 obf: bootstrap.rm._ujs
    field_3959: {
        field_3956: 'tab_profiling',
        field_3955: 'topBarProfilingLink'
    },
    // 783 obf: bootstrap.rm._ujx
    field_3960: {
        field_3956: 'tab_cs_errors',
        field_3955: 'topbarCSErrorsLink'
    },
    // 783 obf: bootstrap.rm._ujy
    field_3961: {
        field_3956: 'tab_cs_profiling',
        field_3955: 'topbarCSProfilingLink'
    },
    // 783 obf: bootstrap.rm._ujz
    field_3962: {
        field_3956: 'tab_cs_debug',
        field_3955: 'topbarCSDebugLink'
    },
    // 783 obf: bootstrap.rm._uka
    field_3963: {
        field_3956: 'tab_audio_debug',
        field_3955: 'topbarAudioDebugLink'
    },
    // 783 obf: bootstrap.rm._ukb
    field_3964: {
        field_3956: 'tab_misc_debug',
        field_3955: 'topbarMiscDebugLink'
    }
};
// 783 obf: bootstrap.rm.v
let field_6441 = field_6440.field_3959;

// 783 obf: bootstrap.rm.m
const method_5059 = (): void => {
    for (const var1 in field_6440) {
        method_5060(
            (
                field_6440 as typeof field_6440 &
                    Record<
                        string,
                        {
                            // 783 obf: bootstrap._ujv
                            field_3955: unknown;
                            // 783 obf: bootstrap._ujt
                            field_3956: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_5053;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_5054('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_5055();
        method_5054('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_5056();
        method_5054('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_5057();
        method_5054('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1602();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1605();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1610();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_5058;
};

// 783 obf: bootstrap.rm.e
const method_5060 = (arg0: {
    // 783 obf: bootstrap._ujv
    field_3955: unknown;
    // 783 obf: bootstrap._ujt
    field_3956: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_3955).onclick =
        (): void => {
            method_5061(arg0);
        };
};

// 783 obf: bootstrap.rm.q
const method_5061 = (arg0: {
    // 783 obf: bootstrap._ujt
    field_3956: unknown;
}): void => {
    method_5062();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_3956
    ).style.display = 'block';
    field_6441 = arg0 as { field_3956: string; field_3955: string };
};

// 783 obf: bootstrap.rm.t
const method_5062 = (): void => {
    for (const var1 in field_6440) {
        const var2 = (field_6440 as typeof field_6440 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_3956: unknown }).field_3956
        ).style.display = 'none';
    }
};

// 783 obf: bootstrap.rm.A
const field_6442 = new Array<{ method_14: string; field_3965: unknown; opcode: unknown; field_3966: unknown; field_3967: unknown }>(0);

// 783 obf: bootstrap.rm.u
let field_6443 = false;

// 783 obf: bootstrap.rm.k
let field_6444:
    | { field_3968: number; field_3969: number; field_3957: number; field_30: number; field_3965: unknown; field_3970: number }[]
    | undefined = undefined;
// 783 obf: bootstrap.rm.j
let field_6445: { field_3958: number; field_195: string }[] | undefined = undefined;
// 783 obf: bootstrap.rm.b
const field_6446 = new Array<{ method_14: string; field_3965: unknown; field_3970: number; field_3971: number }>(0);

// 783 obf: bootstrap.rm.h
method_5053 = (): void => {
    if (field_6443) {
        method_5064();
    } else {
        method_5063();
    }
};

// 783 obf: bootstrap.rm.B
const method_5063 = (): void => {
    field_6444 = new Array<{
        field_3968: number;
        field_3969: number;
        field_3957: number;
        field_30: number;
        field_3965: unknown;
        field_3970: number;
    }>(5e3);
    field_6445 = new Array<{ field_3958: number; field_195: string }>(ClientScriptOpCode.field_819 + 1);
    field_6443 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 783 obf: bootstrap.rm.d
const method_5064 = (): void => {
    field_6444 = undefined;
    field_6445 = undefined;
    field_6443 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 783 obf: bootstrap.rm.n
method_5054 = (arg0: string): void => {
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

// 783 obf: bootstrap.rm.c
method_5055 = () => {
    if (!field_6443) {
        return;
    }
    const var1 = field_6444!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 783 obf: bootstrap._uku
                field_3957: number;
            },
            arg1?: {
                // 783 obf: bootstrap._uku
                field_3957: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3957 - arg0.field_3957;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3965 + '(' + var1[var4].field_3970 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3968 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3969 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_3957 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_3957) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 783 obf: bootstrap.rm.s
method_5056 = () => {
    if (!field_6443) {
        return;
    }
    const var1 = field_6444!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 783 obf: bootstrap._mon
                field_30: number;
            },
            arg1?: {
                // 783 obf: bootstrap._mon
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3965 + '(' + var1[var4].field_3970 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3968 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3969 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3957 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_3957) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 783 obf: bootstrap.rm.f
method_5057 = () => {
    if (!field_6443) {
        return;
    }
    const var1 = field_6445!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 783 obf: bootstrap._ulb
                field_3958: number;
            },
            arg1?: {
                // 783 obf: bootstrap._ulb
                field_3958: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3958 - arg0.field_3958;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_195 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3958 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 783 obf: bootstrap.rm.g
let field_6447 = false;

// 783 obf: bootstrap.rm.y
method_5058 = (): void => {
    if (field_6447) {
        method_5066();
    } else {
        method_5065();
    }
};

// 783 obf: bootstrap.rm.x
const method_5065 = (): void => {
    field_6447 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 783 obf: bootstrap.rm.C
const method_5066 = (): void => {
    field_6447 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 783 obf: bootstrap.rm.r
// 783 obf: bootstrap.rm
export class ClientDebugTopBar {
    private constructor() {}

    // 783 obf: bootstrap.rm.isOpen
    static isOpen(): boolean {
        return field_6439;
    }

    // 783 obf: bootstrap.rm._bg
    static method_1(arg0: unknown): void {
        field_6437 = arg0;
        field_6438 = LocalStoragePath.method_340('debugwindow');
        {
            DebugMonitor.method_341({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (class_157.field_3376 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_521: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_345((): void => {
                if (DebugMonitor.isOpen()) {
                    field_6439 = true;
                    method_5059();
                }
            });
            DebugMonitor.method_344(field_6438 as number);
        }
    }

    // 783 obf: bootstrap.rm._ukf
    static method_2256(): void {
        field_6439 = true;
        DebugMonitor.open();
    }

    // 783 obf: bootstrap.rm._ukg
    static method_2255(): void {
        field_6439 = false;
        DebugMonitor.close();
    }

    // 783 obf: bootstrap.rm._rq
    static method_698(): undefined {
        if (!field_6439) {
            return;
        }
    }

    // 783 obf: bootstrap.rm._io
    static mainDraw(): void {}

    // 783 obf: bootstrap.rm._cpz
    static method_3798(): void {
        if (field_6438 !== undefined) {
            DebugMonitor.method_343(field_6438 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 783 obf: bootstrap.rm._uki
    static method_3799(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_6439) {
            return;
        }
        field_6442.push({
            method_14: TimeFormatter.method_3028(Date.now()),
            field_3965: arg0,
            opcode: arg1,
            field_3966: arg2,
            field_3967: arg3
        });
        if (field_6442.length > 10) {
            field_6442.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_6442.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6442[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6442[var3].field_3965 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6442[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6442[var3].field_3966 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6442[var3].field_3967 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 783 obf: bootstrap.rm._uko
    static method_3800(): boolean {
        return field_6443;
    }

    // 783 obf: bootstrap.rm._ukq
    static method_3801(arg0: number, arg1: unknown): undefined {
        if (!field_6439) {
            return;
        }
        if (field_6444![arg0] === undefined) {
            field_6444![arg0] = {
                field_3965: arg1,
                field_3970: arg0,
                field_3968: 0,
                field_3969: 0,
                field_3957: 0,
                field_30: 0
            };
        }
        field_6444![arg0].field_3968++;
    }

    // 783 obf: bootstrap.rm._ukw
    static method_3802(arg0: number): undefined {
        if (!field_6439) {
            return;
        }
        if (field_6444![arg0] === undefined) {
            return;
        }
        field_6444![arg0].field_3969++;
    }

    // 783 obf: bootstrap.rm._ukx
    static method_3803(arg0: number, arg1: number): undefined {
        if (!field_6439) {
            return;
        }
        if (field_6444![arg0] === undefined) {
            return;
        }
        field_6444![arg0].field_3957++;
        field_6444![arg0].field_30 += arg1;
        field_6446.push({
            method_14: TimeFormatter.method_3028(Date.now()),
            field_3965: field_6444![arg0].field_3965,
            field_3970: arg0,
            field_3971: arg1
        });
        if (field_6446.length > 50) {
            field_6446.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_6446.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6446[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6446[var3].field_3965 + '(' + field_6446[var3].field_3970 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6446[var3].field_3971 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 783 obf: bootstrap.rm._ukz
    static method_3804(arg0: number): undefined {
        if (!field_6439) {
            return;
        }
        if (field_6445![arg0] === undefined) {
            field_6445![arg0] = {
                field_195: ClientScriptOpCode.field_821[arg0],
                field_3958: 0
            };
        }
        field_6445![arg0].field_3958++;
    }

    // 783 obf: bootstrap.rm._uld
    static method_3400(): boolean {
        return field_6447;
    }

    // 783 obf: bootstrap.rm._ule
    static method_3401(arg0: unknown[]): undefined {
        if (!field_6439 || !field_6447) {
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
