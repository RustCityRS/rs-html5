import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_147 } from '../../unidentified/class_147';

// 789 obf: bootstrap.bgt.h
let method_4735: () => void;
// 789 obf: bootstrap.bgt.n
let method_4736: (arg0: string) => void;
// 789 obf: bootstrap.bgt.c
let method_4737: () => void;
// 789 obf: bootstrap.bgt.s
let method_4738: () => void;
// 789 obf: bootstrap.bgt.f
let method_4739: () => void;
// 789 obf: bootstrap.bgt.y
let method_4740: () => void;

// Candidate method: _bi = init

// 789 obf: bootstrap.bgt.o
let field_6016: unknown;
// 789 obf: bootstrap.bgt.a
let field_6017: unknown;
// 789 obf: bootstrap.bgt.i
let field_6018 = false;

// 789 obf: bootstrap.bgt.z
const field_6019 = {
    // 789 obf: bootstrap.bgt._uvr
    field_3464: {
        field_3461: 'tab_profiling',
        field_3460: 'topBarProfilingLink'
    },
    // 789 obf: bootstrap.bgt._uvx
    field_3465: {
        field_3461: 'tab_cs_errors',
        field_3460: 'topbarCSErrorsLink'
    },
    // 789 obf: bootstrap.bgt._uvy
    field_3466: {
        field_3461: 'tab_cs_profiling',
        field_3460: 'topbarCSProfilingLink'
    },
    // 789 obf: bootstrap.bgt._uvz
    field_3467: {
        field_3461: 'tab_cs_debug',
        field_3460: 'topbarCSDebugLink'
    },
    // 789 obf: bootstrap.bgt._uwa
    field_3468: {
        field_3461: 'tab_audio_debug',
        field_3460: 'topbarAudioDebugLink'
    },
    // 789 obf: bootstrap.bgt._uwc
    field_3469: {
        field_3461: 'tab_misc_debug',
        field_3460: 'topbarMiscDebugLink'
    }
};
// 789 obf: bootstrap.bgt.v
let field_6020 = field_6019.field_3464;

