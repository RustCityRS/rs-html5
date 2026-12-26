import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ClientParameters } from '../ClientParameters';

// 831 obf: bootstrap.ko.i
let method_5093: () => void;
// 831 obf: bootstrap.ko.q
let method_5094: (arg0: string) => void;
// 831 obf: bootstrap.ko.c
let method_5095: () => void;
// 831 obf: bootstrap.ko.t
let method_5096: () => void;
// 831 obf: bootstrap.ko.g
let method_5097: () => void;
// 831 obf: bootstrap.ko.z
let method_5098: () => void;

// Candidate method: _bg = init

// 831 obf: bootstrap.ko.n
let field_6720: unknown;
// 831 obf: bootstrap.ko.a
let field_6721: unknown;
// 831 obf: bootstrap.ko.j
let field_6722 = false;

// 831 obf: bootstrap.ko.A
const field_6723 = {
    // 831 obf: bootstrap.ko._vvg
    field_4190: {
        field_4187: 'tab_profiling',
        field_4186: 'topBarProfilingLink'
    },
    // 831 obf: bootstrap.ko._vvl
    field_4191: {
        field_4187: 'tab_cs_errors',
        field_4186: 'topbarCSErrorsLink'
    },
    // 831 obf: bootstrap.ko._vvm
    field_4192: {
        field_4187: 'tab_cs_profiling',
        field_4186: 'topbarCSProfilingLink'
    },
    // 831 obf: bootstrap.ko._vvo
    field_4193: {
        field_4187: 'tab_cs_debug',
        field_4186: 'topbarCSDebugLink'
    },
    // 831 obf: bootstrap.ko._vvq
    field_4194: {
        field_4187: 'tab_audio_debug',
        field_4186: 'topbarAudioDebugLink'
    },
    // 831 obf: bootstrap.ko._vvr
    field_4195: {
        field_4187: 'tab_misc_debug',
        field_4186: 'topbarMiscDebugLink'
    }
};
// 831 obf: bootstrap.ko.x
let field_6724 = field_6723.field_4190;

