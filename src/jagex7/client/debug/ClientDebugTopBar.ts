import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientParameters } from '../ClientParameters';

// 858 obf: bootstrap.sy.i
let method_4098: () => void;
// 858 obf: bootstrap.sy.o
let method_4099: (arg0: string) => void;
// 858 obf: bootstrap.sy.c
let method_4100: () => void;
// 858 obf: bootstrap.sy.s
let method_4101: () => void;
// 858 obf: bootstrap.sy.g
let method_4102: () => void;
// 858 obf: bootstrap.sy.y
let method_4103: () => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.sy.z
let field_5010: unknown;
// 858 obf: bootstrap.sy.a
let field_5011: unknown;
// 858 obf: bootstrap.sy.j
let field_5012 = false;

// 858 obf: bootstrap.sy.A
const field_5013 = {
    // 858 obf: bootstrap.sy._vwz
    field_2394: {
        field_2391: 'tab_profiling',
        field_2390: 'topBarProfilingLink'
    },
    // 858 obf: bootstrap.sy._vxe
    field_2395: {
        field_2391: 'tab_cs_errors',
        field_2390: 'topbarCSErrorsLink'
    },
    // 858 obf: bootstrap.sy._vxg
    field_2396: {
        field_2391: 'tab_cs_profiling',
        field_2390: 'topbarCSProfilingLink'
    },
    // 858 obf: bootstrap.sy._vxh
    field_2397: {
        field_2391: 'tab_cs_debug',
        field_2390: 'topbarCSDebugLink'
    },
    // 858 obf: bootstrap.sy._vxj
    field_2398: {
        field_2391: 'tab_audio_debug',
        field_2390: 'topbarAudioDebugLink'
    },
    // 858 obf: bootstrap.sy._vxl
    field_2399: {
        field_2391: 'tab_misc_debug',
        field_2390: 'topbarMiscDebugLink'
    }
};
// 858 obf: bootstrap.sy.v
let field_5014 = field_5013.field_2394;

