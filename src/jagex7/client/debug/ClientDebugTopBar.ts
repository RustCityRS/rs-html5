import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_137 } from '../../unidentified/class_137';

// 780 obf: bootstrap.bxv.h
let method_5041: () => void;
// 780 obf: bootstrap.bxv.n
let method_5042: (arg0: string) => void;
// 780 obf: bootstrap.bxv.c
let method_5043: () => void;
// 780 obf: bootstrap.bxv.q
let method_5044: () => void;
// 780 obf: bootstrap.bxv.f
let method_5045: () => void;
// 780 obf: bootstrap.bxv.v
let method_5046: () => void;

// Candidate method: _bi = init

// 780 obf: bootstrap.bxv.x
let field_6477: unknown;
// 780 obf: bootstrap.bxv.a
let field_6478: unknown;
// 780 obf: bootstrap.bxv.i
let field_6479 = false;

// 780 obf: bootstrap.bxv.y
const field_6480 = {
    // 780 obf: bootstrap.bxv._uiw
    field_3987: {
        field_3984: 'tab_profiling',
        field_3983: 'topBarProfilingLink'
    },
    // 780 obf: bootstrap.bxv._ujb
    field_3988: {
        field_3984: 'tab_cs_errors',
        field_3983: 'topbarCSErrorsLink'
    },
    // 780 obf: bootstrap.bxv._ujd
    field_3989: {
        field_3984: 'tab_cs_profiling',
        field_3983: 'topbarCSProfilingLink'
    },
    // 780 obf: bootstrap.bxv._uje
    field_3990: {
        field_3984: 'tab_cs_debug',
        field_3983: 'topbarCSDebugLink'
    },
    // 780 obf: bootstrap.bxv._ujg
    field_3991: {
        field_3984: 'tab_audio_debug',
        field_3983: 'topbarAudioDebugLink'
    },
    // 780 obf: bootstrap.bxv._ujh
    field_3992: {
        field_3984: 'tab_misc_debug',
        field_3983: 'topbarMiscDebugLink'
    }
};
// 780 obf: bootstrap.bxv.t
let field_6481 = field_6480.field_3987;

// 780 obf: bootstrap.bxv.m
const method_5047 = (): void => {
    for (const var1 in field_6480) {
        method_5048(
            (
                field_6480 as typeof field_6480 &
                    Record<
                        string,
                        {
                            // 780 obf: bootstrap._uiz
                            field_3983: unknown;
                            // 780 obf: bootstrap._uiy
                            field_3984: unknown;
                        }
                    >
            )[var1]
        );
    }
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_status'
    ).onclick = method_5041;
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_recentbutton'
    ).onclick = (): void => {
        method_5042('tab_cs_profiling_recentdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostrunbutton'
    ).onclick = (): void => {
        method_5043();
        method_5042('tab_cs_profiling_mostrundiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostcostlybutton'
    ).onclick = (): void => {
        method_5044();
        method_5042('tab_cs_profiling_mostcostlydiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_cs_profiling_mostopsbutton'
    ).onclick = (): void => {
        method_5045();
        method_5042('tab_cs_profiling_mostopsdiv');
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_status'
    ).onclick = (): void => {
        SoundSystem.method_1367();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_locations_button'
    ).onclick = (): void => {
        SoundSystem.method_1370();
    };

    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_audio_debug_instances_freeze'
    ).onclick = (): void => {
        SoundSystem.method_1375();
    };
    (DebugMonitor.document as { getElementById: (arg0: string) => { onclick: () => void } }).getElementById(
        'tab_misc_debug_status'
    ).onclick = method_5046;
};

// 780 obf: bootstrap.bxv.e
const method_5048 = (arg0: {
    // 780 obf: bootstrap._uiz
    field_3983: unknown;
    // 780 obf: bootstrap._uiy
    field_3984: unknown;
}): void => {
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { onclick: () => void } }).getElementById(arg0.field_3983).onclick =
        (): void => {
            method_5049(arg0);
        };
};

// 780 obf: bootstrap.bxv.o
const method_5049 = (arg0: {
    // 780 obf: bootstrap._uiy
    field_3984: unknown;
}): void => {
    method_5050();
    (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
        arg0.field_3984
    ).style.display = 'block';
    field_6481 = arg0 as { field_3984: string; field_3983: string };
};

// 780 obf: bootstrap.bxv.r
const method_5050 = (): void => {
    for (const var1 in field_6480) {
        const var2 = (field_6480 as typeof field_6480 & Record<string, unknown>)[var1];
        (DebugMonitor.document as { getElementById: (arg0: unknown) => { style: { display: string } } }).getElementById(
            (var2 as { field_3984: unknown }).field_3984
        ).style.display = 'none';
    }
};

// 780 obf: bootstrap.bxv.z
const field_6482 = new Array<{ method_6: string; field_3993: unknown; opcode: unknown; field_3994: unknown; field_3995: unknown }>(0);

