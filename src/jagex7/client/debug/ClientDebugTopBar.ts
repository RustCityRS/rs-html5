import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientParameters } from '../ClientParameters';

// 822 obf: bootstrap.ta.i
let method_4722: () => void;
// 822 obf: bootstrap.ta.q
let method_4723: (arg0: string) => void;
// 822 obf: bootstrap.ta.c
let method_4724: () => void;
// 822 obf: bootstrap.ta.t
let method_4725: () => void;
// 822 obf: bootstrap.ta.g
let method_4726: () => void;
// 822 obf: bootstrap.ta.z
let method_4727: () => void;

// Candidate method: _bg = init

// 822 obf: bootstrap.ta.n
let field_5802: unknown;
// 822 obf: bootstrap.ta.a
let field_5803: unknown;
// 822 obf: bootstrap.ta.j
let field_5804 = false;

// 822 obf: bootstrap.ta.A
const field_5805 = {
    // 822 obf: bootstrap.ta._vld
    field_2780: {
        field_2777: 'tab_profiling',
        field_2776: 'topBarProfilingLink'
    },
    // 822 obf: bootstrap.ta._vli
    field_2781: {
        field_2777: 'tab_cs_errors',
        field_2776: 'topbarCSErrorsLink'
    },
    // 822 obf: bootstrap.ta._vlj
    field_2782: {
        field_2777: 'tab_cs_profiling',
        field_2776: 'topbarCSProfilingLink'
    },
    // 822 obf: bootstrap.ta._vlk
    field_2783: {
        field_2777: 'tab_cs_debug',
        field_2776: 'topbarCSDebugLink'
    },
    // 822 obf: bootstrap.ta._vlm
    field_2784: {
        field_2777: 'tab_audio_debug',
        field_2776: 'topbarAudioDebugLink'
    },
    // 822 obf: bootstrap.ta._vln
    field_2785: {
        field_2777: 'tab_misc_debug',
        field_2776: 'topbarMiscDebugLink'
    }
};
// 822 obf: bootstrap.ta.x
let field_5806 = field_5805.field_2780;

