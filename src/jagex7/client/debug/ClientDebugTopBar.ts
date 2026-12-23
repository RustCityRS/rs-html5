// 858 bootstrap.sy (module 752)
import type { Client } from '../../../Client';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { ClientParameters } from '../ClientParameters';
import { SoundSystem } from '../../game/runetek5/audio/SoundSystem';
import { TimeFormatter } from '../../game/runetek5/time/TimeFormatter';
import { ClientScriptOpCode } from '../../game/runetek5/script/ClientScriptOpCode';

export class ClientDebugTopBar {
    static isOpen() {
        return j;
    }

    static init(gameClient: typeof Client) {
        a = LocalStoragePath.resolve('debugwindow');
        DebugMonitor.member3439({
            url:
                window.debugMonitorUsingHTML === true ? 'clientjsdebug.html' : ClientParameters.HTML5_CODEBASE.value + '/html5gamedebug.ws',
            member3440: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
        });
        DebugMonitor.member3444(() => {
            if (DebugMonitor.isOpen()) {
                j = true;
                n();
            }
        });
        DebugMonitor.member3443(a);
    }

    static member9991() {
        j = true;
        DebugMonitor.open();
    }

    static member9990() {
        j = false;
        DebugMonitor.close();
    }

    static mainLogic() {
        if (!j) {
            return;
        }
    }

    static mainDraw() {}

    static shutdown() {
        if (a !== undefined) {
            DebugMonitor.member3442(a);
        }
        if (DebugMonitor.isOpen()) {
            DebugMonitor.close();
        }
    }

    static member10249(I: string, H: number, G: string, F: Error | string) {
        if (!j) {
            return;
        }
        B.push({
            time: TimeFormatter.formatTime(Date.now()),
            trigger: I,
            opcode: H,
            error: G,
            jsError: F
        });
        if (B.length > 10) {
            B.shift();
        }
        const elementById = DebugMonitor.document.getElementById('tab_cs_error_table');
        if (elementById !== null) {
            let J =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Op code</td><td>Error</td><td>JS Error</td></tr>";
            for (let E = B.length - 1; E >= 0; E--) {
                J += '<tr>';
                J += "<td style='padding-bottom:25px;'>" + B[E].time + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].trigger + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].opcode + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].error + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].jsError + '</td>';
                J += '</tr>';
            }
            elementById.innerHTML = J;
        }
    }

    static member9651() {
        return u;
    }

    static member9652(F: number, E: string) {
        if (!j) {
            return;
        }
        if (m[F] === undefined) {
            m[F] = {
                trigger: E,
                scriptId: F,
                started: 0,
                failed: 0,
                completed: 0,
                totalMs: 0
            };
        }
        m[F].started++;
    }

    static member9656(E: number) {
        if (!j) {
            return;
        }
        if (m[E] === undefined) {
            return;
        }
        m[E].failed++;
    }

    static member9654(I: number, H: number) {
        if (!j) {
            return;
        }
        if (m[I] === undefined) {
            return;
        }
        m[I].completed++;
        m[I].totalMs += H;
        b.push({
            time: TimeFormatter.formatTime(Date.now()),
            trigger: m[I].trigger,
            scriptId: I,
            elapsedMs: H
        });
        if (b.length > 50) {
            b.shift();
        }
        const elementById = DebugMonitor.document.getElementById('tab_cs_profiling_recenttable');
        if (elementById !== null) {
            let G =
                "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Time</td><td>Trigger</td><td>Execution Time</td></tr>";
            for (let E = b.length - 1; E >= 0; E--) {
                G += '<tr>';
                G += "<td style='padding-bottom:5px;'>" + b[E].time + '</td>';
                G += "<td style='padding-bottom:5px;'>" + b[E].trigger + '(' + b[E].scriptId + ')</td>';
                G += "<td style='padding-bottom:5px;'>" + b[E].elapsedMs + 'ms</td>';
                G += '</tr>';
            }
            elementById.innerHTML = G;
        }
    }

    static member9655(E: number) {
        if (!j) {
            return;
        }
        if (k[E] === undefined) {
            k[E] = {
                name: ClientScriptOpCode.namesById[E],
                count: 0
            };
        }
        k[E].count++;
    }

    static member10259() {
        return h;
    }

    static member10260(G: string[]) {
        if (!j || !h) {
            return;
        }
        const elementById = DebugMonitor.document.getElementById('tab_misc_debug_table');
        let H = '';
        for (let E = 0; E < G.length; E++) {
            H += "<tr><td style='background-color:#333333;padding-bottom:5px;'>" + G[E] + '</td></tr>';
        }
        elementById.innerHTML = H;
    }
}