// 858 obf: bootstrap.sy.n
const method_4104 = (): void => {
    for (const var1 in field_5013) {
        method_4105(
            (
                field_5013 as typeof field_5013 &
                    Record<
                        string,
                        {
                            // 858 obf: bootstrap._vxc
                            field_2390: unknown;
                            // 858 obf: bootstrap._vxa
                            field_2391: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_4098;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_4099('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_4100();
        method_4099('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_4101();
        method_4099('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_4102();
        method_4099('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1063();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1066();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1071();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_4103;
};

// 858 obf: bootstrap.sy.e
const method_4105 = (arg0: {
    // 858 obf: bootstrap._vxc
    field_2390: unknown;
    // 858 obf: bootstrap._vxa
    field_2391: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_2390).onclick =
        (): void => {
            method_4106(arg0);
        };
};

// 858 obf: bootstrap.sy.q
const method_4106 = (arg0: {
    // 858 obf: bootstrap._vxa
    field_2391: unknown;
}): void => {
    method_4107();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_2391
    ).style.display = 'block';
    field_5014 = arg0 as { field_2391: string; field_2390: string };
};

// 858 obf: bootstrap.sy.t
const method_4107 = (): void => {
    for (const var1 in field_5013) {
        const var2 = (field_5013 as typeof field_5013 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_2391: unknown }).field_2391
        ).style.display = 'none';
    }
};

// 858 obf: bootstrap.sy.B
const field_5015 = new Array<{ method_6: string; field_2400: unknown; opcode: unknown; field_2401: unknown; field_2402: unknown }>(0);

// 858 obf: bootstrap.sy.u
let field_5016 = false;

// 858 obf: bootstrap.sy.m
let field_5017:
    { field_2403: number; field_2404: number; field_2392: number; field_3: number; field_2400: unknown; field_2405: number }[] | undefined =
    undefined;
// 858 obf: bootstrap.sy.k
let field_5018: { field_2393: number; field_1538: string }[] | undefined = undefined;
// 858 obf: bootstrap.sy.b
const field_5019 = new Array<{ method_6: string; field_2400: unknown; field_2405: number; field_2406: number }>(0);

// 858 obf: bootstrap.sy.i
method_4098 = (): void => {
    if (field_5016) {
        method_4109();
    } else {
        method_4108();
    }
};

// 858 obf: bootstrap.sy.C
const method_4108 = (): void => {
    field_5017 = new Array<{
        field_2403: number;
        field_2404: number;
        field_2392: number;
        field_3: number;
        field_2400: unknown;
        field_2405: number;
    }>(5e3);
    field_5018 = new Array<{ field_2393: number; field_1538: string }>(ClientScriptOpCode.maxOpcode + 1);
    field_5016 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 858 obf: bootstrap.sy.d
const method_4109 = (): void => {
    field_5017 = undefined;
    field_5018 = undefined;
    field_5016 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 858 obf: bootstrap.sy.o
method_4099 = (arg0: string): void => {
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

// 858 obf: bootstrap.sy.c
method_4100 = () => {
    if (!field_5016) {
        return;
    }
    const var1 = field_5017!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 858 obf: bootstrap._vyd
                field_2392: number;
            },
            arg1?: {
                // 858 obf: bootstrap._vyd
                field_2392: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2392 - arg0.field_2392;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2400 + '(' + var1[var4].field_2405 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2403 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2404 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_2392 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_3 / var1[var4].field_2392) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 858 obf: bootstrap.sy.s
method_4101 = () => {
    if (!field_5016) {
        return;
    }
    const var1 = field_5017!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 858 obf: bootstrap._nii
                field_3: number;
            },
            arg1?: {
                // 858 obf: bootstrap._nii
                field_3: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3 - arg0.field_3;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2400 + '(' + var1[var4].field_2405 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2403 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2404 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2392 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_3 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_3 / var1[var4].field_2392) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 858 obf: bootstrap.sy.g
method_4102 = () => {
    if (!field_5016) {
        return;
    }
    const var1 = field_5018!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 858 obf: bootstrap._vym
                field_2393: number;
            },
            arg1?: {
                // 858 obf: bootstrap._vym
                field_2393: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_2393 - arg0.field_2393;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_1538 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2393 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 858 obf: bootstrap.sy.h
let field_5020 = false;

// 858 obf: bootstrap.sy.y
method_4103 = (): void => {
    if (field_5020) {
        method_4111();
    } else {
        method_4110();
    }
};

// 858 obf: bootstrap.sy.x
const method_4110 = (): void => {
    field_5020 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 858 obf: bootstrap.sy.D
const method_4111 = (): void => {
    field_5020 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 858 obf: bootstrap.sy.r
// 858 obf: bootstrap.sy
export class ClientDebugTopBar {
    private constructor() {}

    // 858 obf: bootstrap.sy.isOpen
    static isOpen(): boolean {
        return field_5012;
    }

    // 858 obf: bootstrap.sy._bf
    static method_7(arg0: unknown): void {
        field_5010 = arg0;
        field_5011 = LocalStoragePath.resolve('debugwindow');
        {
            DebugMonitor.method_836({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (ClientParameters.field_2378 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_858: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_840((): void => {
                if (DebugMonitor.isOpen()) {
                    field_5012 = true;
                    method_4104();
                }
            });
            DebugMonitor.method_839(field_5011 as number);
        }
    }

    // 858 obf: bootstrap.sy._vxn
    static method_2746(): void {
        field_5012 = true;
        DebugMonitor.open();
    }

    // 858 obf: bootstrap.sy._vxp
    static method_2745(): void {
        field_5012 = false;
        DebugMonitor.close();
    }

    // 858 obf: bootstrap.sy._rv
    static mainLogic(): undefined {
        if (!field_5012) {
            return;
        }
    }

    // 858 obf: bootstrap.sy._il
    static mainDraw(): void {}

    // 858 obf: bootstrap.sy._crw
    static method_2797(): void {
        if (field_5011 !== undefined) {
            DebugMonitor.method_838(field_5011 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 858 obf: bootstrap.sy._vxq
    static method_2798(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_5012) {
            return;
        }
        field_5015.push({
            method_6: TimeFormatter.method_2531(Date.now()),
            field_2400: arg0,
            opcode: arg1,
            field_2401: arg2,
            field_2402: arg3
        });
        if (field_5015.length > 10) {
            field_5015.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_5015.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5015[var3].method_6 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5015[var3].field_2400 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5015[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5015[var3].field_2401 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_5015[var3].field_2402 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 858 obf: bootstrap.sy._vxw
    static method_2604(): boolean {
        return field_5016;
    }

    // 858 obf: bootstrap.sy._vxx
    static method_2605(arg0: number, arg1: unknown): undefined {
        if (!field_5012) {
            return;
        }
        if (field_5017![arg0] === undefined) {
            field_5017![arg0] = {
                field_2400: arg1,
                field_2405: arg0,
                field_2403: 0,
                field_2404: 0,
                field_2392: 0,
                field_3: 0
            };
        }
        field_5017![arg0].field_2403++;
    }

    // 858 obf: bootstrap.sy._vyf
    static method_2608(arg0: number): undefined {
        if (!field_5012) {
            return;
        }
        if (field_5017![arg0] === undefined) {
            return;
        }
        field_5017![arg0].field_2404++;
    }

    // 858 obf: bootstrap.sy._vyh
    static method_2606(arg0: number, arg1: number): undefined {
        if (!field_5012) {
            return;
        }
        if (field_5017![arg0] === undefined) {
            return;
        }
        field_5017![arg0].field_2392++;
        field_5017![arg0].field_3 += arg1;
        field_5019.push({
            method_6: TimeFormatter.method_2531(Date.now()),
            field_2400: field_5017![arg0].field_2400,
            field_2405: arg0,
            field_2406: arg1
        });
        if (field_5019.length > 50) {
            field_5019.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_5019.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5019[var3].method_6 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5019[var3].field_2400 + '(' + field_5019[var3].field_2405 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_5019[var3].field_2406 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 858 obf: bootstrap.sy._vyk
    static method_2607(arg0: number): undefined {
        if (!field_5012) {
            return;
        }
        if (field_5018![arg0] === undefined) {
            field_5018![arg0] = {
                field_1538: ClientScriptOpCode.namesById[arg0],
                field_2393: 0
            };
        }
        field_5018![arg0].field_2393++;
    }

    // 858 obf: bootstrap.sy._vyn
    static method_2799(): boolean {
        return field_5020;
    }

    // 858 obf: bootstrap.sy._vyo
    static method_2800(arg0: unknown[]): undefined {
        if (!field_5012 || !field_5020) {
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
