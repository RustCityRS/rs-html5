import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_68 } from '../../unidentified/class_68';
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
import { WorldSwitcher } from '../login/WorldSwitcher';

// 854 obf: bootstrap.vn.B
let field_6105:
    | ((arg0?: {
          // 854 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_6108.onpaste;

// Candidate method: _bg = init

// 854 obf: bootstrap.vn.N
let field_6106: {
    // 854 obf: bootstrap._bi
    field_261: {
        field_1369: class_68;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2597: { value: { id: number } }; field_2584: { value: unknown } };
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_2905: () => void;
        method_2906: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_2907: () => number;
        method_2908: () => number;
    };

    // 854 obf: bootstrap._cld
    method_1704: () => { field_1434: { getValue: () => number } };
    // 854 obf: bootstrap._civ
    field_3393: typeof LoginManager;
    // 854 obf: bootstrap._cmr
    field_2900: { addGameMessage: (arg0: string) => void };

    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_2912: () => number; method_2315: () => { method_2112: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_2315: () => { method_2112: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_2912: () => number };
    // 854 obf: bootstrap._clm
    field_2343: { method_1336: (arg0: number) => unknown };

    // 854 obf: bootstrap._ckf
    method_2913: () => number;

    // 854 obf: bootstrap._ckh
    method_1202: () => string;

    // 854 obf: bootstrap._cki
    method_1203: () => string;
    // 854 obf: bootstrap._bwz
    field_2329: { method_2107: () => number };
    // 854 obf: bootstrap._coz
    field_3394: typeof ClientDebugOverlay;
    // 854 obf: bootstrap._coq
    field_2582: { method_2360: () => PositionEntity; method_2916: () => void };
    // 854 obf: bootstrap._cmn
    field_3052: typeof ConnectionManager;
    // 854 obf: bootstrap._cpd
    field_3395: typeof ClientDebugTopBar;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
};
// 854 obf: bootstrap.vn.q
let field_6107: {
    // 854 obf: bootstrap._lvp
    method_1253: (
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

    // 854 obf: bootstrap._bry
    method_755: () => void;

    // 854 obf: bootstrap._lvg
    method_1243: () => void;
};
// 854 obf: bootstrap.vn.x
let field_6108: typeof document;
// 854 obf: bootstrap.vn.i
const field_6109 = 350;
// 854 obf: bootstrap.vn.r
const field_6110 = '\\/.:, _-+[]~@';
// 854 obf: bootstrap.vn.n
const field_6111 = 'Success';
// 854 obf: bootstrap.vn.C
const field_6112 = 'Failure';
// 854 obf: bootstrap.vn.G
const field_6113 = 20;
// 854 obf: bootstrap.vn.A
const field_6114 = 15;
// 854 obf: bootstrap.vn.M
let field_6115 = 0;
// 854 obf: bootstrap.vn.O
let field_6116: unknown = null;

// 854 obf: bootstrap.vn.K
// 854 obf: bootstrap.vn
export class RS2ClientConsole {
    // 854 obf: bootstrap.vn.D
    static readonly #field_6117 = new Float64Array(3);

    // 854 obf: bootstrap.vn.v
    static #field_6118 = false;

    // 854 obf: bootstrap.vn.E
    static #field_6119: string[] | null = null;

    // 854 obf: bootstrap.vn.h
    static #field_6120 = 0;

    // 854 obf: bootstrap.vn.g
    static #field_6121 = 0;

    // 854 obf: bootstrap.vn.e
    static #field_6122 = '';

    // 854 obf: bootstrap.vn.y
    static #field_6123 = 0;

    // 854 obf: bootstrap.vn.t
    static #field_6124 = 0;

    // 854 obf: bootstrap.vn.k
    static #field_6125: number;

    // 854 obf: bootstrap.vn.u
    static #field_6126 = -1;

    // 854 obf: bootstrap.vn.P
    static #field_6127: string[];

    // 854 obf: bootstrap.vn.m
    static #field_6128 = false;

    // 854 obf: bootstrap.vn.J
    static #method_4825(): void {
        if (RS2ClientConsole.#field_6119 === null) {
            RS2ClientConsole.method_1();
        }
        RS2ClientConsole.#field_6118 = true;
        field_6115 = 0;
        field_6105 = field_6108.onpaste;
        (field_6108.onpaste as
            | typeof field_6108.onpaste
            | ((arg0?: {
                  // 854 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4827;
    }

    // 854 obf: bootstrap.vn.L
    static #method_4826(): void {
        RS2ClientConsole.#field_6118 = false;
        field_6106.interfaceManager.method_2905();
        (field_6108.onpaste as
            | typeof field_6108.onpaste
            | ((arg0?: {
                  // 854 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_6105;
    }

    // 854 obf: bootstrap.vn.I
    static #method_4827(arg0?: {
        // 854 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4833(var1.split('\n'));
            }
        }
    }

    // 854 obf: bootstrap.vn.j
    static #method_4829(): void {
        if (RS2ClientConsole.#field_6123 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_6119!.length; var2++) {
                if (RS2ClientConsole.#field_6119![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_6123) {
                    RS2ClientConsole.#field_6122 = RS2ClientConsole.#field_6119![var2].substring(
                        RS2ClientConsole.#field_6119![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_6122 = '';
        }
    }

    // 854 obf: bootstrap.vn.F
    static readonly #method_4831 = (arg0: string) => {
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

    // 854 obf: bootstrap.vn.c
    static #method_4832(arg0: string): void {
        if (RS2ClientConsole.#field_6119 === null) {
            RS2ClientConsole.method_1();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_6120; var3 > 0; var3--) {
            RS2ClientConsole.#field_6119![var3] = RS2ClientConsole.#field_6119![var3 - 1];
        }
        RS2ClientConsole.#field_6119![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_6120 < RS2ClientConsole.#field_6119!.length - 1) {
            RS2ClientConsole.#field_6120++;
            if (RS2ClientConsole.#field_6121 > 0) {
                RS2ClientConsole.#field_6121++;
            }
        }
    }

    // 854 obf: bootstrap.vn.H
    static readonly #method_4833 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_19(value: string): boolean }).method_19('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4832('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_6127 = arg0;
                    RS2ClientConsole.#field_6126 = var1 + 1;
                    RS2ClientConsole.#field_6125 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_6122 = arg0[var1];
                    RS2ClientConsole.#method_4835(false);
                }
            }
        } else {
            RS2ClientConsole.#field_6122 += arg0[0];
            RS2ClientConsole.#field_6124 += arg0[0].length;
        }
    };

    // 854 obf: bootstrap.vn.b
    static #method_4834(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_4837(var1, true, false);
    }

    // 854 obf: bootstrap.vn.d
    static readonly #method_4835 = (arg0: boolean) => {
        RS2ClientConsole.#field_6122 = RS2ClientConsole.#field_6122.trim();
        RS2ClientConsole.#field_6124 = RS2ClientConsole.#field_6122.length;
        if (RS2ClientConsole.#field_6122.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4832('--> ' + RS2ClientConsole.#field_6122);
        RS2ClientConsole.#method_4837(RS2ClientConsole.#field_6122, false, arg0);
        RS2ClientConsole.#field_6123 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_6124 = 0;
            RS2ClientConsole.#field_6122 = '';
        }
    };

    // 854 obf: bootstrap.vn.s
    static #method_4836(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 854 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 854 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 854 obf: bootstrap.vn.a
    static readonly #method_4837 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4832('commands - This command');
                RS2ClientConsole.#method_4832('cls - Clear console');
                RS2ClientConsole.#method_4832('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4832('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_6120 = 0;
                RS2ClientConsole.#field_6121 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_6106.field_3394.method_2914();
                if (field_6106.field_3394.method_2915()) {
                    RS2ClientConsole.#method_4832('FPS on');
                } else {
                    RS2ClientConsole.#method_4832('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_6106.field_2582.method_2360();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2363(var3);
                    const var4 = CameraHelpers.method_1941(var3);
                    RS2ClientConsole.#method_4832('Camera look: xa: ' + var4.field_1881 + ', ya:' + var4.field_1882);
                    const var5 = field_6106.method_2311();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_2315: () => unknown }).method_2315();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_2112: (arg0: CoordGrid, arg1: boolean) => void }).method_2112(var7, false);
                            RS2ClientConsole.#method_4832(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_948 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_948 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4832('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4832('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_6106.method_2311();
        if (field_6106.clientParameters.field_2584.value !== ModeWhere.field_1063 || (var9 !== undefined && (var9 as typeof var9 & { method_2912: () => number }).method_2912() >= 2)) {
            const var10 = field_6106.field_3052.getWorldConnection();
            if (arg0 === 'debug') {
                if (field_6106.field_3395.isOpen()) {
                    field_6106.field_3395.method_2166();
                } else {
                    field_6106.field_3395.method_2165();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_6106.field_2582.method_2916();
                return;
            } else if (arg0 === 'disable2d') {
                field_6107.method_1243();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                let var11 = '';
                if (var8.length >= 4) {
                    var11 = var8[3];
                }
                if (field_6106.field_3393.method_2909()) {
                    field_6106.field_3393.method_2910();
                }
                field_6106.field_3393.method_2911(var8[1], var8[2], var11, true);
                const var12 = LocalStoragePath.method_258('debugconsole');
                localStorage[var12 + 'directlogin.username'] = var8[1];
                localStorage[var12 + 'directlogin.password'] = RS2ClientConsole.#method_4836(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                if (var10.method_2917()) {
                    RS2ClientConsole.#method_4832(field_6112);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4832(field_6112);
                    return;
                }
                let var13 = var8[2].trim();
                var13 += '.runescape.com';
                const var14 = field_6106.clientParameters.field_2584.value;
                const var15 = ServerPorts_.method_2920(var14, ServerPorts_.field_3396.field_3397, var1);
                const var16 = ServerPorts_.method_2921(var14, ServerPorts_.field_3396.field_3397, var1);
                WorldSwitcher.method_2894(var13, var1, var15, var16);
                RS2ClientConsole.#method_4832(field_6111);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                if (var10.method_2917()) {
                    RS2ClientConsole.#method_4832(field_6112);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4832(field_6112);
                    return;
                }
                let var17 = var8[2].trim();
                var17 += '.runescape.com';
                (WorldSwitcher as typeof WorldSwitcher & { setMediaStream: (arg0: string, arg1: number) => void }).setMediaStream(
                    var17,
                    var1
                );
                field_6106.js5ResourceProvider.method_1228(
                    undefined,
                    (WorldSwitcher as typeof WorldSwitcher & { getCurrentMediaStream: () => { method_2297: () => unknown } })
                        .getCurrentMediaStream()
                        .method_2297()
                );
                field_6106.js5ResourceProvider.method_1232();
                RS2ClientConsole.#method_4832(field_6111);
                return;
            } else if (arg0 === 'clientdrop') {
                field_6106.field_3052.method_2918();
            } else if (arg0 === 'errortest') {
                throw new Error('1919 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_1209();
                if (GameShell.method_1210()) {
                    RS2ClientConsole.#method_4832('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4832('Not filtering FPS data');
                }
                return;
            }

            if (var10.method_2917()) {
                const var18 = var10.method_2435(ClientProt.field_3017);
                var18.packet.method_149(arg0.length + 3);
                var18.packet.method_149(arg1 ? 1 : 0);
                var18.packet.method_149(arg2 ? 1 : 0);
                var18.packet.method_159(arg0);
                var10.method_2436(var18);
            }
        }
    };

    private constructor() {}

    // 854 obf: bootstrap.vn.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_6118;
    }

    // 854 obf: bootstrap.vn._bg
    static method_1(arg0?: {
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: class_68;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 854 obf: bootstrap.clientParameters
        clientParameters: { field_2597: { value: { id: number } }; field_2584: { value: unknown } };
        // 854 obf: bootstrap._cpi
        interfaceManager: {
            method_2905: () => void;
            method_2906: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_2907: () => number;
            method_2908: () => number;
        };

        // 854 obf: bootstrap._cld
        method_1704: () => { field_1434: { getValue: () => number } };
        // 854 obf: bootstrap._civ
        field_3393: typeof LoginManager;
        // 854 obf: bootstrap._cmr
        field_2900: typeof ChatHistory;

        // 854 obf: bootstrap._ckq
        method_2311: () =>
            | { method_2912: () => number; method_2315: () => { method_2112: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_2315: () => { method_2112: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_2912: () => number };
        // 854 obf: bootstrap._clm
        field_2343: typeof FontProvider;

        // 854 obf: bootstrap._ckf
        method_2913: () => number;

        // 854 obf: bootstrap._ckh
        method_1202: () => string;

        // 854 obf: bootstrap._cki
        method_1203: () => string;
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._coz
        field_3394: typeof ClientDebugOverlay;
        // 854 obf: bootstrap._coq
        field_2582: { method_2360: () => PositionEntity; method_2916: () => void };
        // 854 obf: bootstrap._cmn
        field_3052: typeof ConnectionManager;
        // 854 obf: bootstrap._cpd
        field_3395: typeof ClientDebugTopBar;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6106 = arg0!;
        field_6107 = field_6106.field_261.field_1369;
        field_6108 = document;
        RS2ClientConsole.#field_6119 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_6119.length; var1++) {
            RS2ClientConsole.#field_6119[var1] = '';
        }
        RS2ClientConsole.#method_4832(LocalisedText.field_2012[field_6106.clientParameters.field_2597.value.id]);
    }

    // 854 obf: bootstrap.vn._rz
    // 854 obf: bootstrap.vn.z
    static method_291(): void {
        const var1 = field_6106.interfaceManager.method_2906();
        const var2 = field_6106.interfaceManager.method_2907();
        if (!RS2ClientConsole.#field_6128 && Keyboard.isKeyHeld(Keyboard.field_1266)) {
            RS2ClientConsole.#field_6128 = true;
            if (
                (field_6106.method_1704().field_1434.getValue() == ConsoleOption.field_1343 || Keyboard.method_1164()) &&
                Keyboard.method_1163() &&
                (
                    globalThis as typeof globalThis & {
                        // 854 obf: bootstrap._kka
                        field_34: boolean;
                    }
                ).field_34
            ) {
                const var3 = LocalStoragePath.method_258('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_4836(localStorage[var3 + 'directlogin.password']);
                    if (field_6106.field_3393.method_2909()) {
                        field_6106.field_3393.method_2910();
                    }
                    field_6106.field_3393.method_2911(var4!, var5, '', true);
                    RS2ClientConsole.#method_4832('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4832('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_6118) {
                if (field_6106.method_1704().field_1434.getValue() == ConsoleOption.field_1343 || Keyboard.method_1164()) {
                    RS2ClientConsole.#method_4825();
                } else {
                    field_6106.field_2900.addGameMessage(LocalisedText.field_2013[field_6106.clientParameters.field_2597.value.id]);
                }
            } else if (field_6106.method_1704().field_1434.getValue() == ConsoleOption.field_1343 || Keyboard.method_1164()) {
                RS2ClientConsole.#method_4826();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_1266)) {
            RS2ClientConsole.#field_6128 = false;
        }

        const var6 = field_6106.method_2311();
        if (var6 !== undefined && (field_6106.clientParameters.field_2584.value !== ModeWhere.field_1063 || (var6 as typeof var6 & { method_2912: () => number }).method_2912() >= 2)) {
            if (Keyboard.method_1165() && Keyboard.method_1163()) {
                const var7 = (var6 as typeof var6 & { method_2315: () => unknown }).method_2315();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_2112: (arg0: CoordGrid, arg1: boolean) => void }).method_2112(var8, false);
                    const var9 = field_6106.interfaceManager.method_2908();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4834(var8.level - var9, var8.x, var8.field_948);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_6118) {
            return;
        }
        if (field_6115 < 102) {
            field_6115 += 6;
        }
        if (RS2ClientConsole.#field_6126 != -1) {
            if (RS2ClientConsole.#field_6125 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_6126; var10 < RS2ClientConsole.#field_6127.length; var10++) {
                    if ((RS2ClientConsole.#field_6127[var10] as string & { method_19(value: string): boolean }).method_19('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_6127[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4832('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_6126 = var10 + 1;
                        RS2ClientConsole.#field_6125 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_6122 = RS2ClientConsole.#field_6127[var10];
                        RS2ClientConsole.#method_4835(false);
                    }
                }
                RS2ClientConsole.#field_6126 = -1;
            }
        }
        if (field_6106.interfaceManager.method_2908() !== 0) {
            RS2ClientConsole.#field_6121 -= Math.floor(field_6106.interfaceManager.method_2908() * 5);
            if (RS2ClientConsole.#field_6121 >= RS2ClientConsole.#field_6120) {
                RS2ClientConsole.#field_6121 = RS2ClientConsole.#field_6120 - 1;
            } else if (RS2ClientConsole.#field_6121 < 0) {
                RS2ClientConsole.#field_6121 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_1261) {
                RS2ClientConsole.#method_4835(false);
            } else if (var13.keyCode === Keyboard.field_1257) {
                RS2ClientConsole.#method_4835(true);
            } else if (var13.keyCode === Keyboard.field_1262 && RS2ClientConsole.#field_6124 > 0) {
                RS2ClientConsole.#field_6122 =
                    RS2ClientConsole.#field_6122.substring(0, RS2ClientConsole.#field_6124 - 1) +
                    RS2ClientConsole.#field_6122.substring(RS2ClientConsole.#field_6124);
                RS2ClientConsole.#field_6124--;
            } else if (var13.keyCode === Keyboard.field_1277 && RS2ClientConsole.#field_6124 < RS2ClientConsole.#field_6122.length) {
                RS2ClientConsole.#field_6122 =
                    RS2ClientConsole.#field_6122.substring(0, RS2ClientConsole.#field_6124) +
                    RS2ClientConsole.#field_6122.substring(RS2ClientConsole.#field_6124 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_1272 && RS2ClientConsole.#field_6124 > 0) {
                    RS2ClientConsole.#field_6124--;
                } else if (var13.keyCode === Keyboard.field_1273 && RS2ClientConsole.#field_6124 < RS2ClientConsole.#field_6122.length) {
                    RS2ClientConsole.#field_6124++;
                } else if (var13.keyCode === Keyboard.field_1278) {
                    RS2ClientConsole.#field_6124 = 0;
                } else if (var13.keyCode === Keyboard.field_1279) {
                    RS2ClientConsole.#field_6124 = RS2ClientConsole.#field_6122.length;
                } else if (var13.keyCode === Keyboard.field_1280) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6121 += 5;
                        if (RS2ClientConsole.#field_6121 >= RS2ClientConsole.#field_6120) {
                            RS2ClientConsole.#field_6121 = RS2ClientConsole.#field_6120 - 1;
                        }
                    } else if (RS2ClientConsole.#field_6123 < RS2ClientConsole.#field_6119!.length) {
                        RS2ClientConsole.#field_6123++;
                        RS2ClientConsole.#method_4829();
                        RS2ClientConsole.#field_6124 = RS2ClientConsole.#field_6122.length;
                    }
                } else if (var13.keyCode === Keyboard.field_1281) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6121 -= 5;
                        if (RS2ClientConsole.#field_6121 < 0) {
                            RS2ClientConsole.#field_6121 = 0;
                        }
                    } else if (RS2ClientConsole.#field_6123 > 0) {
                        RS2ClientConsole.#field_6123--;
                        RS2ClientConsole.#method_4829();
                        RS2ClientConsole.#field_6124 = RS2ClientConsole.#field_6122.length;
                    }
                }
            } else if (StringTools.method_997(var13.keyChar) || field_6110.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_6122 =
                    RS2ClientConsole.#field_6122.substring(0, RS2ClientConsole.#field_6124) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_6122.substring(RS2ClientConsole.#field_6124);
                RS2ClientConsole.#field_6124++;
            }
        }
        field_6106.interfaceManager.method_2905();
    }

    // 854 obf: bootstrap.vn._xhh
    static method_2340(arg0: string): void {
        RS2ClientConsole.#field_6122 = arg0;
        RS2ClientConsole.#field_6124 = RS2ClientConsole.#field_6122.length;
    }

    // 854 obf: bootstrap.vn._jg
    // 854 obf: bootstrap.vn.o
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_6118) {
            return;
        }
        if (field_6116 === null) {
            const var1 = HardCodedSprites.field_2330.field_2332.field_587;
            if (var1 !== -1) {
                field_6116 = field_6106.field_2343.method_1336(var1);
            }
        }
        const var2 = field_6106.field_261.getCanvasWidth();
        const var3 = field_6106.field_261.getCanvasHeight();
        field_6106.field_261.method_432(0, 0, var2, field_6109);
        field_6107.method_1253(0, 0, var2, field_6109, 857896704 | field_6115, 0, 0, 0, 0, null, field_6115 === 255);
        field_6107.method_1253(
            0,
            field_6109 - field_6113,
            var2,
            field_6109 - field_6113 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_6115 === 255
        );
        const var4 = (field_6109 - field_6114) / field_6114;
        if (RS2ClientConsole.#field_6120 > 0) {
            const var5 = field_6109 - 4 - field_6114 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_6120 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_6120 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_6120 - 1 - RS2ClientConsole.#field_6121) * (var5 - var6)) /
                    (RS2ClientConsole.#field_6120 - 1);
            }
            field_6107.method_1253(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_6115, 0, 0, 0, 0, null, field_6115 === 255);
            if (field_6116 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_6121;
                    var8 < RS2ClientConsole.#field_6121 + var4 && var8 < RS2ClientConsole.#field_6120;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_6119![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_1326 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_6116,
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
                                typeof FontRenderer.method_1326
                        )(
                            RS2ClientConsole.#method_4831(var9[var11]),
                            var12,
                            field_6109 - field_6113 - (var8 - RS2ClientConsole.#field_6121) * field_6114,
                            field_6116,
                            -1,
                            -1,
                            TextAlignment.field_1370,
                            TextAlignment.field_1372,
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
        if (field_6116 !== null) {
            const var13 = new Date(field_6106.method_2913() * 1e3);
            (
                FontRenderer.method_1326 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6116,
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
                    typeof FontRenderer.method_1326
            )(
                'Build: ' + field_6106.method_1202() + ':' + field_6106.method_1203() + '/JS',
                var2 - 25,
                field_6109 - field_6113 * 2,
                field_6116,
                -1,
                -1,
                TextAlignment.field_1372,
                TextAlignment.field_1372,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1326 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6116,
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
                    typeof FontRenderer.method_1326
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_6109 - field_6113,
                field_6116,
                -1,
                -1,
                TextAlignment.field_1372,
                TextAlignment.field_1372,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1326 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6116,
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
                    typeof FontRenderer.method_1326
            )(
                '--> ' + RS2ClientConsole.#method_4831(RS2ClientConsole.#field_6122),
                10,
                field_6109 - field_6113 + 3,
                field_6116,
                -1,
                -1,
                TextAlignment.field_1370,
                TextAlignment.field_1370,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_6106.field_2329.method_2107() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_1328 as ((arg0: string, arg1: typeof field_6116, arg2: null) => number) &
                            typeof FontRenderer.method_1328
                    )(
                        '--> ' + RS2ClientConsole.#method_4831(RS2ClientConsole.#field_6122).substring(0, RS2ClientConsole.#field_6124),
                        field_6116,
                        null
                    );
                const var15 = field_6109 - 15;
                field_6107.method_1253(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_6107.method_755();
    }

    // 854 obf: bootstrap.vn._xhj
    static readonly method_2339: (arg0: string) => void = RS2ClientConsole.#method_4832;

    // 854 obf: bootstrap.vn._xhk
    static readonly method_2919: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4834;

    // 854 obf: bootstrap.vn._xhm
    static readonly method_2855: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_4837;
}