let a: string;
let j = false;
interface DebugTab {
    panelId: string;
    linkId: string;
}

interface ScriptProfile {
    trigger: string;
    scriptId: number;
    started: number;
    failed: number;
    completed: number;
    totalMs: number;
}

interface OpcodeProfile {
    name: string;
    count: number;
}

interface ScriptError {
    time: string;
    trigger: string;
    opcode: number;
    error: string;
    jsError: Error | string;
}

interface RecentScript {
    time: string;
    trigger: string;
    scriptId: number;
    elapsedMs: number;
}

const A: Record<string, DebugTab> = {
    member10240: {
        panelId: 'tab_profiling',
        linkId: 'topBarProfilingLink'
    },
    member10243: {
        panelId: 'tab_cs_errors',
        linkId: 'topbarCSErrorsLink'
    },
    member10244: {
        panelId: 'tab_cs_profiling',
        linkId: 'topbarCSProfilingLink'
    },
    member10245: {
        panelId: 'tab_cs_debug',
        linkId: 'topbarCSDebugLink'
    },
    member10246: {
        panelId: 'tab_audio_debug',
        linkId: 'topbarAudioDebugLink'
    },
    member10247: {
        panelId: 'tab_misc_debug',
        linkId: 'topbarMiscDebugLink'
    }
};

