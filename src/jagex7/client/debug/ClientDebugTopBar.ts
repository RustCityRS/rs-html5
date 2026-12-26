import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientParameters } from '../ClientParameters';

// 854 obf: bootstrap.bdp.i
let method_4690: () => void;
// 854 obf: bootstrap.bdp.q
let method_4691: (arg0: string) => void;
// 854 obf: bootstrap.bdp.c
let method_4692: () => void;
// 854 obf: bootstrap.bdp.t
let method_4693: () => void;
// 854 obf: bootstrap.bdp.g
let method_4694: () => void;
// 854 obf: bootstrap.bdp.z
let method_4695: () => void;

// Candidate method: _bg = init

// 854 obf: bootstrap.bdp.n
let field_5802: unknown;
// 854 obf: bootstrap.bdp.a
let field_5803: unknown;
// 854 obf: bootstrap.bdp.j
let field_5804 = false;

// 854 obf: bootstrap.bdp.A
const field_5805 = {
    // 854 obf: bootstrap.bdp._vyi
    field_2651: {
        field_2648: 'tab_profiling',
        field_2647: 'topBarProfilingLink'
    },
    // 854 obf: bootstrap.bdp._vyl
    field_2652: {
        field_2648: 'tab_cs_errors',
        field_2647: 'topbarCSErrorsLink'
    },
    // 854 obf: bootstrap.bdp._vyn
    field_2653: {
        field_2648: 'tab_cs_profiling',
        field_2647: 'topbarCSProfilingLink'
    },
    // 854 obf: bootstrap.bdp._vyo
    field_2654: {
        field_2648: 'tab_cs_debug',
        field_2647: 'topbarCSDebugLink'
    },
    // 854 obf: bootstrap.bdp._vyp
    field_2655: {
        field_2648: 'tab_audio_debug',
        field_2647: 'topbarAudioDebugLink'
    },
    // 854 obf: bootstrap.bdp._vyq
    field_2656: {
        field_2648: 'tab_misc_debug',
        field_2647: 'topbarMiscDebugLink'
    }
};
// 854 obf: bootstrap.bdp.x
let field_5806 = field_5805.field_2651;