// 831 obf: bootstrap.ko.o
const method_5099 = (): void => {
    for (const var1 in field_6723) {
        method_5100(
            (
                field_6723 as typeof field_6723 &
                    Record<
                        string,
                        {
                            // 831 obf: bootstrap._vvj
                            field_4186: unknown;
                            // 831 obf: bootstrap._vvh
                            field_4187: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_5093;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_5094('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_5095();
        method_5094('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_5096();
        method_5094('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_5097();
        method_5094('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1456();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1459();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1464();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_5098;
};

// 831 obf: bootstrap.ko.e
const method_5100 = (arg0: {
    // 831 obf: bootstrap._vvj
    field_4186: unknown;
    // 831 obf: bootstrap._vvh
    field_4187: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_4186).onclick =
        (): void => {
            method_5101(arg0);
        };
};

// 831 obf: bootstrap.ko.r
const method_5101 = (arg0: {
    // 831 obf: bootstrap._vvh
    field_4187: unknown;
}): void => {
    method_5102();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_4187
    ).style.display = 'block';
    field_6724 = arg0 as { field_4187: string; field_4186: string };
};

// 831 obf: bootstrap.ko.u
const method_5102 = (): void => {
    for (const var1 in field_6723) {
        const var2 = (field_6723 as typeof field_6723 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_4187: unknown }).field_4187
        ).style.display = 'none';
    }
};

// 831 obf: bootstrap.ko.B
const field_6725 = new Array<{ method_34: string; field_4196: unknown; opcode: unknown; field_4197: unknown; field_4198: unknown }>(0);

// 831 obf: bootstrap.ko.v
let field_6726 = false;

// 831 obf: bootstrap.ko.m
let field_6727:
    | { field_4199: number; field_4200: number; field_4188: number; field_87: number; field_4196: unknown; field_4201: number }[]
    | undefined = undefined;
// 831 obf: bootstrap.ko.k
let field_6728: { field_4189: number; field_2788: string }[] | undefined = undefined;
// 831 obf: bootstrap.ko.b
const field_6729 = new Array<{ method_34: string; field_4196: unknown; field_4201: number; field_4202: number }>(0);

// 831 obf: bootstrap.ko.i
method_5093 = (): void => {
    if (field_6726) {
        method_5104();
    } else {
        method_5103();
    }
};

// 831 obf: bootstrap.ko.C
const method_5103 = (): void => {
    field_6727 = new Array<{
        field_4199: number;
        field_4200: number;
        field_4188: number;
        field_87: number;
        field_4196: unknown;
        field_4201: number;
    }>(5e3);
    field_6728 = new Array<{ field_4189: number; field_2788: string }>(ClientScriptOpCode.field_638 + 1);
    field_6726 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 831 obf: bootstrap.ko.d
const method_5104 = (): void => {
    field_6727 = undefined;
    field_6728 = undefined;
    field_6726 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 831 obf: bootstrap.ko.q
method_5094 = (arg0: string): void => {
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

// 831 obf: bootstrap.ko.c
method_5095 = () => {
    if (!field_6726) {
        return;
    }
    const var1 = field_6727!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 831 obf: bootstrap._vwj
                field_4188: number;
            },
            arg1?: {
                // 831 obf: bootstrap._vwj
                field_4188: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_4188 - arg0.field_4188;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4196 + '(' + var1[var4].field_4201 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4199 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4200 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_4188 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_87 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_87 / var1[var4].field_4188) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 831 obf: bootstrap.ko.t
method_5096 = () => {
    if (!field_6726) {
        return;
    }
    const var1 = field_6727!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 831 obf: bootstrap._njw
                field_87: number;
            },
            arg1?: {
                // 831 obf: bootstrap._njw
                field_87: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_87 - arg0.field_87;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4196 + '(' + var1[var4].field_4201 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4199 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4200 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4188 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_87 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_87 / var1[var4].field_4188) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 831 obf: bootstrap.ko.g
method_5097 = () => {
    if (!field_6726) {
        return;
    }
    const var1 = field_6728!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 831 obf: bootstrap._vwr
                field_4189: number;
            },
            arg1?: {
                // 831 obf: bootstrap._vwr
                field_4189: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_4189 - arg0.field_4189;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2788 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_4189 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 831 obf: bootstrap.ko.h
let field_6730 = false;

// 831 obf: bootstrap.ko.z
method_5098 = (): void => {
    if (field_6730) {
        method_5106();
    } else {
        method_5105();
    }
};

// 831 obf: bootstrap.ko.y
const method_5105 = (): void => {
    field_6730 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 831 obf: bootstrap.ko.D
const method_5106 = (): void => {
    field_6730 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 831 obf: bootstrap.ko.s
// 831 obf: bootstrap.ko
export class ClientDebugTopBar {
    private constructor() {}

    // 831 obf: bootstrap.ko.isOpen
    static isOpen(): boolean {
        return field_6722;
    }

    // 831 obf: bootstrap.ko._bg
    static method_21(arg0: unknown): void {
        field_6720 = arg0;
        field_6721 = LocalStoragePath.method_61('debugwindow');
        {
            DebugMonitor.method_116({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (ClientParameters.field_3966 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_551: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_120((): void => {
                if (DebugMonitor.isOpen()) {
                    field_6722 = true;
                    method_5099();
                }
            });
            DebugMonitor.method_119(field_6721 as number);
        }
    }

    // 831 obf: bootstrap.ko._vvt
    static method_3700(): void {
        field_6722 = true;
        DebugMonitor.open();
    }

    // 831 obf: bootstrap.ko._vvu
    static method_3699(): void {
        field_6722 = false;
        DebugMonitor.close();
    }

    // 831 obf: bootstrap.ko._sg
    static method_434(): undefined {
        if (!field_6722) {
            return;
        }
    }

    // 831 obf: bootstrap.ko._iv
    static mainDraw(): void {}

    // 831 obf: bootstrap.ko._cse
    static method_3866(): void {
        if (field_6721 !== undefined) {
            DebugMonitor.method_118(field_6721 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 831 obf: bootstrap.ko._vvv
    static method_3867(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_6722) {
            return;
        }
        field_6725.push({
            method_34: TimeFormatter.method_3844(Date.now()),
            field_4196: arg0,
            opcode: arg1,
            field_4197: arg2,
            field_4198: arg3
        });
        if (field_6725.length > 10) {
            field_6725.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_6725.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6725[var3].method_34 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6725[var3].field_4196 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6725[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6725[var3].field_4197 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6725[var3].field_4198 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 831 obf: bootstrap.ko._vwc
    static method_3868(): boolean {
        return field_6726;
    }

    // 831 obf: bootstrap.ko._vwd
    static method_3869(arg0: number, arg1: unknown): undefined {
        if (!field_6722) {
            return;
        }
        if (field_6727![arg0] === undefined) {
            field_6727![arg0] = {
                field_4196: arg1,
                field_4201: arg0,
                field_4199: 0,
                field_4200: 0,
                field_4188: 0,
                field_87: 0
            };
        }
        field_6727![arg0].field_4199++;
    }

    // 831 obf: bootstrap.ko._vwk
    static method_3870(arg0: number): undefined {
        if (!field_6722) {
            return;
        }
        if (field_6727![arg0] === undefined) {
            return;
        }
        field_6727![arg0].field_4200++;
    }

    // 831 obf: bootstrap.ko._vwm
    static method_3871(arg0: number, arg1: number): undefined {
        if (!field_6722) {
            return;
        }
        if (field_6727![arg0] === undefined) {
            return;
        }
        field_6727![arg0].field_4188++;
        field_6727![arg0].field_87 += arg1;
        field_6729.push({
            method_34: TimeFormatter.method_3844(Date.now()),
            field_4196: field_6727![arg0].field_4196,
            field_4201: arg0,
            field_4202: arg1
        });
        if (field_6729.length > 50) {
            field_6729.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_6729.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6729[var3].method_34 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6729[var3].field_4196 + '(' + field_6729[var3].field_4201 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6729[var3].field_4202 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 831 obf: bootstrap.ko._vwp
    static method_3872(arg0: number): undefined {
        if (!field_6722) {
            return;
        }
        if (field_6728![arg0] === undefined) {
            field_6728![arg0] = {
                field_2788: ClientScriptOpCode.field_286[arg0],
                field_4189: 0
            };
        }
        field_6728![arg0].field_4189++;
    }

    // 831 obf: bootstrap.ko._vws
    static method_3873(): boolean {
        return field_6730;
    }

    // 831 obf: bootstrap.ko._vwt
    static method_3874(arg0: unknown[]): undefined {
        if (!field_6722 || !field_6730) {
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