function n() {
    for (const E in A) {
        e(A[E]);
    }
    DebugMonitor.document.getElementById('tab_cs_profiling_status').onclick = onclick;
    DebugMonitor.document.getElementById('tab_cs_profiling_recentbutton').onclick = () => {
        o('tab_cs_profiling_recentdiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostrunbutton').onclick = () => {
        c();
        o('tab_cs_profiling_mostrundiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostcostlybutton').onclick = () => {
        s();
        o('tab_cs_profiling_mostcostlydiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostopsbutton').onclick = () => {
        g();
        o('tab_cs_profiling_mostopsdiv');
    };
    DebugMonitor.document.getElementById('tab_audio_debug_status').onclick = () => {
        SoundSystem.member3999();
    };
    DebugMonitor.document.getElementById('tab_audio_debug_locations_button').onclick = () => {
        SoundSystem.member4002();
    };
    DebugMonitor.document.getElementById('tab_audio_debug_instances_freeze').onclick = () => {
        SoundSystem.member4007();
    };
    DebugMonitor.document.getElementById('tab_misc_debug_status').onclick = y;
}
function e(E: DebugTab) {
    DebugMonitor.document.getElementById(E.linkId).onclick = () => {
        q(E);
    };
}
function q(E: DebugTab) {
    t();
    DebugMonitor.document.getElementById(E.panelId).style.display = 'block';
}
function t() {
    for (const F in A) {
        const E = A[F];
        DebugMonitor.document.getElementById(E.panelId).style.display = 'none';
    }
}
const B: ScriptError[] = [];
let u = false;
let m: (ScriptProfile | undefined)[] | undefined;
let k: (OpcodeProfile | undefined)[] | undefined;
const b: RecentScript[] = [];

function onclick() {
    if (u) {
        d();
    } else {
        C();
    }
}
function C() {
    m = new Array(5000);
    k = new Array(ClientScriptOpCode.maxOpcode + 1);
    u = true;
    DebugMonitor.document.getElementById('tab_cs_profiling_status').textContent = 'ENABLED';
    DebugMonitor.document.getElementById('tab_cs_profiling_status').style.color = 'green';
}
function d() {
    m = undefined;
    k = undefined;
    u = false;
    DebugMonitor.document.getElementById('tab_cs_profiling_status').textContent = 'DISABLED';
    DebugMonitor.document.getElementById('tab_cs_profiling_status').style.color = 'red';
}
function o(E: string) {
    DebugMonitor.document.getElementById('tab_cs_profiling_recentdiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostrundiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostcostlydiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostopsdiv').style.display = 'none';
    DebugMonitor.document.getElementById(E).style.display = 'block';
}
function c() {
    if (!u) {
        return;
    }
    const G = m.slice(0);
    G.sort((J, I) => {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.completed - J.completed;
    });
    const elementById = DebugMonitor.document.getElementById('tab_cs_profiling_mostruntable');
    if (elementById !== null) {
        let H =
            "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Trigger</td><td>Trigger starts</td><td>Trigger pauses</td><td>Trigger finishes</td><td>Total time</td><td>Average time</td></tr>";
        for (let E = 0; E < 100; E++) {
            if (G[E] === undefined) {
                break;
            }
            H += '<tr>';
            H += "<td style='padding-bottom:5px;'>" + G[E].trigger + '(' + G[E].scriptId + ')</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].started + '</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].failed + '</td>';
            H += "<td style='padding-bottom:5px;font-weight:bold;'>" + G[E].completed + '</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].totalMs + 'ms</td>';
            H += "<td style='padding-bottom:5px;'>" + Math.round(G[E].totalMs / G[E].completed) + 'ms</td>';
            H += '</tr>';
        }
        elementById.innerHTML = H;
    }
}
function s() {
    if (!u) {
        return;
    }
    const F = m.slice(0);
    F.sort((J, I) => {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.totalMs - J.totalMs;
    });
    const elementById = DebugMonitor.document.getElementById('tab_cs_profiling_mostcostlytable');
    if (elementById !== null) {
        let G =
            "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Trigger</td><td>Trigger starts</td><td>Trigger pauses</td><td>Trigger finishes</td><td>Total time</td><td>Average time</td></tr>";
        for (let E = 0; E < 100; E++) {
            if (F[E] === undefined) {
                break;
            }
            G += '<tr>';
            G += "<td style='padding-bottom:5px;'>" + F[E].trigger + '(' + F[E].scriptId + ')</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].started + '</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].failed + '</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].completed + '</td>';
            G += "<td style='padding-bottom:5px;font-weight:bold;'>" + F[E].totalMs + 'ms</td>';
            G += "<td style='padding-bottom:5px;'>" + Math.round(F[E].totalMs / F[E].completed) + 'ms</td>';
            G += '</tr>';
        }
        elementById.innerHTML = G;
    }
}
function g() {
    if (!u) {
        return;
    }
    const F = k.slice(0);
    F.sort((J, I) => {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.count - J.count;
    });
    const elementById = DebugMonitor.document.getElementById('tab_cs_profiling_mostopstable');
    let G = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let E = 0; E < 100; E++) {
        if (F[E] === undefined) {
            break;
        }
        G += '<tr>';
        G += "<td style='padding-bottom:5px;'>" + F[E].name + '</td>';
        G += "<td style='padding-bottom:5px;'>" + F[E].count + '</td>';
        G += '</tr>';
    }
    elementById.innerHTML = G;
}
let h = false;

function y() {
    if (h) {
        D();
    } else {
        x();
    }
}
function x() {
    h = true;
    DebugMonitor.document.getElementById('tab_misc_debug_status').textContent = 'ENABLED';
    DebugMonitor.document.getElementById('tab_misc_debug_status').style.color = 'green';
}
function D() {
    h = false;
    DebugMonitor.document.getElementById('tab_misc_debug_status').textContent = 'DISABLED';
    DebugMonitor.document.getElementById('tab_misc_debug_status').style.color = 'red';
}