// 789 obf: bootstrap.bgt.m
const method_4741 = (): void => {
    for (const var1 in field_6019) {
        method_4742(
            (
                field_6019 as typeof field_6019 &
                    Record<
                        string,
                        {
                            // 789 obf: bootstrap._uvv
                            field_3460: unknown;
                            // 789 obf: bootstrap._uvt
                            field_3461: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_4735;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_4736('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_4737();
        method_4736('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_4738();
        method_4736('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_4739();
        method_4736('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1362();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1365();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1370();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_4740;
};

// 789 obf: bootstrap.bgt.e
const method_4742 = (arg0: {
    // 789 obf: bootstrap._uvv
    field_3460: unknown;
    // 789 obf: bootstrap._uvt
    field_3461: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_3460).onclick =
        (): void => {
            method_4743(arg0);
        };
};

// 789 obf: bootstrap.bgt.q
const method_4743 = (arg0: {
    // 789 obf: bootstrap._uvt
    field_3461: unknown;
}): void => {
    method_4744();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_3461
    ).style.display = 'block';
    field_6020 = arg0 as { field_3461: string; field_3460: string };
};

// 789 obf: bootstrap.bgt.t
const method_4744 = (): void => {
    for (const var1 in field_6019) {
        const var2 = (field_6019 as typeof field_6019 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_3461: unknown }).field_3461
        ).style.display = 'none';
    }
};

// 789 obf: bootstrap.bgt.A
const field_6021 = new Array<{ method_26: string; field_3470: unknown; opcode: unknown; field_3471: unknown; field_3472: unknown }>(0);

// 789 obf: bootstrap.bgt.u
let field_6022 = false;

// 789 obf: bootstrap.bgt.k
let field_6023:
    | { field_3473: number; field_3474: number; field_3462: number; field_60: number; field_3470: unknown; field_3475: number }[]
    | undefined = undefined;
// 789 obf: bootstrap.bgt.j
let field_6024: { field_3463: number; field_3038: string }[] | undefined = undefined;
// 789 obf: bootstrap.bgt.b
const field_6025 = new Array<{ method_26: string; field_3470: unknown; field_3475: number; field_3476: number }>(0);

// 789 obf: bootstrap.bgt.h
method_4735 = (): void => {
    if (field_6022) {
        method_4746();
    } else {
        method_4745();
    }
};

// 789 obf: bootstrap.bgt.B
const method_4745 = (): void => {
    field_6023 = new Array<{
        field_3473: number;
        field_3474: number;
        field_3462: number;
        field_60: number;
        field_3470: unknown;
        field_3475: number;
    }>(5e3);
    field_6024 = new Array<{ field_3463: number; field_3038: string }>(ClientScriptOpCode.field_2150 + 1);
    field_6022 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 789 obf: bootstrap.bgt.d
const method_4746 = (): void => {
    field_6023 = undefined;
    field_6024 = undefined;
    field_6022 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 789 obf: bootstrap.bgt.n
method_4736 = (arg0: string): void => {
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

// 789 obf: bootstrap.bgt.c
method_4737 = () => {
    if (!field_6022) {
        return;
    }
    const var1 = field_6023!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 789 obf: bootstrap._uwu
                field_3462: number;
            },
            arg1?: {
                // 789 obf: bootstrap._uwu
                field_3462: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3462 - arg0.field_3462;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3470 + '(' + var1[var4].field_3475 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3473 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3474 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_3462 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_60 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_60 / var1[var4].field_3462) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 789 obf: bootstrap.bgt.s
method_4738 = () => {
    if (!field_6022) {
        return;
    }
    const var1 = field_6023!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 789 obf: bootstrap._mwk
                field_60: number;
            },
            arg1?: {
                // 789 obf: bootstrap._mwk
                field_60: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_60 - arg0.field_60;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3470 + '(' + var1[var4].field_3475 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3473 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3474 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3462 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_60 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_60 / var1[var4].field_3462) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 789 obf: bootstrap.bgt.f
method_4739 = () => {
    if (!field_6022) {
        return;
    }
    const var1 = field_6024!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 789 obf: bootstrap._uxc
                field_3463: number;
            },
            arg1?: {
                // 789 obf: bootstrap._uxc
                field_3463: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3463 - arg0.field_3463;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3038 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3463 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 789 obf: bootstrap.bgt.g
let field_6026 = false;

// 789 obf: bootstrap.bgt.y
method_4740 = (): void => {
    if (field_6026) {
        method_4748();
    } else {
        method_4747();
    }
};

// 789 obf: bootstrap.bgt.x
const method_4747 = (): void => {
    field_6026 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 789 obf: bootstrap.bgt.C
const method_4748 = (): void => {
    field_6026 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 789 obf: bootstrap.bgt.r
// 789 obf: bootstrap.bgt
export class ClientDebugTopBar {
    private constructor() {}

    // 789 obf: bootstrap.bgt.isOpen
    static isOpen(): boolean {
        return field_6018;
    }

    // 789 obf: bootstrap.bgt._bi
    static method_27(arg0: unknown): void {
        field_6016 = arg0;
        field_6017 = LocalStoragePath.method_472('debugwindow');
        {
            DebugMonitor.method_727({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (class_147.field_3455 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_764: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_731((): void => {
                if (DebugMonitor.isOpen()) {
                    field_6018 = true;
                    method_4741();
                }
            });
            DebugMonitor.method_730(field_6017 as number);
        }
    }

    // 789 obf: bootstrap.bgt._uwf
    static method_3144(): void {
        field_6018 = true;
        DebugMonitor.open();
    }

    // 789 obf: bootstrap.bgt._uwh
    static method_3145(): void {
        field_6018 = false;
        DebugMonitor.close();
    }

    // 789 obf: bootstrap.bgt._rm
    static method_142(): undefined {
        if (!field_6018) {
            return;
        }
    }

    // 789 obf: bootstrap.bgt._it
    static mainDraw(): void {}

    // 789 obf: bootstrap.bgt._cqw
    static method_3146(): void {
        if (field_6017 !== undefined) {
            DebugMonitor.method_729(field_6017 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 789 obf: bootstrap.bgt._uwi
    static method_3147(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_6018) {
            return;
        }
        field_6021.push({
            method_26: TimeFormatter.method_3138(Date.now()),
            field_3470: arg0,
            opcode: arg1,
            field_3471: arg2,
            field_3472: arg3
        });
        if (field_6021.length > 10) {
            field_6021.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_6021.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6021[var3].method_26 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6021[var3].field_3470 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6021[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6021[var3].field_3471 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6021[var3].field_3472 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 789 obf: bootstrap.bgt._uwo
    static method_3148(): boolean {
        return field_6022;
    }

    // 789 obf: bootstrap.bgt._uwp
    static method_3149(arg0: number, arg1: unknown): undefined {
        if (!field_6018) {
            return;
        }
        if (field_6023![arg0] === undefined) {
            field_6023![arg0] = {
                field_3470: arg1,
                field_3475: arg0,
                field_3473: 0,
                field_3474: 0,
                field_3462: 0,
                field_60: 0
            };
        }
        field_6023![arg0].field_3473++;
    }

    // 789 obf: bootstrap.bgt._uwv
    static method_3150(arg0: number): undefined {
        if (!field_6018) {
            return;
        }
        if (field_6023![arg0] === undefined) {
            return;
        }
        field_6023![arg0].field_3474++;
    }

    // 789 obf: bootstrap.bgt._uwx
    static method_3151(arg0: number, arg1: number): undefined {
        if (!field_6018) {
            return;
        }
        if (field_6023![arg0] === undefined) {
            return;
        }
        field_6023![arg0].field_3462++;
        field_6023![arg0].field_60 += arg1;
        field_6025.push({
            method_26: TimeFormatter.method_3138(Date.now()),
            field_3470: field_6023![arg0].field_3470,
            field_3475: arg0,
            field_3476: arg1
        });
        if (field_6025.length > 50) {
            field_6025.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_6025.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6025[var3].method_26 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6025[var3].field_3470 + '(' + field_6025[var3].field_3475 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6025[var3].field_3476 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 789 obf: bootstrap.bgt._uxa
    static method_3152(arg0: number): undefined {
        if (!field_6018) {
            return;
        }
        if (field_6024![arg0] === undefined) {
            field_6024![arg0] = {
                field_3038: ClientScriptOpCode.field_2152[arg0],
                field_3463: 0
            };
        }
        field_6024![arg0].field_3463++;
    }

    // 789 obf: bootstrap.bgt._uxe
    static method_3153(): boolean {
        return field_6026;
    }

    // 789 obf: bootstrap.bgt._uxf
    static method_3154(arg0: unknown[]): undefined {
        if (!field_6018 || !field_6026) {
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