// 822 obf: bootstrap.ta.o
const method_4728 = (): void => {
    for (const var1 in field_5805) {
        method_4729(
            (
                field_5805 as typeof field_5805 &
                    Record<
                        string,
                        {
                            // 822 obf: bootstrap._vlh
                            field_2776: unknown;
                            // 822 obf: bootstrap._vlf
                            field_2777: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_4722;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_4723('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_4724();
        method_4723('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_4725();
        method_4723('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_4726();
        method_4723('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1476();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1479();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1484();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_4727;
};

// 822 obf: bootstrap.ta.e
const method_4729 = (arg0: {
    // 822 obf: bootstrap._vlh
    field_2776: unknown;
    // 822 obf: bootstrap._vlf
    field_2777: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_2776).onclick =
        (): void => {
            method_4730(arg0);
        };
};

// 822 obf: bootstrap.ta.r
const method_4730 = (arg0: {
    // 822 obf: bootstrap._vlf
    field_2777: unknown;
}): void => {
    method_4731();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_2777
    ).style.display = 'block';
    field_5806 = arg0 as { field_2777: string; field_2776: string };
};

// 822 obf: bootstrap.ta.u
const method_4731 = (): void => {
    for (const var1 in field_5805) {
        const var2 = (field_5805 as typeof field_5805 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_2777: unknown }).field_2777
        ).style.display = 'none';
    }
};

// 822 obf: bootstrap.ta.B
const field_5807 = new Array<{ method_14: string; field_2786: unknown; opcode: unknown; field_2787: unknown; field_2788: unknown }>(0);

// 822 obf: bootstrap.ta.v
let field_5808 = false;

// 822 obf: bootstrap.ta.m
let field_5809:
    | { field_2789: number; field_2790: number; field_2778: number; field_30: number; field_2786: unknown; field_2791: number }[]
    | undefined = undefined;
// 822 obf: bootstrap.ta.k
let field_5810: { field_2779: number; field_2792: string }[] | undefined = undefined;
// 822 obf: bootstrap.ta.b
const field_5811 = new Array<{ method_14: string; field_2786: unknown; field_2791: number; field_2793: number }>(0);

// 822 obf: bootstrap.ta.i
method_4722 = (): void => {
    if (field_5808) {
        method_4733();
    } else {
        method_4732();
    }
};

// 822 obf: bootstrap.ta.C
const method_4732 = (): void => {
    field_5809 = new Array<{
        field_2789: number;
        field_2790: number;
        field_2778: number;
        field_30: number;
        field_2786: unknown;
        field_2791: number;
    }>(5e3);
    field_5810 = new Array<{ field_2779: number; field_2792: string }>(ClientScriptOpCode.field_2678 + 1);
    field_5808 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 822 obf: bootstrap.ta.d
const method_4733 = (): void => {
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

// 822 obf: bootstrap.ta.q
method_4723 = (arg0: string): void => {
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

// 822 obf: bootstrap.ta.c
method_4724 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5809!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 822 obf: bootstrap._vmj
                field_2778: number;
            },
            arg1?: {
                // 822 obf: bootstrap._vmj
                field_2778: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2778 - arg0.field_2778;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2786 + '(' + var1[var4].field_2791 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2789 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2790 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_2778 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_2778) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 822 obf: bootstrap.ta.t
method_4725 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5809!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 822 obf: bootstrap._ndd
                field_30: number;
            },
            arg1?: {
                // 822 obf: bootstrap._ndd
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2786 + '(' + var1[var4].field_2791 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2789 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2790 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2778 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_30 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_30 / var1[var4].field_2778) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 822 obf: bootstrap.ta.g
method_4726 = () => {
    if (!field_5808) {
        return;
    }
    const var1 = field_5810!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 822 obf: bootstrap._vmq
                field_2779: number;
            },
            arg1?: {
                // 822 obf: bootstrap._vmq
                field_2779: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2779 - arg0.field_2779;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2792 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2779 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 822 obf: bootstrap.ta.h
let field_5812 = false;

// 822 obf: bootstrap.ta.z
method_4727 = (): void => {
    if (field_5812) {
        method_4735();
    } else {
        method_4734();
    }
};

// 822 obf: bootstrap.ta.y
const method_4734 = (): void => {
    field_5812 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 822 obf: bootstrap.ta.D
const method_4735 = (): void => {
    field_5812 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 822 obf: bootstrap.ta.s
// 822 obf: bootstrap.ta
export class ClientDebugTopBar {
    private constructor() {}

    // 822 obf: bootstrap.ta.isOpen
    static isOpen(): boolean {
        return field_5804;
    }

    // 822 obf: bootstrap.ta._bg
    static method_1(arg0: unknown): void {
        field_5802 = arg0;
        field_5803 = LocalStoragePath.method_263('debugwindow');
        {
            DebugMonitor.method_215({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (ClientParameters.field_2765 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_396: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_219((): void => {
                if (DebugMonitor.isOpen()) {
                    field_5804 = true;
                    method_4728();
                }
            });
            DebugMonitor.method_218(field_5803 as number);
        }
    }

    // 822 obf: bootstrap.ta._vlr
    static method_2177(): void {
        field_5804 = true;
        DebugMonitor.open();
    }

    // 822 obf: bootstrap.ta._vls
    static method_2176(): void {
        field_5804 = false;
        DebugMonitor.close();
    }

    // 822 obf: bootstrap.ta._rt
    static method_196(): undefined {
        if (!field_5804) {
            return;
        }
    }

    // 822 obf: bootstrap.ta._jf
    static mainDraw(): void {}

    // 822 obf: bootstrap.ta._crk
    static method_2273(): void {
        if (field_5803 !== undefined) {
            DebugMonitor.method_217(field_5803 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 822 obf: bootstrap.ta._vlu
    static method_2274(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_5804) {
            return;
        }
        field_5807.push({
            method_14: TimeFormatter.method_2267(Date.now()),
            field_2786: arg0,
            opcode: arg1,
            field_2787: arg2,
            field_2788: arg3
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
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2786 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2787 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5807[var3].field_2788 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 822 obf: bootstrap.ta._vmb
    static method_2275(): boolean {
        return field_5808;
    }

    // 822 obf: bootstrap.ta._vmd
    static method_2276(arg0: number, arg1: unknown): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            field_5809![arg0] = {
                field_2786: arg1,
                field_2791: arg0,
                field_2789: 0,
                field_2790: 0,
                field_2778: 0,
                field_30: 0
            };
        }
        field_5809![arg0].field_2789++;
    }

    // 822 obf: bootstrap.ta._vmk
    static method_2277(arg0: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            return;
        }
        field_5809![arg0].field_2790++;
    }

    // 822 obf: bootstrap.ta._vml
    static method_2278(arg0: number, arg1: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5809![arg0] === undefined) {
            return;
        }
        field_5809![arg0].field_2778++;
        field_5809![arg0].field_30 += arg1;
        field_5811.push({
            method_14: TimeFormatter.method_2267(Date.now()),
            field_2786: field_5809![arg0].field_2786,
            field_2791: arg0,
            field_2793: arg1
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
                var2 += "<td style='padding-bottom:5px;'>" + field_5811[var3].field_2786 + '(' + field_5811[var3].field_2791 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5811[var3].field_2793 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 822 obf: bootstrap.ta._vmo
    static method_2279(arg0: number): undefined {
        if (!field_5804) {
            return;
        }
        if (field_5810![arg0] === undefined) {
            field_5810![arg0] = {
                field_2792: ClientScriptOpCode.field_2354[arg0],
                field_2779: 0
            };
        }
        field_5810![arg0].field_2779++;
    }

    // 822 obf: bootstrap.ta._vmr
    static method_2280(): boolean {
        return field_5812;
    }

    // 822 obf: bootstrap.ta._vms
    static method_2281(arg0: unknown[]): undefined {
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
