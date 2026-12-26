import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { GUIBase } from '../../graphics/runetek7/gui/GUIBase';
import { ModeWhere } from '../../constants/ModeWhere';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { GameShell } from '../../framework/baseapp/GameShell';
import { CameraHelpers } from '../../game/runetek5/camera/CameraHelpers';
import { ConsoleOption } from '../../game/runetek5/clientoptions/options/ConsoleOption';
import { ServerPorts_ } from '../../game/runetek5/network/ServerPorts';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { quat4 } from '../../glMatrix/quat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher_ } from '../login/WorldSwitcher';

// 858 obf: bootstrap.bga.z
let field_4921:
    | ((arg0?: {
          // 858 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_4924.onpaste;

// Candidate method: _bf = init

// 858 obf: bootstrap.bga.P
let field_4922: {
    // 858 obf: bootstrap._bg
    field_33: {
        field_930: GUIBase;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 858 obf: bootstrap.clientParameters
    clientParameters: { LANG: { value: { id: number } }; MODEWHERE: { value: unknown } };
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_2448: () => void;
        method_2446: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_2447: () => number;
        method_2444: () => number;
    };

    // 858 obf: bootstrap._clx
    getOptions: () => { field_1068: { getValue: () => number } };
    // 858 obf: bootstrap._cju
    loginManager$0: typeof LoginManager;
    // 858 obf: bootstrap._cnf
    chatHistory: { addGameMessage: (arg0: string) => void };

    // 858 obf: bootstrap._cll
    getUserDetails: () =>
        | { method_1970: () => number; getPlayer: () => { method_1900: (arg0: unknown, arg1: unknown) => unknown } }
        | { getPlayer: () => { method_1900: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1970: () => number };
    // 858 obf: bootstrap._cmh
    field_1582: { method_904: (arg0: number) => unknown };

    // 858 obf: bootstrap._cla
    getBuildTimeEpoch: () => number;

    // 858 obf: bootstrap._clc
    getBuildMajor: () => string;

    // 858 obf: bootstrap._cld
    getBuildMinor: () => string;
    // 858 obf: bootstrap._bxu
    field_1434: { method_1634: () => number };
    // 858 obf: bootstrap._cpk
    debugOverlay: typeof ClientDebugOverlay;
    // 858 obf: bootstrap._cpb
    mainLogicManager: { method_2342: () => PositionEntity; method_2338: () => void };
    // 858 obf: bootstrap._cnd
    connectionManager: typeof ConnectionManager;
    // 858 obf: bootstrap._cpn
    debugTopBar: typeof ClientDebugTopBar;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
};
// 858 obf: bootstrap.bga.o
let field_4923: {
    // 858 obf: bootstrap._lvb
    method_882: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: null,
        arg10: boolean
    ) => void;

    // 858 obf: bootstrap._bsi
    method_486: () => void;

    // 858 obf: bootstrap._lut
    method_978: () => void;
};
// 858 obf: bootstrap.bga.v
let field_4924: typeof document;
// 858 obf: bootstrap.bga.g
const field_4925 = 350;
// 858 obf: bootstrap.bga.q
const field_4926 = '\\/.:, _-+[]~@';
// 858 obf: bootstrap.bga.e
const field_4927 = 'Success';
// 858 obf: bootstrap.bga.C
const field_4928 = 'Failure';
// 858 obf: bootstrap.bga.G
const field_4929 = 20;
// 858 obf: bootstrap.bga.y
const field_4930 = 15;
// 858 obf: bootstrap.bga.M
let field_4931 = 0;
// 858 obf: bootstrap.bga.N
let field_4932: unknown = null;

// 858 obf: bootstrap.bga.K
// 858 obf: bootstrap.bga
export class RS2ClientConsole {
    // 858 obf: bootstrap.bga.D
    static readonly #field_4933 = new Float64Array(3);

    // 858 obf: bootstrap.bga.u
    static #field_4934 = false;

    // 858 obf: bootstrap.bga.E
    static #field_4935: string[] | null = null;

    // 858 obf: bootstrap.bga.d
    static #field_4936 = 0;

    // 858 obf: bootstrap.bga.c
    static #field_4937 = 0;

    // 858 obf: bootstrap.bga.b
    static #field_4938 = '';

    // 858 obf: bootstrap.bga.x
    static #field_4939 = 0;

    // 858 obf: bootstrap.bga.s
    static #field_4940 = 0;

    // 858 obf: bootstrap.bga.k
    static #field_4941: number;

    // 858 obf: bootstrap.bga.t
    static #field_4942 = -1;

    // 858 obf: bootstrap.bga.O
    static #field_4943: string[];

    // 858 obf: bootstrap.bga.m
    static #field_4944 = false;

    // 858 obf: bootstrap.bga.J
    static #method_4066(): void {
        if (RS2ClientConsole.#field_4935 === null) {
            RS2ClientConsole.method_7();
        }
        RS2ClientConsole.#field_4934 = true;
        field_4931 = 0;
        field_4921 = field_4924.onpaste;
        (field_4924.onpaste as
            | typeof field_4924.onpaste
            | ((arg0?: {
                  // 858 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4068;
    }

    // 858 obf: bootstrap.bga.L
    static #method_4067(): void {
        RS2ClientConsole.#field_4934 = false;
        field_4922.interfaceManager.method_2448();
        (field_4924.onpaste as
            | typeof field_4924.onpaste
            | ((arg0?: {
                  // 858 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_4921;
    }

    // 858 obf: bootstrap.bga.I
    static #method_4068(arg0?: {
        // 858 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4074(var1.split('\n'));
            }
        }
    }

    // 858 obf: bootstrap.bga.h
    static #method_4070(): void {
        if (RS2ClientConsole.#field_4939 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_4935!.length; var2++) {
                if (RS2ClientConsole.#field_4935![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_4939) {
                    RS2ClientConsole.#field_4938 = RS2ClientConsole.#field_4935![var2].substring(
                        RS2ClientConsole.#field_4935![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_4938 = '';
        }
    }

    // 858 obf: bootstrap.bga.F
    static readonly #method_4072 = (arg0: string) => {
        let var1: string | null = null;
        const var2 = arg0.indexOf('--> ');
        if (var2 >= 0) {
            var1 = arg0.substring(0, var2 + 4);
            arg0 = arg0.substring(var2 + 4);
        }
        if (arg0.substring(0, 12) === 'directlogin ') {
            const var3 = arg0.indexOf(' ', 12);
            if (var3 >= 0) {
                const var4 = arg0.length;
                arg0 = arg0.substring(0, var3 + 1);
                for (let var5 = var3 + 1; var5 < var4; var5++) {
                    arg0 += '*';
                }
            }
        }
        if (var1 !== null) {
            return var1 + arg0;
        } else {
            return arg0;
        }
    };

    // 858 obf: bootstrap.bga.n
    static #method_4073(arg0: string): void {
        if (RS2ClientConsole.#field_4935 === null) {
            RS2ClientConsole.method_7();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_4936; var3 > 0; var3--) {
            RS2ClientConsole.#field_4935![var3] = RS2ClientConsole.#field_4935![var3 - 1];
        }
        RS2ClientConsole.#field_4935![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_4936 < RS2ClientConsole.#field_4935!.length - 1) {
            RS2ClientConsole.#field_4936++;
            if (RS2ClientConsole.#field_4937 > 0) {
                RS2ClientConsole.#field_4937++;
            }
        }
    }

    // 858 obf: bootstrap.bga.H
    static readonly #method_4074 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { hasPrefix(value: string): boolean }).hasPrefix('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4073('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_4943 = arg0;
                    RS2ClientConsole.#field_4942 = var1 + 1;
                    RS2ClientConsole.#field_4941 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_4938 = arg0[var1];
                    RS2ClientConsole.#method_4076(false);
                }
            }
        } else {
            RS2ClientConsole.#field_4938 += arg0[0];
            RS2ClientConsole.#field_4940 += arg0[0].length;
        }
    };

    // 858 obf: bootstrap.bga.j
    static #method_4075(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_4078(var1, true, false);
    }

    // 858 obf: bootstrap.bga.a
    static readonly #method_4076 = (arg0: boolean) => {
        RS2ClientConsole.#field_4938 = RS2ClientConsole.#field_4938.trim();
        RS2ClientConsole.#field_4940 = RS2ClientConsole.#field_4938.length;
        if (RS2ClientConsole.#field_4938.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4073('--> ' + RS2ClientConsole.#field_4938);
        RS2ClientConsole.#method_4078(RS2ClientConsole.#field_4938, false, arg0);
        RS2ClientConsole.#field_4939 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_4940 = 0;
            RS2ClientConsole.#field_4938 = '';
        }
    };

    // 858 obf: bootstrap.bga.r
    static #method_4077(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 858 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 858 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 858 obf: bootstrap.bga.i
    static readonly #method_4078 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4073('commands - This command');
                RS2ClientConsole.#method_4073('cls - Clear console');
                RS2ClientConsole.#method_4073('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4073('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_4936 = 0;
                RS2ClientConsole.#field_4937 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_4922.debugOverlay.toggleOpen();
                if (field_4922.debugOverlay.method_2438()) {
                    RS2ClientConsole.#method_4073('FPS on');
                } else {
                    RS2ClientConsole.#method_4073('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_4922.mainLogicManager.method_2342();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2247(var3);
                    const var4 = CameraHelpers.method_1390(var3);
                    RS2ClientConsole.#method_4073('Camera look: xa: ' + var4.field_1421 + ', ya:' + var4.field_1422);
                    const var5 = field_4922.getUserDetails();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { getPlayer: () => unknown }).getPlayer();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_1900: (arg0: CoordGrid, arg1: boolean) => void }).method_1900(var7, false);
                            RS2ClientConsole.#method_4073(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.z / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.z % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4073('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4073('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_4922.getUserDetails();
        if (field_4922.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || (var9 !== undefined && (var9 as typeof var9 & { method_1970: () => number }).method_1970() >= 2)) {
            const var10 = field_4922.connectionManager.getWorldConnection();
            if (arg0 === 'debug') {
                if (field_4922.debugTopBar.isOpen()) {
                    field_4922.debugTopBar.method_2745();
                } else {
                    field_4922.debugTopBar.method_2746();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_4922.mainLogicManager.method_2338();
                return;
            } else if (arg0 === 'disable2d') {
                field_4923.method_978();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                let var11 = '';
                if (var8.length >= 4) {
                    var11 = var8[3];
                }
                if (field_4922.loginManager$0.isLoginInProgress()) {
                    field_4922.loginManager$0.cancelLogin();
                }
                field_4922.loginManager$0.requestLogin(var8[1], var8[2], var11, true);
                const var12 = LocalStoragePath.resolve('debugconsole');
                localStorage[var12 + 'directlogin.username'] = var8[1];
                localStorage[var12 + 'directlogin.password'] = RS2ClientConsole.#method_4077(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                if (var10.isConnected()) {
                    RS2ClientConsole.#method_4073(field_4928);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4073(field_4928);
                    return;
                }
                let var13 = var8[2].trim();
                var13 += '.runescape.com';
                const var14 = field_4922.clientParameters.MODEWHERE.value;
                const var15 = ServerPorts_.method_2498(var14, ServerPorts_.field_2012.LOBBY, var1);
                const var16 = ServerPorts_.method_2497(var14, ServerPorts_.field_2012.LOBBY, var1);
                WorldSwitcher_.setLobby(var13, var1, var15, var16);
                RS2ClientConsole.#method_4073(field_4927);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                if (var10.isConnected()) {
                    RS2ClientConsole.#method_4073(field_4928);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4073(field_4928);
                    return;
                }
                let var17 = var8[2].trim();
                var17 += '.runescape.com';
                (WorldSwitcher_ as typeof WorldSwitcher_ & { setMediaStream: (arg0: string, arg1: number) => void }).setMediaStream(
                    var17,
                    var1
                );
                field_4922.js5ResourceProvider.method_1045(
                    undefined,
                    (WorldSwitcher_ as typeof WorldSwitcher_ & { getCurrentMediaStream: () => { getHTTPURL: () => unknown } })
                        .getCurrentMediaStream()
                        .getHTTPURL()
                );
                field_4922.js5ResourceProvider.method_1049();
                RS2ClientConsole.#method_4073(field_4927);
                return;
            } else if (arg0 === 'clientdrop') {
                field_4922.connectionManager.method_2744();
            } else if (arg0 === 'errortest') {
                throw new Error('1785 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_867();
                if (GameShell.method_868()) {
                    RS2ClientConsole.#method_4073('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4073('Not filtering FPS data');
                }
                return;
            }

            if (var10.isConnected()) {
                const var18 = var10.createGameMessage(ClientProt.CLIENT_CHEAT);
                var18.packet.p1(arg0.length + 3);
                var18.packet.p1(arg1 ? 1 : 0);
                var18.packet.p1(arg2 ? 1 : 0);
                var18.packet.pjstr(arg0);
                var10.sendClientMessage(var18);
            }
        }
    };

    private constructor() {}

    // 858 obf: bootstrap.bga.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_4934;
    }

    // 858 obf: bootstrap.bga._bf
    static method_7(arg0?: {
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: GUIBase;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 858 obf: bootstrap.clientParameters
        clientParameters: { LANG: { value: { id: number } }; MODEWHERE: { value: unknown } };
        // 858 obf: bootstrap._cpt
        interfaceManager: {
            method_2448: () => void;
            method_2446: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_2447: () => number;
            method_2444: () => number;
        };

        // 858 obf: bootstrap._clx
        getOptions: () => { field_1068: { getValue: () => number } };
        // 858 obf: bootstrap._cju
        loginManager$0: typeof LoginManager;
        // 858 obf: bootstrap._cnf
        chatHistory: typeof ChatHistory;

        // 858 obf: bootstrap._cll
        getUserDetails: () =>
            | { method_1970: () => number; getPlayer: () => { method_1900: (arg0: unknown, arg1: unknown) => unknown } }
            | { getPlayer: () => { method_1900: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1970: () => number };
        // 858 obf: bootstrap._cmh
        field_1582: typeof FontProvider;

        // 858 obf: bootstrap._cla
        getBuildTimeEpoch: () => number;

        // 858 obf: bootstrap._clc
        getBuildMajor: () => string;

        // 858 obf: bootstrap._cld
        getBuildMinor: () => string;
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._cpk
        debugOverlay: typeof ClientDebugOverlay;
        // 858 obf: bootstrap._cpb
        mainLogicManager: {
            method_2342: () => PositionEntity;
            method_2338: () => void;
        };
        // 858 obf: bootstrap._cnd
        connectionManager: typeof ConnectionManager;
        // 858 obf: bootstrap._cpn
        debugTopBar: typeof ClientDebugTopBar;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_4922 = arg0!;
        field_4923 = field_4922.field_33.field_930;
        field_4924 = document;
        RS2ClientConsole.#field_4935 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_4935.length; var1++) {
            RS2ClientConsole.#field_4935[var1] = '';
        }
        RS2ClientConsole.#method_4073(LocalisedText._CONSOLE_WELCOME[field_4922.clientParameters.LANG.value.id]);
    }

    // 858 obf: bootstrap.bga._rv
    // 858 obf: bootstrap.bga.A
    static mainLogic(): void {
        const var1 = field_4922.interfaceManager.method_2446();
        const var2 = field_4922.interfaceManager.method_2447();
        if (!RS2ClientConsole.#field_4944 && Keyboard.isKeyHeld(Keyboard.field_706)) {
            RS2ClientConsole.#field_4944 = true;
            if (
                (field_4922.getOptions().field_1068.getValue() == ConsoleOption.field_945 || Keyboard.method_661()) &&
                Keyboard.method_660() &&
                (
                    globalThis as typeof globalThis & {
                        // 858 obf: bootstrap._kkp
                        field_26: boolean;
                    }
                ).field_26
            ) {
                const var3 = LocalStoragePath.resolve('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_4077(localStorage[var3 + 'directlogin.password']);
                    if (field_4922.loginManager$0.isLoginInProgress()) {
                        field_4922.loginManager$0.cancelLogin();
                    }
                    field_4922.loginManager$0.requestLogin(var4!, var5, '', true);
                    RS2ClientConsole.#method_4073('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4073('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_4934) {
                if (field_4922.getOptions().field_1068.getValue() == ConsoleOption.field_945 || Keyboard.method_661()) {
                    RS2ClientConsole.#method_4066();
                } else {
                    field_4922.chatHistory.addGameMessage(
                        LocalisedText._DEVELOPER_CONSOLE_SHORTCUT_INFO[field_4922.clientParameters.LANG.value.id]
                    );
                }
            } else if (field_4922.getOptions().field_1068.getValue() == ConsoleOption.field_945 || Keyboard.method_661()) {
                RS2ClientConsole.#method_4067();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_706)) {
            RS2ClientConsole.#field_4944 = false;
        }

        const var6 = field_4922.getUserDetails();
        if (var6 !== undefined && (field_4922.clientParameters.MODEWHERE.value !== ModeWhere.LIVE || (var6 as typeof var6 & { method_1970: () => number }).method_1970() >= 2)) {
            if (Keyboard.isLeftControlDown() && Keyboard.method_660()) {
                const var7 = (var6 as typeof var6 & { getPlayer: () => unknown }).getPlayer();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_1900: (arg0: CoordGrid, arg1: boolean) => void }).method_1900(var8, false);
                    const var9 = field_4922.interfaceManager.method_2444();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4075(var8.level - var9, var8.x, var8.z);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_4934) {
            return;
        }
        if (field_4931 < 102) {
            field_4931 += 6;
        }
        if (RS2ClientConsole.#field_4942 != -1) {
            if (RS2ClientConsole.#field_4941 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_4942; var10 < RS2ClientConsole.#field_4943.length; var10++) {
                    if ((RS2ClientConsole.#field_4943[var10] as string & { hasPrefix(value: string): boolean }).hasPrefix('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_4943[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4073('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_4942 = var10 + 1;
                        RS2ClientConsole.#field_4941 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_4938 = RS2ClientConsole.#field_4943[var10];
                        RS2ClientConsole.#method_4076(false);
                    }
                }
                RS2ClientConsole.#field_4942 = -1;
            }
        }
        if (field_4922.interfaceManager.method_2444() !== 0) {
            RS2ClientConsole.#field_4937 -= Math.floor(field_4922.interfaceManager.method_2444() * 5);
            if (RS2ClientConsole.#field_4937 >= RS2ClientConsole.#field_4936) {
                RS2ClientConsole.#field_4937 = RS2ClientConsole.#field_4936 - 1;
            } else if (RS2ClientConsole.#field_4937 < 0) {
                RS2ClientConsole.#field_4937 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_701) {
                RS2ClientConsole.#method_4076(false);
            } else if (var13.keyCode === Keyboard.field_697) {
                RS2ClientConsole.#method_4076(true);
            } else if (var13.keyCode === Keyboard.field_702 && RS2ClientConsole.#field_4940 > 0) {
                RS2ClientConsole.#field_4938 =
                    RS2ClientConsole.#field_4938.substring(0, RS2ClientConsole.#field_4940 - 1) +
                    RS2ClientConsole.#field_4938.substring(RS2ClientConsole.#field_4940);
                RS2ClientConsole.#field_4940--;
            } else if (var13.keyCode === Keyboard.field_717 && RS2ClientConsole.#field_4940 < RS2ClientConsole.#field_4938.length) {
                RS2ClientConsole.#field_4938 =
                    RS2ClientConsole.#field_4938.substring(0, RS2ClientConsole.#field_4940) +
                    RS2ClientConsole.#field_4938.substring(RS2ClientConsole.#field_4940 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_712 && RS2ClientConsole.#field_4940 > 0) {
                    RS2ClientConsole.#field_4940--;
                } else if (var13.keyCode === Keyboard.field_713 && RS2ClientConsole.#field_4940 < RS2ClientConsole.#field_4938.length) {
                    RS2ClientConsole.#field_4940++;
                } else if (var13.keyCode === Keyboard.field_718) {
                    RS2ClientConsole.#field_4940 = 0;
                } else if (var13.keyCode === Keyboard.field_719) {
                    RS2ClientConsole.#field_4940 = RS2ClientConsole.#field_4938.length;
                } else if (var13.keyCode === Keyboard.field_720) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_4937 += 5;
                        if (RS2ClientConsole.#field_4937 >= RS2ClientConsole.#field_4936) {
                            RS2ClientConsole.#field_4937 = RS2ClientConsole.#field_4936 - 1;
                        }
                    } else if (RS2ClientConsole.#field_4939 < RS2ClientConsole.#field_4935!.length) {
                        RS2ClientConsole.#field_4939++;
                        RS2ClientConsole.#method_4070();
                        RS2ClientConsole.#field_4940 = RS2ClientConsole.#field_4938.length;
                    }
                } else if (var13.keyCode === Keyboard.field_721) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_4937 -= 5;
                        if (RS2ClientConsole.#field_4937 < 0) {
                            RS2ClientConsole.#field_4937 = 0;
                        }
                    } else if (RS2ClientConsole.#field_4939 > 0) {
                        RS2ClientConsole.#field_4939--;
                        RS2ClientConsole.#method_4070();
                        RS2ClientConsole.#field_4940 = RS2ClientConsole.#field_4938.length;
                    }
                }
            } else if (StringTools.method_950(var13.keyChar) || field_4926.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_4938 =
                    RS2ClientConsole.#field_4938.substring(0, RS2ClientConsole.#field_4940) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_4938.substring(RS2ClientConsole.#field_4940);
                RS2ClientConsole.#field_4940++;
            }
        }
        field_4922.interfaceManager.method_2448();
    }

    // 858 obf: bootstrap.bga._xgn
    static method_2593(arg0: string): void {
        RS2ClientConsole.#field_4938 = arg0;
        RS2ClientConsole.#field_4940 = RS2ClientConsole.#field_4938.length;
    }

    // 858 obf: bootstrap.bga._il
    // 858 obf: bootstrap.bga.B
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_4934) {
            return;
        }
        if (field_4932 === null) {
            const var1 = HardCodedSprites.field_1435.field_1437.groupId;
            if (var1 !== -1) {
                field_4932 = field_4922.field_1582.method_904(var1);
            }
        }
        const var2 = field_4922.field_33.getCanvasWidth();
        const var3 = field_4922.field_33.getCanvasHeight();
        field_4922.field_33.setClipping(0, 0, var2, field_4925);
        field_4923.method_882(0, 0, var2, field_4925, 857896704 | field_4931, 0, 0, 0, 0, null, field_4931 === 255);
        field_4923.method_882(
            0,
            field_4925 - field_4929,
            var2,
            field_4925 - field_4929 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_4931 === 255
        );
        const var4 = (field_4925 - field_4930) / field_4930;
        if (RS2ClientConsole.#field_4936 > 0) {
            const var5 = field_4925 - 4 - field_4930 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_4936 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_4936 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_4936 - 1 - RS2ClientConsole.#field_4937) * (var5 - var6)) /
                    (RS2ClientConsole.#field_4936 - 1);
            }
            field_4923.method_882(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_4931, 0, 0, 0, 0, null, field_4931 === 255);
            if (field_4932 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_4937;
                    var8 < RS2ClientConsole.#field_4937 + var4 && var8 < RS2ClientConsole.#field_4936;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_4935![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_894 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_4932,
                                arg4: number,
                                arg5: number,
                                arg6: number,
                                arg7: number,
                                arg8: number,
                                arg9: number,
                                arg10: number,
                                arg11: number,
                                arg12: null,
                                arg13: null
                            ) => void) &
                                typeof FontRenderer.method_894
                        )(
                            RS2ClientConsole.#method_4072(var9[var11]),
                            var12,
                            field_4925 - field_4929 - (var8 - RS2ClientConsole.#field_4937) * field_4930,
                            field_4932,
                            -1,
                            -1,
                            TextAlignment.field_919,
                            TextAlignment.field_921,
                            0,
                            0,
                            0xffffffff,
                            255,
                            null,
                            null
                        );
                    }
                }
            }
        }
        if (field_4932 !== null) {
            const var13 = new Date(field_4922.getBuildTimeEpoch() * 1e3);
            (
                FontRenderer.method_894 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_4932,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: number,
                    arg10: number,
                    arg11: number,
                    arg12: null,
                    arg13: null
                ) => void) &
                    typeof FontRenderer.method_894
            )(
                'Build: ' + field_4922.getBuildMajor() + ':' + field_4922.getBuildMinor() + '/JS',
                var2 - 25,
                field_4925 - field_4929 * 2,
                field_4932,
                -1,
                -1,
                TextAlignment.field_921,
                TextAlignment.field_921,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_894 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_4932,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: number,
                    arg10: number,
                    arg11: number,
                    arg12: null,
                    arg13: null
                ) => void) &
                    typeof FontRenderer.method_894
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_4925 - field_4929,
                field_4932,
                -1,
                -1,
                TextAlignment.field_921,
                TextAlignment.field_921,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_894 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_4932,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: number,
                    arg9: number,
                    arg10: number,
                    arg11: number,
                    arg12: null,
                    arg13: null
                ) => void) &
                    typeof FontRenderer.method_894
            )(
                '--> ' + RS2ClientConsole.#method_4072(RS2ClientConsole.#field_4938),
                10,
                field_4925 - field_4929 + 3,
                field_4932,
                -1,
                -1,
                TextAlignment.field_919,
                TextAlignment.field_919,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_4922.field_1434.method_1634() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_896 as ((arg0: string, arg1: typeof field_4932, arg2: null) => number) &
                            typeof FontRenderer.method_896
                    )(
                        '--> ' + RS2ClientConsole.#method_4072(RS2ClientConsole.#field_4938).substring(0, RS2ClientConsole.#field_4940),
                        field_4932,
                        null
                    );
                const var15 = field_4925 - 15;
                field_4923.method_882(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_4923.method_486();
    }

    // 858 obf: bootstrap.bga._xgq
    static readonly addMessage: (arg0: string) => void = RS2ClientConsole.#method_4073;

    // 858 obf: bootstrap.bga._xgs
    static readonly method_2428: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4075;

    // 858 obf: bootstrap.bga._xgu
    static readonly executeCommand: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_4078;
}
