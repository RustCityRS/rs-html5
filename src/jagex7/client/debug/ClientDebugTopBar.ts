// 858 bootstrap.sy (module 752)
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
    static init(E) {
        z = E;
        a = LocalStoragePath.resolve('debugwindow');
        DebugMonitor.member3439({
            url:
                window.debugMonitorUsingHTML === true ? 'clientjsdebug.html' : ClientParameters.HTML5_CODEBASE.value + '/html5gamedebug.ws',
            member3440: 'height=800,location=no,menubar=no,status=no,toolbar=no,width=600'
        });
        DebugMonitor.member3444(function () {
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
    static member10249(I, H, G, F) {
        if (!j) {
            return;
        }
        B.push({
            member2772: TimeFormatter.member9346(Date.now()),
            member10250: I,
            opcode: H,
            member10251: G,
            member10252: F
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
                J += "<td style='padding-bottom:25px;'>" + B[E].member2772 + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].member10250 + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].opcode + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].member10251 + '</td>';
                J += "<td style='padding-bottom:25px;'>" + B[E].member10252 + '</td>';
                J += '</tr>';
            }
            elementById.innerHTML = J;
        }
    }
    static member9651() {
        return u;
    }
    static member9652(F, E) {
        if (!j) {
            return;
        }
        if (m[F] === undefined) {
            m[F] = {
                member10250: E,
                member10253: F,
                member10254: 0,
                member10255: 0,
                member10256: 0,
                member0: 0
            };
        }
        m[F].member10254++;
    }
    static member9656(E) {
        if (!j) {
            return;
        }
        if (m[E] === undefined) {
            return;
        }
        m[E].member10255++;
    }
    static member9654(I, H) {
        if (!j) {
            return;
        }
        if (m[I] === undefined) {
            return;
        }
        m[I].member10256++;
        m[I].member0 += H;
        b.push({
            member2772: TimeFormatter.member9346(Date.now()),
            member10250: m[I].member10250,
            member10253: I,
            member10257: H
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
                G += "<td style='padding-bottom:5px;'>" + b[E].member2772 + '</td>';
                G += "<td style='padding-bottom:5px;'>" + b[E].member10250 + '(' + b[E].member10253 + ')</td>';
                G += "<td style='padding-bottom:5px;'>" + b[E].member10257 + 'ms</td>';
                G += '</tr>';
            }
            elementById.innerHTML = G;
        }
    }
    static member9655(E) {
        if (!j) {
            return;
        }
        if (k[E] === undefined) {
            k[E] = {
                member6589: ClientScriptOpCode.namesById[E],
                member10258: 0
            };
        }
        k[E].member10258++;
    }
    static member10259() {
        return h;
    }
    static member10260(G) {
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
let z;
var a;
var j = false;
const A = {
    member10240: {
        member10241: 'tab_profiling',
        member10242: 'topBarProfilingLink'
    },
    member10243: {
        member10241: 'tab_cs_errors',
        member10242: 'topbarCSErrorsLink'
    },
    member10244: {
        member10241: 'tab_cs_profiling',
        member10242: 'topbarCSProfilingLink'
    },
    member10245: {
        member10241: 'tab_cs_debug',
        member10242: 'topbarCSDebugLink'
    },
    member10246: {
        member10241: 'tab_audio_debug',
        member10242: 'topbarAudioDebugLink'
    },
    member10247: {
        member10241: 'tab_misc_debug',
        member10242: 'topbarMiscDebugLink'
    }
};
let v = A.member10240;
var n = function () {
    for (let E in A) {
        e(A[E]);
    }
    DebugMonitor.document.getElementById('tab_cs_profiling_status').onclick = onclick;
    DebugMonitor.document.getElementById('tab_cs_profiling_recentbutton').onclick = function () {
        o('tab_cs_profiling_recentdiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostrunbutton').onclick = function () {
        c();
        o('tab_cs_profiling_mostrundiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostcostlybutton').onclick = function () {
        s();
        o('tab_cs_profiling_mostcostlydiv');
    };
    DebugMonitor.document.getElementById('tab_cs_profiling_mostopsbutton').onclick = function () {
        g();
        o('tab_cs_profiling_mostopsdiv');
    };
    DebugMonitor.document.getElementById('tab_audio_debug_status').onclick = function () {
        SoundSystem.member3999();
    };
    DebugMonitor.document.getElementById('tab_audio_debug_locations_button').onclick = function () {
        SoundSystem.member4002();
    };
    DebugMonitor.document.getElementById('tab_audio_debug_instances_freeze').onclick = function () {
        SoundSystem.member4007();
    };
    DebugMonitor.document.getElementById('tab_misc_debug_status').onclick = y;
};
var e = function (E) {
    DebugMonitor.document.getElementById(E.member10242).onclick = function () {
        q(E);
    };
};
var q = function (E) {
    t();
    DebugMonitor.document.getElementById(E.member10241).style.display = 'block';
    v = E;
};
var t = function () {
    for (let F in A) {
        const E = A[F];
        DebugMonitor.document.getElementById(E.member10241).style.display = 'none';
    }
};
var B = new Array(0);
var u = false;
var m = undefined;
var k = undefined;
var b = new Array(0);
var onclick = function () {
    if (u) {
        d();
    } else {
        C();
    }
};
var C = function () {
    m = new Array(5000);
    k = new Array(ClientScriptOpCode.maxOpcode + 1);
    u = true;
    DebugMonitor.document.getElementById('tab_cs_profiling_status').textContent = 'ENABLED';
    DebugMonitor.document.getElementById('tab_cs_profiling_status').style.color = 'green';
};
var d = function () {
    m = undefined;
    k = undefined;
    u = false;
    DebugMonitor.document.getElementById('tab_cs_profiling_status').textContent = 'DISABLED';
    DebugMonitor.document.getElementById('tab_cs_profiling_status').style.color = 'red';
};
var o = function (E) {
    DebugMonitor.document.getElementById('tab_cs_profiling_recentdiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostrundiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostcostlydiv').style.display = 'none';
    DebugMonitor.document.getElementById('tab_cs_profiling_mostopsdiv').style.display = 'none';
    DebugMonitor.document.getElementById(E).style.display = 'block';
};
var c = function () {
    if (!u) {
        return;
    }
    const G = m.slice(0);
    G.sort(function (J, I) {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.member10256 - J.member10256;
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
            H += "<td style='padding-bottom:5px;'>" + G[E].member10250 + '(' + G[E].member10253 + ')</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].member10254 + '</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].member10255 + '</td>';
            H += "<td style='padding-bottom:5px;font-weight:bold;'>" + G[E].member10256 + '</td>';
            H += "<td style='padding-bottom:5px;'>" + G[E].member0 + 'ms</td>';
            H += "<td style='padding-bottom:5px;'>" + Math.round(G[E].member0 / G[E].member10256) + 'ms</td>';
            H += '</tr>';
        }
        elementById.innerHTML = H;
    }
};
var s = function () {
    if (!u) {
        return;
    }
    const F = m.slice(0);
    F.sort(function (J, I) {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.member0 - J.member0;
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
            G += "<td style='padding-bottom:5px;'>" + F[E].member10250 + '(' + F[E].member10253 + ')</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].member10254 + '</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].member10255 + '</td>';
            G += "<td style='padding-bottom:5px;'>" + F[E].member10256 + '</td>';
            G += "<td style='padding-bottom:5px;font-weight:bold;'>" + F[E].member0 + 'ms</td>';
            G += "<td style='padding-bottom:5px;'>" + Math.round(F[E].member0 / F[E].member10256) + 'ms</td>';
            G += '</tr>';
        }
        elementById.innerHTML = G;
    }
};
var g = function () {
    if (!u) {
        return;
    }
    const F = k.slice(0);
    F.sort(function (J, I) {
        if (J === undefined && I === undefined) {
            return 0;
        } else if (J === undefined) {
            return 1;
        } else if (I === undefined) {
            return -1;
        }
        return I.member10258 - J.member10258;
    });
    const elementById = DebugMonitor.document.getElementById('tab_cs_profiling_mostopstable');
    let G = "<tr style='background-color:#555555;color:#FF8000;font-size:medium;'><td>Op Name</td><td>Run count</td></tr>";
    for (let E = 0; E < 100; E++) {
        if (F[E] === undefined) {
            break;
        }
        G += '<tr>';
        G += "<td style='padding-bottom:5px;'>" + F[E].member6589 + '</td>';
        G += "<td style='padding-bottom:5px;'>" + F[E].member10258 + '</td>';
        G += '</tr>';
    }
    elementById.innerHTML = G;
};
var h = false;
var y = function () {
    if (h) {
        D();
    } else {
        x();
    }
};
var x = function () {
    h = true;
    DebugMonitor.document.getElementById('tab_misc_debug_status').textContent = 'ENABLED';
    DebugMonitor.document.getElementById('tab_misc_debug_status').style.color = 'green';
};
var D = function () {
    h = false;
    DebugMonitor.document.getElementById('tab_misc_debug_status').textContent = 'DISABLED';
    DebugMonitor.document.getElementById('tab_misc_debug_status').style.color = 'red';
};
