// 858 bootstrap.bga (module 712)
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import type { Client } from '../../../Client';
import type { GUIManager } from '../../graphics/runetek7/gui/GUIManager';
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
    static mainLogic() {
        const W = client.interfaceManager.getKeyPressEvents();
        const Q = client.interfaceManager.getKeyPressCount();
        if (!m && Keyboard.isKeyDown(Keyboard.KEY_BACKQUOTE)) {
            m = true;
            if (
                (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.isAltDown()) &&
                Keyboard.isShiftDown() &&
                BrowserRuntime.debug
            ) {
                const aa = LocalStoragePath.resolve('debugconsole');
                if (localStorage[aa + 'directlogin.username'] !== undefined) {
                    const V: string = localStorage[aa + 'directlogin.username'];
                    const ad = r(localStorage[aa + 'directlogin.password']);
                    if (client.loginManager.isLoginInProgress()) {
                        client.loginManager.cancelLogin();
                    }
                    client.loginManager.requestLogin(V, ad, '', true);
                    RS2ClientConsole.addMessage('Attempting direct login as: ' + V);
                } else {
                    RS2ClientConsole.addMessage('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!u) {
                if (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.isAltDown()) {
                    J();
                } else {
                    client.chatHistory.addGameMessage(LocalisedText._DEVELOPER_CONSOLE_SHORTCUT_INFO[client.clientParameters.LANG.value.id]);
                }
            } else if (client.getOptions().consoleOption.getValue() == ConsoleOption.member3710 || Keyboard.isAltDown()) {
                L();
            }
        } else if (!Keyboard.isKeyDown(Keyboard.KEY_BACKQUOTE)) {
            m = false;
        }
        const userDetails = client.getUserDetails();
        if (userDetails !== undefined && (client.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || userDetails.getStaffModLevel() >= 2)) {
            if (Keyboard.isLeftControlDown() && Keyboard.isShiftDown()) {
                const player = userDetails.getPlayer();
                if (player !== undefined) {
                    const coordGrid = new CoordGrid();
                    player.member7719(coordGrid, false);
                    const Z = client.interfaceManager.getMouseWheelRotation();
                    if (Z !== 0) {
                        RS2ClientConsole.member9103(coordGrid.level - Z, coordGrid.x, coordGrid.z);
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
                        RS2ClientConsole.addMessage('Pausing for ' + R + ' seconds...');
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
        if (client.interfaceManager.getMouseWheelRotation() !== 0) {
            c -= Math.floor(client.interfaceManager.getMouseWheelRotation() * 5);
            if (c >= d) {
                c = d - 1;
            } else if (c < 0) {
                c = 0;
            }
        }
        for (let Y = 0; Y < Q; Y++) {
            const U = W[Y];
            if (U.keyCode === Keyboard.KEY_ENTER) {
                a(false);
            } else if (U.keyCode === Keyboard.KEY_TAB) {
                a(true);
            } else if (U.keyCode === Keyboard.KEY_BACKSPACE && s > 0) {
                b = b.substring(0, s - 1) + b.substring(s);
                s--;
            } else if (U.keyCode === Keyboard.KEY_DELETE && s < b.length) {
                b = b.substring(0, s) + b.substring(s + 1);
            } else if (U.keyChar === 0) {
                if (U.keyCode === Keyboard.KEY_LEFT && s > 0) {
                    s--;
                } else if (U.keyCode === Keyboard.KEY_RIGHT && s < b.length) {
                    s++;
                } else if (U.keyCode === Keyboard.KEY_HOME) {
                    s = 0;
                } else if (U.keyCode === Keyboard.KEY_END) {
                    s = b.length;
                } else if (U.keyCode === Keyboard.KEY_PAGE_UP) {
                    if (U.shiftDown) {
                        c += 5;
                        if (c >= d) {
                            c = d - 1;
                        }
                    } else if (x < E.length) {
                        x++;
                        h();
                        s = b.length;
                    }
                } else if (U.keyCode === Keyboard.KEY_PAGE_DOWN) {
                    if (U.shiftDown) {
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
        client.interfaceManager.clearKeyEvents();
    }

    static mainDraw() {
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
        client.rt7Core.getCanvasHeight();
        client.rt7Core.setClipping(0, 0, canvasWidth, g);
        guiManager.member3598(0, 0, canvasWidth, g, (3351159 << 8) | M, 0, 0, 0, 0, null, M === 255);
        guiManager.member3598(0, g - G, canvasWidth, g - G + 1, 4294967295, 0, 0, 0, 0, null, M === 255);
        const X = (g - y) / y;
        if (d > 0) {
            const ac = g - 4 - y - 9;
            const ab = (X * ac) / (X + d - 1);
            let ae = 4;
            if (d > 1) {
                ae += ((d - 1 - c) * (ac - ab)) / (d - 1);
            }
            guiManager.member3598(canvasWidth - 16, ae, canvasWidth - 4, ae + ab, (16777215 << 8) | M, 0, 0, 0, 0, null, M === 255);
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
                guiManager.member3598(Z, Y, Z + 1, Y + 12, 4294967295, 0, 0, 0, 0, null, true);
            }
        }
        guiManager.member1630();
    }

    static addMessage(T: string) {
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
    }

    static member9103(T: number, Q: number, R: number) {
        const S = 'tele ' + T + ',' + (Q >> 6) + ',' + (R >> 6) + ',' + (Q & 63) + ',' + (R & 63);
        console.log(S);
        executeCommand(S, true, false);
    }

    static readonly executeCommand = executeCommand;

    static isOpen() {
        return u;
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
        guiManager = client.rt7Core.guiManager;
        consoleDocument = document;
        E = new Array(500);
        for (let Q = 0; Q < E.length; Q++) {
            E[Q] = '';
        }
        RS2ClientConsole.addMessage(LocalisedText._CONSOLE_WELCOME[client.clientParameters.LANG.value.id]);
    }

    static member9618(Q: string) {
        b = Q;
        s = b.length;
    }
}
let client: typeof Client;
let guiManager: typeof GUIManager;
let consoleDocument: Document;
const g = 350;
const q = '\\/.:, _-+[]~@';
const e = 'Success';
const C = 'Failure';
const G = 20;
const y = 15;
let M = 0;
let N: BitmapFont | null = null;

let u = false;
let E: string[] | null = null;
let d = 0;
let c = 0;
let b = '';
let x = 0;
let s = 0;
let k: number;
let t = -1;
let O: string[] | undefined;
let m = false;

function J() {
    if (E === null) {
        RS2ClientConsole.init(client);
    }
    u = true;
    M = 0;
    z = consoleDocument.onpaste;
    consoleDocument.onpaste = onpaste;
}
function L() {
    u = false;
    client.interfaceManager.clearKeyEvents();
    consoleDocument.onpaste = z;
}
let z: ((this: GlobalEventHandlers, event: ClipboardEvent) => void) | null;

function onpaste(Q: ClipboardEvent) {
    if (Q !== undefined && Q.clipboardData != null) {
        const R = Q.clipboardData.getData('text/plain');
        if (R !== undefined) {
            H(R.split('\n'));
        }
    }
}

function h() {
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
}

function F(V: string) {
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
}

function H(Q: string[]) {
    if (Q.length > 1) {
        for (let T = 0; T < Q.length; T++) {
            if (Q[T].startsWith('pause')) {
                let S = 5;
                try {
                    S = parseInt(Q[T].substring(6));
                } catch (R) {}
                RS2ClientConsole.addMessage('Pausing for ' + S + ' seconds...');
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
}

function a(Q: boolean) {
    b = b.trim();
    s = b.length;
    if (b.length === 0) {
        return;
    }
    RS2ClientConsole.addMessage('--> ' + b);
    executeCommand(b, false, Q);
    x = 0;
    if (!Q) {
        s = 0;
        b = '';
    }
}
function r(Q: string) {
    return Q.replace(/[a-zA-Z]/g, (letter) => {
        const end = letter <= 'Z' ? 90 : 122;
        const code = letter.charCodeAt(0) + 13;
        return String.fromCharCode(code <= end ? code : code - 26);
    });
}
function executeCommand(command: string, ab: boolean, ak: boolean) {
    let W: number;

    command = command.toLowerCase();
    try {
        if (command === 'commands' || command === 'help') {
            RS2ClientConsole.addMessage('commands - This command');
            RS2ClientConsole.addMessage('cls - Clear console');
            RS2ClientConsole.addMessage('displayfps - Toggle FPS and other information');
            RS2ClientConsole.addMessage('getcamerapos - Print location and direction of camera for use in bug reports');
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
                RS2ClientConsole.addMessage('FPS on');
            } else {
                RS2ClientConsole.addMessage('FPS off');
            }
            return;
        }
        if (command === 'getcamerapos') {
            const aj = client.mainLogicManager.getFollowCamera();
            if (aj.ready()) {
                const Y = quat4.create();
                aj.getRotationQuat(Y);
                const ah = CameraHelpers.getRotationAngles(Y);
                RS2ClientConsole.addMessage('Camera look: xa: ' + ah.pitch + ', ya:' + ah.yaw);
                const userDetails = client.getUserDetails();
                if (userDetails !== undefined) {
                    const player = userDetails.getPlayer();
                    if (player !== undefined) {
                        const coordGrid = new CoordGrid();
                        player.member7719(coordGrid, false);
                        RS2ClientConsole.addMessage(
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
                RS2ClientConsole.addMessage('Camera not available yet');
            }
        }
    } catch (aa) {
        RS2ClientConsole.addMessage('There was an error executing the command.');
        return;
    }
    const U = command.split(' ');
    const ai = client.getUserDetails();
    if (client.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || (ai !== undefined && ai.getStaffModLevel() >= 2)) {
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
            guiManager.member3766();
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
                RS2ClientConsole.addMessage(C);
                return;
            }
            try {
                W = parseInt(U[1]);
                W += 1099;
            } catch (aa) {
                RS2ClientConsole.addMessage(C);
                return;
            }
            let ag = U[2].trim();
            ag += '.runescape.com';
            const ad = client.clientParameters.MODEWHERE.value;
            const T = ServerPorts.member9184(ad, ServerPorts.member9182.LOBBY, W);
            const S = ServerPorts.member9183(ad, ServerPorts.member9182.LOBBY, W);
            WorldSwitcher.setLobby(ag, W, T, S);
            RS2ClientConsole.addMessage(e);
            return;
        } else if (U.length >= 3 && U[0] === 'setmediastream') {
            if (connection.isConnected()) {
                RS2ClientConsole.addMessage(C);
                return;
            }
            const stream = WorldSwitcher.member9977();
            const streamId = Number(U[1]) + 1099;
            if (!stream || !Number.isInteger(streamId)) {
                RS2ClientConsole.addMessage(C);
                return;
            }
            stream.setHost(U[2].trim() + '.runescape.com');
            stream.setWorldID(streamId);
            client.js5ResourceProvider.setEndpoints(undefined, stream.getHTTPURL());
            client.js5ResourceProvider.resetHttpMasterIndex();
            RS2ClientConsole.addMessage(e);
            return;
        } else if (command === 'clientdrop') {
            client.connectionManager.member9992();
        } else if (command === 'errortest') {
            throw new Error('1785 ');
        } else if (command === 'togglefilteredfps') {
            GameShell.member3545();
            if (GameShell.member3546()) {
                RS2ClientConsole.addMessage('Filtering FPS data');
            } else {
                RS2ClientConsole.addMessage('Not filtering FPS data');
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
}
