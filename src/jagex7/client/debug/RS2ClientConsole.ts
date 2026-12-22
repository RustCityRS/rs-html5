// 858 bootstrap.bga (module 712)
import { ServerPorts } from '../../game/runetek5/network/ServerPorts';
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { ConsoleOption } from '../../game/runetek5/clientoptions/options/ConsoleOption';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { ModeWhere } from '../../constants/ModeWhere';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { StringTools } from '../../core/stringtools/StringTools';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { quat4 } from '../../glMatrix/quat4';
import { CameraHelpers } from '../../game/runetek5/camera/CameraHelpers';
import { WorldSwitcher } from '../login/WorldSwitcher';
import { GameShell } from '../../framework/baseapp/GameShell';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
export class RS2ClientConsole {
    declare static mainLogic: typeof A;
    declare static mainDraw: typeof B;
    declare static addMessage: typeof addMessage;
    declare static member9103: typeof j;
    declare static executeCommand: typeof executeCommand;
    static isOpen() {
        return u;
    }
    static init(R) {
        client = R;
        o = client.rt7Core.member3611;
        v = document;
        E = new Array(500);
        for (let Q = 0; Q < E.length; Q++) {
            E[Q] = '';
        }
        addMessage(LocalisedText.member6696[client.clientParameters.LANG.value.id]);
    }
    static member9618(Q) {
        b = Q;
        s = b.length;
    }
}
var client;
let o;
let v;
const g = 350;
const q = '\\/.:, _-+[]~@';
const e = 'Success';
const C = 'Failure';
const G = 20;
const y = 15;
let M = 0;
let N = null;
const D = new Float64Array(3);
var u = false;
var E = null;
let d = 0;
let c = 0;
var b = '';
let x = 0;
let s = 0;
let k;
let t = -1;
let O;
let m = false;
const J = function () {
    if (E === null) {
        RS2ClientConsole.init(client);
    }
    u = true;
    M = 0;
    z = v.onpaste;
    v.onpaste = onpaste;
};
const L = function () {
    u = false;
    client.interfaceManager.member9119();
    v.onpaste = z;
};
var z;
var onpaste = function (Q) {
    if (Q !== undefined && Q.clipboardData !== undefined) {
        const R = Q.clipboardData.getData('text/plain');
        if (R !== undefined) {
            H(R.split('\n'));
        }
    }
};
const A = function () {
    const W = client.interfaceManager.member9117();
    const Q = client.interfaceManager.member9118();
    if (!m && Keyboard.member3103(Keyboard.member3087)) {
        m = true;
        if (
            (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.member3105()) &&
            Keyboard.member3104() &&
            BrowserRuntime.debug
        ) {
            const aa = LocalStoragePath.resolve('debugconsole');
            if (localStorage[aa + 'directlogin.username'] !== undefined) {
                const V = localStorage[aa + 'directlogin.username'];
                const ad = r(localStorage[aa + 'directlogin.password']);
                if (client.loginManager.isLoginInProgress()) {
                    client.loginManager.cancelLogin();
                }
                client.loginManager.requestLogin(V, ad, '', true);
                addMessage('Attempting direct login as: ' + V);
            } else {
                addMessage('No previous direct login attempt found - please login manually the first time');
            }
        } else if (!u) {
            if (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.member3105()) {
                J();
            } else {
                client.chatHistory.addGameMessage(LocalisedText.member6697[client.clientParameters.LANG.value.id]);
            }
        } else if (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.member3105()) {
            L();
        }
    } else if (!Keyboard.member3103(Keyboard.member3087)) {
        m = false;
    }
    const userDetails = client.getUserDetails();
    if (userDetails !== undefined && (client.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || userDetails.member7909() >= 2)) {
        if (Keyboard.isLeftControlDown() && Keyboard.member3104()) {
            const player = userDetails.getPlayer();
            if (player !== undefined) {
                const coordGrid = new CoordGrid();
                player.member7719(coordGrid, false);
                const Z = client.interfaceManager.member9115();
                if (Z !== 0) {
                    j(coordGrid.level - Z, coordGrid.x, coordGrid.z);
                }
            }
        }
    }
    if (!u) {
        return;
    }
    if (M < 102) {
        M += 6;
    }
    if (t != -1) {
        if (k < Date.now()) {
            for (let T = t; T < O.length; T++) {
                if (O[T].startsWith('pause')) {
                    let R = 5;
                    try {
                        R = parseInt(O[T].substring(6));
                    } catch (S) {}
                    addMessage('Pausing for ' + R + ' seconds...');
                    t = T + 1;
                    k = Date.now() + R * 1000;
                    return;
                } else {
                    b = O[T];
                    a(false);
                }
            }
            t = -1;
        }
    }
    if (client.interfaceManager.member9115() !== 0) {
        c -= Math.floor(client.interfaceManager.member9115() * 5);
        if (c >= d) {
            c = d - 1;
        } else if (c < 0) {
            c = 0;
        }
    }
    for (let Y = 0; Y < Q; Y++) {
        const U = W[Y];
        if (U.keyCode === Keyboard.member3082) {
            a(false);
        } else if (U.keyCode === Keyboard.member3078) {
            a(true);
        } else if (U.keyCode === Keyboard.member3083 && s > 0) {
            b = b.substring(0, s - 1) + b.substring(s);
            s--;
        } else if (U.keyCode === Keyboard.member3098 && s < b.length) {
            b = b.substring(0, s) + b.substring(s + 1);
        } else if (U.keyChar === 0) {
            if (U.keyCode === Keyboard.member3093 && s > 0) {
                s--;
            } else if (U.keyCode === Keyboard.member3094 && s < b.length) {
                s++;
            } else if (U.keyCode === Keyboard.member3099) {
                s = 0;
            } else if (U.keyCode === Keyboard.member3100) {
                s = b.length;
            } else if (U.keyCode === Keyboard.member3101) {
                if (U.member3113) {
                    c += 5;
                    if (c >= d) {
                        c = d - 1;
                    }
                } else if (x < E.length) {
                    x++;
                    h();
                    s = b.length;
                }
            } else if (U.keyCode === Keyboard.member3102) {
                if (U.member3113) {
                    c -= 5;
                    if (c < 0) {
                        c = 0;
                    }
                } else if (x > 0) {
                    x--;
                    h();
                    s = b.length;
                }
            }
        } else if (StringTools.member3694(U.keyChar) || q.indexOf(String.fromCharCode(U.keyChar)) !== -1) {
            b = b.substring(0, s) + String.fromCharCode(U.keyChar) + b.substring(s);
            s++;
        }
    }
    client.interfaceManager.member9119();
};
RS2ClientConsole.mainLogic = A;
var h = function () {
    if (x > 0) {
        let R = 0;
        for (let Q = 0; Q < E.length; Q++) {
            if (E[Q].indexOf('--> ') !== -1 && ++R === x) {
                b = E[Q].substring(E[Q].indexOf('>') + 2);
                break;
            }
        }
    } else {
        b = '';
    }
};
const B = function () {
    if (!u) {
        return;
    }
    if (N === null) {
        const groupId = HardCodedSprites.member5998.member5989.groupId;
        if (groupId !== -1) {
            N = client.fontProvider.member3610(groupId);
        }
    }
    const canvasWidth = client.rt7Core.getCanvasWidth();
    const ad = client.rt7Core.getCanvasHeight();
    client.rt7Core.setClipping(0, 0, canvasWidth, g);
    o.member3598(0, 0, canvasWidth, g, (3351159 << 8) | M, 0, 0, 0, 0, null, M === 255);
    o.member3598(0, g - G, canvasWidth, g - G + 1, 4294967295, 0, 0, 0, 0, null, M === 255);
    const X = (g - y) / y;
    if (d > 0) {
        const ac = g - 4 - y - 9;
        const ab = (X * ac) / (X + d - 1);
        let ae = 4;
        if (d > 1) {
            ae += ((d - 1 - c) * (ac - ab)) / (d - 1);
        }
        o.member3598(canvasWidth - 16, ae, canvasWidth - 4, ae + ab, (16777215 << 8) | M, 0, 0, 0, 0, null, M === 255);
        if (N !== null) {
            for (let W = c; W < c + X && W < d; W++) {
                const S = E[W].split('\b');
                const U = (canvasWidth - 8 - 16) / S.length;
                for (let T = 0; T < S.length; T++) {
                    const V = 8 + T * U;
                    FontRenderer.member3575(
                        F(S[T]),
                        V,
                        g - G - (W - c) * y,
                        N,
                        -1,
                        -1,
                        TextAlignment.member3565,
                        TextAlignment.member3567,
                        0,
                        0,
                        4294967295,
                        255,
                        null,
                        null
                    );
                }
            }
        }
    }
    if (N !== null) {
        const R = new Date(client.getBuildTimeEpoch() * 1000);
        FontRenderer.member3575(
            'Build: ' + client.getBuildMajor() + ':' + client.getBuildMinor() + '/JS',
            canvasWidth - 25,
            g - G * 2,
            N,
            -1,
            -1,
            TextAlignment.member3567,
            TextAlignment.member3567,
            0,
            0,
            4294967295,
            255,
            null,
            null
        );
        FontRenderer.member3575(
            'Build Time: ' + R.toLocaleString(),
            canvasWidth - 25,
            g - G,
            N,
            -1,
            -1,
            TextAlignment.member3567,
            TextAlignment.member3567,
            0,
            0,
            4294967295,
            255,
            null,
            null
        );
        FontRenderer.member3575(
            '--> ' + F(b),
            10,
            g - G + 3,
            N,
            -1,
            -1,
            TextAlignment.member3565,
            TextAlignment.member3565,
            0,
            0,
            4294967295,
            255,
            null,
            null
        );
        if (document.hasFocus() && client.gameStateManager.getGameCycle() % 30 > 15) {
            const Z = 10 + FontRenderer.member3580('--> ' + F(b).substring(0, s), N, null);
            const Y = g - 15;
            o.member3598(Z, Y, Z + 1, Y + 12, 4294967295, 0, 0, 0, 0, null, true);
        }
    }
    o.member1630();
};
RS2ClientConsole.mainDraw = B;
var F = function (V) {
    let U = null;
    const T = V.indexOf('--> ');
    if (T >= 0) {
        U = V.substring(0, T + 4);
        V = V.substring(T + 4);
    }
    if (V.substring(0, 12) === 'directlogin ') {
        const S = V.indexOf(' ', 12);
        if (S >= 0) {
            const R = V.length;
            V = V.substring(0, S + 1);
            for (let Q = S + 1; Q < R; Q++) {
                V += '*';
            }
        }
    }
    if (U !== null) {
        return U + V;
    } else {
        return V;
    }
};
var addMessage = function (T) {
    if (E === null) {
        RS2ClientConsole.init(client);
    }
    const R = new Date();
    const S = R.getHours() + ':' + R.getMinutes() + ':' + R.getSeconds();
    for (let Q = d; Q > 0; Q--) {
        E[Q] = E[Q - 1];
    }
    E[0] = S + ': ' + T;
    if (d < E.length - 1) {
        d++;
        if (c > 0) {
            c++;
        }
    }
};
RS2ClientConsole.addMessage = addMessage;
var H = function (Q) {
    if (Q.length > 1) {
        for (let T = 0; T < Q.length; T++) {
            if (Q[T].startsWith('pause')) {
                let S = 5;
                try {
                    S = parseInt(Q[T].substring(6));
                } catch (R) {}
                addMessage('Pausing for ' + S + ' seconds...');
                O = Q;
                t = T + 1;
                k = Date.now() + S * 1000;
                return;
            } else {
                b = Q[T];
                a(false);
            }
        }
    } else {
        b += Q[0];
        s += Q[0].length;
    }
};
var j = function (T, Q, R) {
    const S = 'tele ' + T + ',' + (Q >> 6) + ',' + (R >> 6) + ',' + (Q & 63) + ',' + (R & 63);
    console.log(S);
    executeCommand(S, true, false);
};
RS2ClientConsole.member9103 = j;
var a = function (Q) {
    b = b.trim();
    s = b.length;
    if (b.length === 0) {
        return;
    }
    addMessage('--> ' + b);
    executeCommand(b, false, Q);
    x = 0;
    if (!Q) {
        s = 0;
        b = '';
    }
};
var r = function (Q) {
    return Q.replace(/[a-zA-Z]/g, function (R) {
        return String.fromCharCode((R <= 'Z' ? 90 : 122) >= (R = R.charCodeAt(0) + 13) ? R : R - 26);
    });
};
var executeCommand = function (command, ab, ak) {
    command = command.toLowerCase();
    try {
        if (command === 'commands' || command === 'help') {
            addMessage('commands - This command');
            addMessage('cls - Clear console');
            addMessage('displayfps - Toggle FPS and other information');
            addMessage('getcamerapos - Print location and direction of camera for use in bug reports');
            return;
        }
        if (command === 'cls') {
            d = 0;
            c = 0;
            return;
        }
        if (command === 'displayfps') {
            client.debugOverlay.toggleOpen();
            if (client.debugOverlay.isOpen()) {
                addMessage('FPS on');
            } else {
                addMessage('FPS off');
            }
            return;
        }
        if (command === 'getcamerapos') {
            const aj = client.mainLogicManager.member8953();
            if (aj.ready()) {
                const Y = quat4.create();
                aj.member8809(Y);
                const ah = CameraHelpers.member4673(Y);
                addMessage('Camera look: xa: ' + ah.member4674 + ', ya:' + ah.member4675);
                const userDetails = client.getUserDetails();
                if (userDetails !== undefined) {
                    const player = userDetails.getPlayer();
                    if (player !== undefined) {
                        const coordGrid = new CoordGrid();
                        player.member7719(coordGrid, false);
                        addMessage(
                            'Player pos: ' +
                                coordGrid.level +
                                ',' +
                                Math.floor(coordGrid.x / 64) +
                                ',' +
                                Math.floor(coordGrid.z / 64) +
                                ',' +
                                (coordGrid.x % 64) +
                                ',' +
                                (coordGrid.z % 64)
                        );
                    }
                }
                return;
            } else {
                addMessage('Camera not available yet');
            }
        }
    } catch (aa) {
        addMessage('There was an error executing the command.');
        return;
    }
    const U = command.split(' ');
    const ai = client.getUserDetails();
    if (client.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || (ai !== undefined && ai.member7909() >= 2)) {
        const connection = client.connectionManager.getWorldConnection();
        if (command === 'debug') {
            if (client.debugTopBar.isOpen()) {
                client.debugTopBar.member9990();
            } else {
                client.debugTopBar.member9991();
            }
            return;
        } else if (command === 'debugcamera') {
            client.mainLogicManager.member8949();
            return;
        } else if (command === 'disable2d') {
            o.member3766();
            return;
        } else if (U.length >= 3 && U[0] === 'directlogin') {
            let af = '';
            if (U.length >= 4) {
                af = U[3];
            }
            if (client.loginManager.isLoginInProgress()) {
                client.loginManager.cancelLogin();
            }
            client.loginManager.requestLogin(U[1], U[2], af, true);
            const Q = LocalStoragePath.resolve('debugconsole');
            localStorage[Q + 'directlogin.username'] = U[1];
            localStorage[Q + 'directlogin.password'] = r(U[2]);
            return;
        } else if (U.length >= 3 && U[0] === 'setlobby') {
            if (connection.isConnected()) {
                addMessage(C);
                return;
            }
            try {
                var W = parseInt(U[1]);
                W += 1099;
            } catch (aa) {
                addMessage(C);
                return;
            }
            let ag = U[2].trim();
            ag += '.runescape.com';
            const ad = client.clientParameters.MODEWHERE.value;
            const T = ServerPorts.member9184(ad, ServerPorts.member9182.LOBBY, W);
            const S = ServerPorts.member9183(ad, ServerPorts.member9182.LOBBY, W);
            WorldSwitcher.setLobby(ag, W, T, S);
            addMessage(e);
            return;
        } else if (U.length >= 3 && U[0] === 'setmediastream') {
            if (connection.isConnected()) {
                addMessage(C);
                return;
            }
            const stream = WorldSwitcher.member9977();
            const streamId = Number(U[1]) + 1099;
            if (!stream || !Number.isInteger(streamId)) {
                addMessage(C);
                return;
            }
            stream.member9937(U[2].trim() + '.runescape.com');
            stream.setWorldID(streamId);
            client.js5ResourceProvider.setEndpoints(undefined, stream.getHTTPURL());
            client.js5ResourceProvider.resetHttpMasterIndex();
            addMessage(e);
            return;
        } else if (command === 'clientdrop') {
            client.connectionManager.member9992();
        } else if (command === 'errortest') {
            throw new Error('1785 ');
        } else if (command === 'togglefilteredfps') {
            GameShell.member3545();
            if (GameShell.member3546()) {
                addMessage('Filtering FPS data');
            } else {
                addMessage('Not filtering FPS data');
            }
            return;
        }
        if (connection.isConnected()) {
            const Z = connection.createGameMessage(ClientProt.CLIENT_CHEAT);
            Z.packet.p1(command.length + 3);
            Z.packet.p1(ab ? 1 : 0);
            Z.packet.p1(ak ? 1 : 0);
            Z.packet.pjstr(command);
            connection.sendClientMessage(Z);
        }
    }
};
RS2ClientConsole.executeCommand = executeCommand;