// 780 obf: bootstrap.bxv.s
let field_6483 = false;

// 780 obf: bootstrap.bxv.k
let field_6484:
    { field_3996: number; field_3997: number; field_3985: number; field_3: number; field_3993: unknown; field_3998: number }[] | undefined =
    undefined;
// 780 obf: bootstrap.bxv.j
let field_6485: { field_3986: number; field_2152: string }[] | undefined = undefined;
// 780 obf: bootstrap.bxv.b
const field_6486 = new Array<{ method_6: string; field_3993: unknown; field_3998: number; field_3999: number }>(0);

// 780 obf: bootstrap.bxv.h
method_5041 = (): void => {
    if (field_6483) {
        method_5052();
    } else {
        method_5051();
    }
};

// 780 obf: bootstrap.bxv.A
const method_5051 = (): void => {
    field_6484 = new Array<{
        field_3996: number;
        field_3997: number;
        field_3985: number;
        field_3: number;
        field_3993: unknown;
        field_3998: number;
    }>(5e3);
    field_6485 = new Array<{ field_3986: number; field_2152: string }>(ClientScriptOpCode.field_1997 + 1);
    field_6483 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'green';
};

// 780 obf: bootstrap.bxv.d
const method_5052 = (): void => {
    field_6484 = undefined;
    field_6485 = undefined;
    field_6483 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_cs_profiling_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_cs_profiling_status'
    ).style.color = 'red';
};

// 780 obf: bootstrap.bxv.n
method_5042 = (arg0: string): void => {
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

// 780 obf: bootstrap.bxv.c
method_5043 = () => {
    if (!field_6483) {
        return;
    }
    const var1 = field_6484!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 780 obf: bootstrap._ukb
                field_3985: number;
            },
            arg1?: {
                // 780 obf: bootstrap._ukb
                field_3985: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3985 - arg0.field_3985;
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3993 + '(' + var1[var4].field_3998 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3996 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3997 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_3985 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_3 / var1[var4].field_3985) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 780 obf: bootstrap.bxv.q
method_5044 = () => {
    if (!field_6483) {
        return;
    }
    const var1 = field_6484!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 780 obf: bootstrap._mpe
                field_3: number;
            },
            arg1?: {
                // 780 obf: bootstrap._mpe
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
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3993 + '(' + var1[var4].field_3998 + ')</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3996 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3997 + '</td>';
            var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3985 + '</td>';
            var3 += "<td style='padding-bottom:5px;font-weight:bold;'>" + var1[var4].field_3 + 'ms</td>';
            var3 += "<td style='padding-bottom:5px;'>" + Math.round(var1[var4].field_3 / var1[var4].field_3985) + 'ms</td>';
            var3 += '</tr>';
        }
        (var2 as typeof var2 & { innerHTML: string }).innerHTML = var3;
    }
};

// 780 obf: bootstrap.bxv.f
method_5045 = () => {
    if (!field_6483) {
        return;
    }
    const var1 = field_6485!.slice(0);
    var1.sort(
        (
            arg0?: {
                // 780 obf: bootstrap._ukh
                field_3986: number;
            },
            arg1?: {
                // 780 obf: bootstrap._ukh
                field_3986: number;
            }
        ): number => {
            if (arg0 === undefined && arg1 === undefined) {
                return 0;
            } else if (arg0 === undefined) {
                return 1;
            } else if (arg1 === undefined) {
                return -1;
            }

            return arg1.field_3986 - arg0.field_3986;
        }
    );
    const var2 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_profiling_mostopstable');
    let var3 = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let var4 = 0; var4 < 100; var4++) {
        if (var1[var4] === undefined) {
            break;
        }
        var3 += '<tr>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_2152 + '</td>';
        var3 += "<td style='padding-bottom:5px;'>" + var1[var4].field_3986 + '</td>';
        var3 += '</tr>';
    }
    (var2 as { innerHTML: string }).innerHTML = var3;
};
// 780 obf: bootstrap.bxv.g
let field_6487 = false;

// 780 obf: bootstrap.bxv.v
method_5046 = (): void => {
    if (field_6487) {
        method_5054();
    } else {
        method_5053();
    }
};

// 780 obf: bootstrap.bxv.u
const method_5053 = (): void => {
    field_6487 = true;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'ENABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'green';
};

// 780 obf: bootstrap.bxv.B
const method_5054 = (): void => {
    field_6487 = false;
    (DebugMonitor.document as { getElementById: (arg0: string) => { textContent: string } }).getElementById(
        'tab_misc_debug_status'
    ).textContent = 'DISABLED';
    (DebugMonitor.document as { getElementById: (arg0: string) => { style: { color: string } } }).getElementById(
        'tab_misc_debug_status'
    ).style.color = 'red';
};
// 780 obf: bootstrap.bxv.p
// 780 obf: bootstrap.bxv
export class ClientDebugTopBar {
    private constructor() {}

    // 780 obf: bootstrap.bxv.isOpen
    static isOpen(): boolean {
        return field_6479;
    }