// 854 obf: bootstrap.bdp.o
const method_4696 = (): void => {
    for (const var1 in field_5805) {
        method_4697(
            (
                field_5805 as typeof field_5805 &
                    Record<
                        string,
                        {
                            // 854 obf: bootstrap._vyk
                            field_2647: unknown;
                            // 854 obf: bootstrap._vyj
                            field_2648: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_4690;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_4691('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_4692();
        method_4691('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_4693();
        method_4691('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_4694();
        method_4691('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1416();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1419();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1424();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_4695;
};

// 854 obf: bootstrap.bdp.e
const method_4697 = (arg0: {
    // 854 obf: bootstrap._vyk
    field_2647: unknown;
    // 854 obf: bootstrap._vyj
    field_2648: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_2647).onclick =
        (): void => {
            method_4698(arg0);
        };
};

// 854 obf: bootstrap.bdp.r
const method_4698 = (arg0: {
    // 854 obf: bootstrap._vyj
    field_2648: unknown;
}): void => {
    method_4699();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_2648
    ).style.display = 'block';
    field_5806 = arg0 as { field_2648: string; field_2647: string };
};

// 854 obf: bootstrap.bdp.u
const method_4699 = (): void => {
    for (const var1 in field_5805) {
        const var2 = (field_5805 as typeof field_5805 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_2648: unknown }).field_2648
        ).style.display = 'none';
    }
};

// 854 obf: bootstrap.bdp.B
const field_5807 = new Array<{ method_14: string; field_2657: unknown; opcode: unknown; field_2658: unknown; field_2659: unknown }>(0);

// 854 obf: bootstrap.bdp.v
let field_5808 = false;

// 854 obf: bootstrap.bdp.m
let field_5809:
    | { field_2660: number; field_2661: number; field_2649: number; field_30: number; field_2657: unknown; field_2662: number }[]
    | undefined = undefined;
// 854 obf: bootstrap.bdp.k
let field_5810: { field_2650: number; field_2663: string }[] | undefined = undefined;
// 854 obf: bootstrap.bdp.b
const field_5811 = new Array<{ method_14: string; field_2657: unknown; field_2662: number; field_2664: number }>(0);

// 854 obf: bootstrap.bdp.i
method_4690 = (): void => {
    if (field_5808) {
        method_4701();
    } else {
        method_4700();
    }
};

// 854 obf: bootstrap.bdp.C
const method_4700 = (): void => {
    field_5809 = new Array<{
        field_2660: number;
        field_2661: number;
        field_2649: number;
        field_30: number;
        field_2657: unknown;
        field_2662: number;
    }>(5e3);
    field_5810 = new Array<{ field_2650: number; field_2663: string }>(ClientScriptOpCode.field_2642 + 1);
    field_5808 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 854 obf: bootstrap.bdp.d
const method_4701 = (): void => {
    field_5809 = undefined;
    field_5810 = undefined;
    field_5808 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 854 obf: bootstrap.bdp.q
method_4691 = (arg0: string): void => {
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

// 854 obf: bootstrap.bdp.c
method_4692 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5809!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 854 obf: bootstrap._vzl
                field_2649: number;
            },
            arg1?: {
                // 854 obf: bootstrap._vzl
                field_2649: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2649 - arg0.field_2649;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2657 + '(' + var1[var4].field_2662 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2660 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2661 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_2649 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_2649) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 854 obf: bootstrap.bdp.t
method_4693 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5809!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 854 obf: bootstrap._niy
                field_30: number;
            },
            arg1?: {
                // 854 obf: bootstrap._niy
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2657 + '(' + var1[var4].field_2662 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2660 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2661 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2649 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_2649) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 854 obf: bootstrap.bdp.g
method_4694 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5810!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 854 obf: bootstrap._vzr
                field_2650: number;
            },
            arg1?: {
                // 854 obf: bootstrap._vzr
                field_2650: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2650 - arg0.field_2650;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2663 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2650 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 854 obf: bootstrap.bdp.h
let field_5812 = false;

// 854 obf: bootstrap.bdp.z
method_4695 = (): void => {
    if (field_5812) {
        method_4703();
    } else {
        method_4702();
    }
};

// 854 obf: bootstrap.bdp.y
const method_4702 = (): void => {
    field_5812 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 854 obf: bootstrap.bdp.D
const method_4703 = (): void => {
    field_5812 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 854 obf: bootstrap.bdp.s
// 854 obf: bootstrap.bdp
export class ClientDebugTopBar {
    private constructor() {}

    // 854 obf: bootstrap.bdp.isOpen
    static isOpen(): boolean {
        return field_5804;
    }

    // 854 obf: bootstrap.bdp._bg
    static method_1(arg0: unknown): void {
        field_5802 = arg0;
        field_5803 = LocalStoragePath.method_258('debugwindow');
        {
            DebugMonitor.method_1171({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (ClientParameters.field_2623 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_1282: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_1175((): void => {
                if (DebugMonitor.isOpen()) {
                    field_5804 = true;
                    method_4696();
                }
            });
            DebugMonitor.method_1174(field_5803 as number);
        }
    }

    // 854 obf: bootstrap.bdp._vyt
    static method_2165(): void {
        field_5804 = true;
        DebugMonitor.open();
    }

    // 854 obf: bootstrap.bdp._vyv
    static method_2166(): void {
        field_5804 = false;
        DebugMonitor.close();
    }

    // 854 obf: bootstrap.bdp._rz
    static method_291(): undefined {
        if (!field_5804) {
            return;
        }
    }

    // 854 obf: bootstrap.bdp._jg
    static mainDraw(): void {}

    // 854 obf: bootstrap.bdp._crs
    static method_2167(): void {
        if (field_5803 !== undefined) {
            DebugMonitor.method_1173(field_5803 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 854 obf: bootstrap.bdp._vyx
    static method_2168(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_5804) {
            return;
        }
        field_5807.push({
            method_14: TimeFormatter.method_2158(Date.now()),
            field_2657: arg0,
            opcode: arg1,
            field_2658: arg2,
            field_2659: arg3
        });
        if (field_5807.length > 10) {
            field_5807.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_5807.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2657 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2658 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2659 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 854 obf: bootstrap.bdp._vzd
    static method_2169(): boolean {
        return field_5808;
    }

    // 854 obf: bootstrap.bdp._vzf
    static method_2170(arg0: number, arg1: unknown): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            field_5809![arg0] = {
                field_2657: arg1,
                field_2662: arg0,
                field_2660: 0,
                field_2661: 0,
                field_2649: 0,
                field_30: 0
            };
        }
        field_5809![arg0].field_2660++;
    }

    // 854 obf: bootstrap.bdp._vzm
    static method_2171(arg0: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            return;
        }
        field_5809![arg0].field_2661++;
    }

    // 854 obf: bootstrap.bdp._vzo
    static method_2172(arg0: number, arg1: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            return;
        }
        field_5809![arg0].field_2649++;
        field_5809![arg0].field_30 += arg1;
        field_5811.push({
            method_14: TimeFormatter.method_2158(Date.now()),
            field_2657: field_5809![arg0].field_2657,
            field_2662: arg0,
            field_2664: arg1
        });
        if (field_5811.length > 50) {
            field_5811.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_5811.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5811[var3].method_14 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5811[var3].field_2657 + '(' + field_5811[var3].field_2662 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5811[var3].field_2664 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 854 obf: bootstrap.bdp._vzq
    static method_2173(arg0: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5810![arg0] === undefined) {
            field_5810![arg0] = {
                field_2663: ClientScriptOpCode.field_2581[arg0],
                field_2650: 0
            };
        }
        field_5810![arg0].field_2650++;
    }

    // 854 obf: bootstrap.bdp._vzt
    static method_2174(): boolean {
        return field_5812;
    }

    // 854 obf: bootstrap.bdp._vzv
    static method_2175(arg0: unknown[]): undefined {
        if (!field_5804 || !field_5812) {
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