    // 780 obf: bootstrap.bxv._bi
    static method_7(arg0: unknown): void {
        field_6477 = arg0;
        field_6478 = LocalStoragePath.method_441('debugwindow');
        {
            DebugMonitor.method_444({
                url:
                    (window as typeof window & { debugMonitorUsingHTML: boolean | undefined }).debugMonitorUsingHTML === true
                        ? 'clientjsdebug.html'
                        : (class_137.field_3978 as { id: number; name: string } & { value: string }).value + '/html5gamedebug.ws',
                field_674: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
            });
            DebugMonitor.method_448((): void => {
                if (DebugMonitor.isOpen()) {
                    field_6479 = true;
                    method_5047();
                }
            });
            DebugMonitor.method_447(field_6478 as number);
        }
    }

    // 780 obf: bootstrap.bxv._ujj
    static method_3556(): void {
        field_6479 = true;
        DebugMonitor.open();
    }

    // 780 obf: bootstrap.bxv._ujl
    static method_3555(): void {
        field_6479 = false;
        DebugMonitor.close();
    }

    // 780 obf: bootstrap.bxv._rn
    static method_567(): undefined {
        if (!field_6479) {
            return;
        }
    }

    // 780 obf: bootstrap.bxv._ij
    static mainDraw(): void {}

    // 780 obf: bootstrap.bxv._cqf
    static method_3793(): void {
        if (field_6478 !== undefined) {
            DebugMonitor.method_446(field_6478 as number);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    // 780 obf: bootstrap.bxv._ujn
    static method_3794(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (!field_6479) {
            return;
        }
        field_6482.push({
            method_6: TimeFormatter.method_3565(Date.now()),
            field_3993: arg0,
            opcode: arg1,
            field_3994: arg2,
            field_3995: arg3
        });
        if (field_6482.length > 10) {
            field_6482.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById('tab_cs_error_table');
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let var3 = field_6482.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6482[var3].method_6 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6482[var3].field_3993 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6482[var3].opcode + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6482[var3].field_3994 + '</td>';
                var2 += "<td style='padding-bottom:25px;'>" + field_6482[var3].field_3995 + '</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 780 obf: bootstrap.bxv._ujt
    static method_3784(): boolean {
        return field_6483;
    }

    // 780 obf: bootstrap.bxv._uju
    static method_3785(arg0: number, arg1: unknown): undefined {
        if (!field_6479) {
            return;
        }
        if (field_6484![arg0] === undefined) {
            field_6484![arg0] = {
                field_3993: arg1,
                field_3998: arg0,
                field_3996: 0,
                field_3997: 0,
                field_3985: 0,
                field_3: 0
            };
        }
        field_6484![arg0].field_3996++;
    }

    // 780 obf: bootstrap.bxv._ukc
    static method_3788(arg0: number): undefined {
        if (!field_6479) {
            return;
        }
        if (field_6484![arg0] === undefined) {
            return;
        }
        field_6484![arg0].field_3997++;
    }

    // 780 obf: bootstrap.bxv._ukd
    static method_3786(arg0: number, arg1: number): undefined {
        if (!field_6479) {
            return;
        }
        if (field_6484![arg0] === undefined) {
            return;
        }
        field_6484![arg0].field_3985++;
        field_6484![arg0].field_3 += arg1;
        field_6486.push({
            method_6: TimeFormatter.method_3565(Date.now()),
            field_3993: field_6484![arg0].field_3993,
            field_3998: arg0,
            field_3999: arg1
        });
        if (field_6486.length > 50) {
            field_6486.shift();
        }
        const var1 = (DebugMonitor.document as { getElementById: (arg0: string) => unknown }).getElementById(
            'tab_cs_profiling_recenttable'
        );
        if (var1 !== null) {
            let var2 =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let var3 = field_6486.length - 1; var3 >= 0; var3--) {
                var2 += '<tr>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6486[var3].method_6 + '</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6486[var3].field_3993 + '(' + field_6486[var3].field_3998 + ')</td>';
                var2 += "<td style='padding-bottom:5px;'>" + field_6486[var3].field_3999 + 'ms</td>';
                var2 += '</tr>';
            }
            (var1 as typeof var1 & { innerHTML: string }).innerHTML = var2;
        }
    }

    // 780 obf: bootstrap.bxv._ukg
    static method_3787(arg0: number): undefined {
        if (!field_6479) {
            return;
        }
        if (field_6485![arg0] === undefined) {
            field_6485![arg0] = {
                field_2152: ClientScriptOpCode.field_1493[arg0],
                field_3986: 0
            };
        }
        field_6485![arg0].field_3986++;
    }

    // 780 obf: bootstrap.bxv._ukj
    static method_3795(): boolean {
        return field_6487;
    }

    // 780 obf: bootstrap.bxv._ukl
    static method_3796(arg0: unknown[]): undefined {
        if (!field_6479 || !field_6487) {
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
