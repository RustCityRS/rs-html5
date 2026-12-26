import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_3 } from '../../unidentified/class_3';
import { ModeWhere } from '../../constants/ModeWhere';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { GameShell } from '../../framework/baseapp/GameShell';
import { CameraHelpers } from '../../game/runetek5/camera/CameraHelpers';
import { ConsoleOption } from '../../game/runetek5/clientoptions/options/ConsoleOption';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { quat4 } from '../../glMatrix/quat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher_ } from '../login/WorldSwitcher';

// 831 obf: bootstrap.bge.A
let field_6517:
    | ((arg0?: {
          // 831 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_6520.onpaste;

// Candidate method: _bg = init

// 831 obf: bootstrap.bge.N
let field_6518: {
    // 831 obf: bootstrap._bh
    field_936: {
        field_1543: class_3;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 831 obf: bootstrap.clientParameters
    clientParameters: { field_2699: { value: { id: number } }; field_2326: { value: unknown } };
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_3691: () => void;
        method_3692: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_3693: () => number;
        method_3694: () => number;
    };

    // 831 obf: bootstrap._clk
    method_2743: () => { field_1904: { getValue: () => number } };
    // 831 obf: bootstrap._cjn
    field_3591: typeof LoginManager;
    // 831 obf: bootstrap._cmv
    field_2325: { method_2067: (arg0: string) => void };

    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_1870: () => number; method_1690: () => { method_1782: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1690: () => { method_1782: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1870: () => number };
    // 831 obf: bootstrap._cls
    field_2884: { method_1406: (arg0: number) => unknown };

    // 831 obf: bootstrap._ckq
    method_3697: () => number;

    // 831 obf: bootstrap._ckr
    method_121: () => string;

    // 831 obf: bootstrap._cks
    method_122: () => string;
    // 831 obf: bootstrap._bxs
    field_2119: { method_1607: () => number };
    // 831 obf: bootstrap._cph
    field_4062: typeof ClientDebugOverlay;
    // 831 obf: bootstrap._coy
    field_2255: { method_2734: () => PositionEntity; method_3071: () => void };
    // 831 obf: bootstrap._cms
    field_3318: typeof ConnectionManager;
    // 831 obf: bootstrap._cpl
    field_4063: typeof ClientDebugTopBar;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
};
// 831 obf: bootstrap.bge.M
let field_6519: {
    // 831 obf: bootstrap._lwj
    method_1072: (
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

    // 831 obf: bootstrap._bsm
    method_844: () => void;

    // 831 obf: bootstrap._lvy
    method_1062: () => void;
};
// 831 obf: bootstrap.bge.v
let field_6520: typeof document;
// 831 obf: bootstrap.bge.e
const field_6521 = 350;
// 831 obf: bootstrap.bge.n
const field_6522 = '\\/.:, _-+[]~@';
// 831 obf: bootstrap.bge.h
const field_6523 = 'Success';
// 831 obf: bootstrap.bge.B
const field_6524 = 'Failure';
// 831 obf: bootstrap.bge.F
const field_6525 = 20;
// 831 obf: bootstrap.bge.z
const field_6526 = 15;
// 831 obf: bootstrap.bge.L
let field_6527 = 0;
// 831 obf: bootstrap.bge.O
let field_6528: unknown = null;

// 831 obf: bootstrap.bge.J
// 831 obf: bootstrap.bge
export class RS2ClientConsole {
    // 831 obf: bootstrap.bge.C
    static readonly #field_6529 = new Float64Array(3);

    // 831 obf: bootstrap.bge.u
    static #field_6530 = false;

    // 831 obf: bootstrap.bge.D
    static #field_6531: string[] | null = null;

    // 831 obf: bootstrap.bge.d
    static #field_6532 = 0;

    // 831 obf: bootstrap.bge.c
    static #field_6533 = 0;

    // 831 obf: bootstrap.bge.b
    static #field_6534 = '';

    // 831 obf: bootstrap.bge.y
    static #field_6535 = 0;

    // 831 obf: bootstrap.bge.s
    static #field_6536 = 0;

    // 831 obf: bootstrap.bge.i
    static #field_6537: number;

    // 831 obf: bootstrap.bge.t
    static #field_6538 = -1;

    // 831 obf: bootstrap.bge.P
    static #field_6539: string[];

    // 831 obf: bootstrap.bge.j
    static #field_6540 = false;

    // 831 obf: bootstrap.bge.I
    static #method_4990(): void {
        if (RS2ClientConsole.#field_6531 === null) {
            RS2ClientConsole.method_21();
        }
        RS2ClientConsole.#field_6530 = true;
        field_6527 = 0;
        field_6517 = field_6520.onpaste;
        (field_6520.onpaste as
            | typeof field_6520.onpaste
            | ((arg0?: {
                  // 831 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4992;
    }

    // 831 obf: bootstrap.bge.K
    static #method_4991(): void {
        RS2ClientConsole.#field_6530 = false;
        field_6518.interfaceManager.method_3691();
        (field_6520.onpaste as
            | typeof field_6520.onpaste
            | ((arg0?: {
                  // 831 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_6517;
    }

    // 831 obf: bootstrap.bge.H
    static #method_4992(arg0?: {
        // 831 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4998(var1.split('\n'));
            }
        }
    }

    // 831 obf: bootstrap.bge.g
    static #method_4994(): void {
        if (RS2ClientConsole.#field_6535 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_6531!.length; var2++) {
                if (RS2ClientConsole.#field_6531![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_6535) {
                    RS2ClientConsole.#field_6534 = RS2ClientConsole.#field_6531![var2].substring(
                        RS2ClientConsole.#field_6531![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_6534 = '';
        }
    }

    // 831 obf: bootstrap.bge.E
    static readonly #method_4996 = (arg0: string) => {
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

    // 831 obf: bootstrap.bge.o
    static #method_4997(arg0: string): void {
        if (RS2ClientConsole.#field_6531 === null) {
            RS2ClientConsole.method_21();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_6532; var3 > 0; var3--) {
            RS2ClientConsole.#field_6531![var3] = RS2ClientConsole.#field_6531![var3 - 1];
        }
        RS2ClientConsole.#field_6531![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_6532 < RS2ClientConsole.#field_6531!.length - 1) {
            RS2ClientConsole.#field_6532++;
            if (RS2ClientConsole.#field_6533 > 0) {
                RS2ClientConsole.#field_6533++;
            }
        }
    }

    // 831 obf: bootstrap.bge.G
    static readonly #method_4998 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_39(value: string): boolean }).method_39('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4997('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_6539 = arg0;
                    RS2ClientConsole.#field_6538 = var1 + 1;
                    RS2ClientConsole.#field_6537 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_6534 = arg0[var1];
                    RS2ClientConsole.#method_5000(false);
                }
            }
        } else {
            RS2ClientConsole.#field_6534 += arg0[0];
            RS2ClientConsole.#field_6536 += arg0[0].length;
        }
    };

    // 831 obf: bootstrap.bge.m
    static #method_4999(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_5002(var1, true, false);
    }

    // 831 obf: bootstrap.bge.a
    static readonly #method_5000 = (arg0: boolean) => {
        RS2ClientConsole.#field_6534 = RS2ClientConsole.#field_6534.trim();
        RS2ClientConsole.#field_6536 = RS2ClientConsole.#field_6534.length;
        if (RS2ClientConsole.#field_6534.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4997('--> ' + RS2ClientConsole.#field_6534);
        RS2ClientConsole.#method_5002(RS2ClientConsole.#field_6534, false, arg0);
        RS2ClientConsole.#field_6535 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_6536 = 0;
            RS2ClientConsole.#field_6534 = '';
        }
    };

    // 831 obf: bootstrap.bge.r
    static #method_5001(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 831 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 831 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 831 obf: bootstrap.bge.k
    static readonly #method_5002 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4997('commands - This command');
                RS2ClientConsole.#method_4997('cls - Clear console');
                RS2ClientConsole.#method_4997('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4997('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_6532 = 0;
                RS2ClientConsole.#field_6533 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_6518.field_4062.method_3347();
                if (field_6518.field_4062.method_3348()) {
                    RS2ClientConsole.#method_4997('FPS on');
                } else {
                    RS2ClientConsole.#method_4997('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_6518.field_2255.method_2734();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2991(var3);
                    const var4 = CameraHelpers.method_2729(var3);
                    RS2ClientConsole.#method_4997('Camera look: xa: ' + var4.field_3194 + ', ya:' + var4.field_3195);
                    const var5 = field_6518.method_1810();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1690: () => unknown }).method_1690();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_1782: (arg0: CoordGrid, arg1: boolean) => void }).method_1782(var7, false);
                            RS2ClientConsole.#method_4997(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_1989 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_1989 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4997('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4997('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_6518.method_1810();
        if (field_6518.clientParameters.field_2326.value !== ModeWhere.field_368 || (var9 !== undefined && (var9 as typeof var9 & { method_1870: () => number }).method_1870() >= 2)) {
            const var10 = field_6518.field_3318.method_3069();
            if (arg0 === 'debug') {
                if (field_6518.field_4063.isOpen()) {
                    field_6518.field_4063.method_3699();
                } else {
                    field_6518.field_4063.method_3700();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_6518.field_2255.method_3071();
                return;
            } else if (arg0 === 'disable2d') {
                field_6519.method_1062();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                let var11 = '';
                if (var8.length >= 4) {
                    var11 = var8[3];
                }
                if (field_6518.field_3591.method_3178()) {
                    field_6518.field_3591.method_3695();
                }
                field_6518.field_3591.method_3696(var8[1], var8[2], var11, true);
                const var12 = LocalStoragePath.method_61('debugconsole');
                localStorage[var12 + 'directlogin.username'] = var8[1];
                localStorage[var12 + 'directlogin.password'] = RS2ClientConsole.#method_5001(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                if (var10.method_2376()) {
                    RS2ClientConsole.#method_4997(field_6524);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4997(field_6524);
                    return;
                }
                let var13 = var8[2].trim();
                var13 += '.runescape.com';
                WorldSwitcher_.method_3684(var13, var1);
                RS2ClientConsole.#method_4997(field_6523);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                if (var10.method_2376()) {
                    RS2ClientConsole.#method_4997(field_6524);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4997(field_6524);
                    return;
                }
                let var14 = var8[2].trim();
                var14 += '.runescape.com';
                WorldSwitcher_.method_3685(var14, var1);
                field_6518.js5ResourceProvider.method_1440(undefined, WorldSwitcher_.method_3677()!.method_2568());
                field_6518.js5ResourceProvider.method_1444();
                RS2ClientConsole.#method_4997(field_6523);
                return;
            } else if (arg0 === 'clientdrop') {
                field_6518.field_3318.method_3698();
            } else if (arg0 === 'errortest') {
                throw new Error('902 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_128();
                if (GameShell.method_129()) {
                    RS2ClientConsole.#method_4997('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4997('Not filtering FPS data');
                }
                return;
            }

            if (var10.method_2376()) {
                const var15 = var10.method_2384(ClientProt.field_3283);
                var15.packet.method_210(arg0.length + 3);
                var15.packet.method_210(arg1 ? 1 : 0);
                var15.packet.method_210(arg2 ? 1 : 0);
                var15.packet.method_221(arg0);
                var10.method_2385(var15);
            }
        }
    };

    private constructor() {}

    // 831 obf: bootstrap.bge.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_6530;
    }

    // 831 obf: bootstrap.bge._bg
    static method_21(arg0?: {
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: class_3;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 831 obf: bootstrap.clientParameters
        clientParameters: { field_2699: { value: { id: number } }; field_2326: { value: unknown } };
        // 831 obf: bootstrap._cpq
        interfaceManager: {
            method_3691: () => void;
            method_3692: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_3693: () => number;
            method_3694: () => number;
        };

        // 831 obf: bootstrap._clk
        method_2743: () => { field_1904: { getValue: () => number } };
        // 831 obf: bootstrap._cjn
        field_3591: typeof LoginManager;
        // 831 obf: bootstrap._cmv
        field_2325: typeof ChatHistory;

        // 831 obf: bootstrap._clb
        method_1810: () =>
            | { method_1870: () => number; method_1690: () => { method_1782: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1690: () => { method_1782: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1870: () => number };
        // 831 obf: bootstrap._cls
        field_2884: typeof FontProvider;

        // 831 obf: bootstrap._ckq
        method_3697: () => number;

        // 831 obf: bootstrap._ckr
        method_121: () => string;

        // 831 obf: bootstrap._cks
        method_122: () => string;
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._cph
        field_4062: typeof ClientDebugOverlay;
        // 831 obf: bootstrap._coy
        field_2255: { method_2734: () => PositionEntity; method_3071: () => void };
        // 831 obf: bootstrap._cms
        field_3318: typeof ConnectionManager;
        // 831 obf: bootstrap._cpl
        field_4063: typeof ClientDebugTopBar;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6518 = arg0!;
        field_6519 = field_6518.field_936.field_1543;
        field_6520 = document;
        RS2ClientConsole.#field_6531 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_6531.length; var1++) {
            RS2ClientConsole.#field_6531[var1] = '';
        }
        RS2ClientConsole.#method_4997(LocalisedText.field_2502[field_6518.clientParameters.field_2699.value.id]);
    }

    // 831 obf: bootstrap.bge._sg
    // 831 obf: bootstrap.bge.q
    static method_434(): void {
        const var1 = field_6518.interfaceManager.method_3692();
        const var2 = field_6518.interfaceManager.method_3693();
        if (!RS2ClientConsole.#field_6540 && Keyboard.isKeyHeld(Keyboard.field_460)) {
            RS2ClientConsole.#field_6540 = true;
            if (
                (field_6518.method_2743().field_1904.getValue() == ConsoleOption.field_1865 || Keyboard.method_63()) &&
                Keyboard.method_62() &&
                (
                    globalThis as typeof globalThis & {
                        // 831 obf: bootstrap._kmr
                        field_91: boolean;
                    }
                ).field_91
            ) {
                const var3 = LocalStoragePath.method_61('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_5001(localStorage[var3 + 'directlogin.password']);
                    if (field_6518.field_3591.method_3178()) {
                        field_6518.field_3591.method_3695();
                    }
                    field_6518.field_3591.method_3696(var4!, var5, '', true);
                    RS2ClientConsole.#method_4997('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4997('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_6530) {
                if (field_6518.method_2743().field_1904.getValue() == ConsoleOption.field_1865 || Keyboard.method_63()) {
                    RS2ClientConsole.#method_4990();
                } else {
                    field_6518.field_2325.method_2067(LocalisedText.field_2503[field_6518.clientParameters.field_2699.value.id]);
                }
            } else if (field_6518.method_2743().field_1904.getValue() == ConsoleOption.field_1865 || Keyboard.method_63()) {
                RS2ClientConsole.#method_4991();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_460)) {
            RS2ClientConsole.#field_6540 = false;
        }

        const var6 = field_6518.method_1810();
        if (var6 !== undefined && (field_6518.clientParameters.field_2326.value !== ModeWhere.field_368 || (var6 as typeof var6 & { method_1870: () => number }).method_1870() >= 2)) {
            if (Keyboard.method_64() && Keyboard.method_62()) {
                const var7 = (var6 as typeof var6 & { method_1690: () => unknown }).method_1690();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_1782: (arg0: CoordGrid, arg1: boolean) => void }).method_1782(var8, false);
                    const var9 = field_6518.interfaceManager.method_3694();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4999(var8.level - var9, var8.x, var8.field_1989);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_6530) {
            return;
        }
        if (field_6527 < 102) {
            field_6527 += 6;
        }
        if (RS2ClientConsole.#field_6538 != -1) {
            if (RS2ClientConsole.#field_6537 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_6538; var10 < RS2ClientConsole.#field_6539.length; var10++) {
                    if ((RS2ClientConsole.#field_6539[var10] as string & { method_39(value: string): boolean }).method_39('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_6539[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4997('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_6538 = var10 + 1;
                        RS2ClientConsole.#field_6537 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_6534 = RS2ClientConsole.#field_6539[var10];
                        RS2ClientConsole.#method_5000(false);
                    }
                }
                RS2ClientConsole.#field_6538 = -1;
            }
        }
        if (field_6518.interfaceManager.method_3694() !== 0) {
            RS2ClientConsole.#field_6533 -= Math.floor(field_6518.interfaceManager.method_3694() * 5);
            if (RS2ClientConsole.#field_6533 >= RS2ClientConsole.#field_6532) {
                RS2ClientConsole.#field_6533 = RS2ClientConsole.#field_6532 - 1;
            } else if (RS2ClientConsole.#field_6533 < 0) {
                RS2ClientConsole.#field_6533 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_455) {
                RS2ClientConsole.#method_5000(false);
            } else if (var13.keyCode === Keyboard.field_451) {
                RS2ClientConsole.#method_5000(true);
            } else if (var13.keyCode === Keyboard.field_456 && RS2ClientConsole.#field_6536 > 0) {
                RS2ClientConsole.#field_6534 =
                    RS2ClientConsole.#field_6534.substring(0, RS2ClientConsole.#field_6536 - 1) +
                    RS2ClientConsole.#field_6534.substring(RS2ClientConsole.#field_6536);
                RS2ClientConsole.#field_6536--;
            } else if (var13.keyCode === Keyboard.field_471 && RS2ClientConsole.#field_6536 < RS2ClientConsole.#field_6534.length) {
                RS2ClientConsole.#field_6534 =
                    RS2ClientConsole.#field_6534.substring(0, RS2ClientConsole.#field_6536) +
                    RS2ClientConsole.#field_6534.substring(RS2ClientConsole.#field_6536 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_466 && RS2ClientConsole.#field_6536 > 0) {
                    RS2ClientConsole.#field_6536--;
                } else if (var13.keyCode === Keyboard.field_467 && RS2ClientConsole.#field_6536 < RS2ClientConsole.#field_6534.length) {
                    RS2ClientConsole.#field_6536++;
                } else if (var13.keyCode === Keyboard.field_472) {
                    RS2ClientConsole.#field_6536 = 0;
                } else if (var13.keyCode === Keyboard.field_473) {
                    RS2ClientConsole.#field_6536 = RS2ClientConsole.#field_6534.length;
                } else if (var13.keyCode === Keyboard.field_474) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6533 += 5;
                        if (RS2ClientConsole.#field_6533 >= RS2ClientConsole.#field_6532) {
                            RS2ClientConsole.#field_6533 = RS2ClientConsole.#field_6532 - 1;
                        }
                    } else if (RS2ClientConsole.#field_6535 < RS2ClientConsole.#field_6531!.length) {
                        RS2ClientConsole.#field_6535++;
                        RS2ClientConsole.#method_4994();
                        RS2ClientConsole.#field_6536 = RS2ClientConsole.#field_6534.length;
                    }
                } else if (var13.keyCode === Keyboard.field_475) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6533 -= 5;
                        if (RS2ClientConsole.#field_6533 < 0) {
                            RS2ClientConsole.#field_6533 = 0;
                        }
                    } else if (RS2ClientConsole.#field_6535 > 0) {
                        RS2ClientConsole.#field_6535--;
                        RS2ClientConsole.#method_4994();
                        RS2ClientConsole.#field_6536 = RS2ClientConsole.#field_6534.length;
                    }
                }
            } else if (StringTools.method_50(var13.keyChar) || field_6522.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_6534 =
                    RS2ClientConsole.#field_6534.substring(0, RS2ClientConsole.#field_6536) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_6534.substring(RS2ClientConsole.#field_6536);
                RS2ClientConsole.#field_6536++;
            }
        }
        field_6518.interfaceManager.method_3691();
    }

    // 831 obf: bootstrap.bge._xdf
    static method_3701(arg0: string): void {
        RS2ClientConsole.#field_6534 = arg0;
        RS2ClientConsole.#field_6536 = RS2ClientConsole.#field_6534.length;
    }

    // 831 obf: bootstrap.bge._iv
    // 831 obf: bootstrap.bge.x
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_6530) {
            return;
        }
        if (field_6528 === null) {
            const var1 = (HardCodedSprites.field_2179.field_2181 as { field_1267: number }).field_1267;
            if (var1 !== -1) {
                field_6528 = field_6518.field_2884.method_1406(var1);
            }
        }
        const var2 = field_6518.field_936.getCanvasWidth();
        const var3 = field_6518.field_936.getCanvasHeight();
        field_6518.field_936.method_766(0, 0, var2, field_6521);
        field_6519.method_1072(0, 0, var2, field_6521, 857896704 | field_6527, 0, 0, 0, 0, null, field_6527 === 255);
        field_6519.method_1072(
            0,
            field_6521 - field_6525,
            var2,
            field_6521 - field_6525 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_6527 === 255
        );
        const var4 = (field_6521 - field_6526) / field_6526;
        if (RS2ClientConsole.#field_6532 > 0) {
            const var5 = field_6521 - 4 - field_6526 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_6532 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_6532 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_6532 - 1 - RS2ClientConsole.#field_6533) * (var5 - var6)) /
                    (RS2ClientConsole.#field_6532 - 1);
            }
            field_6519.method_1072(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_6527, 0, 0, 0, 0, null, field_6527 === 255);
            if (field_6528 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_6533;
                    var8 < RS2ClientConsole.#field_6533 + var4 && var8 < RS2ClientConsole.#field_6532;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_6531![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_1396 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_6528,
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
                                typeof FontRenderer.method_1396
                        )(
                            RS2ClientConsole.#method_4996(var9[var11]),
                            var12,
                            field_6521 - field_6525 - (var8 - RS2ClientConsole.#field_6533) * field_6526,
                            field_6528,
                            -1,
                            -1,
                            TextAlignment.field_872,
                            TextAlignment.field_874,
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
        if (field_6528 !== null) {
            const var13 = new Date(field_6518.method_3697() * 1e3);
            (
                FontRenderer.method_1396 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6528,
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
                    typeof FontRenderer.method_1396
            )(
                'Build: ' + field_6518.method_121() + ':' + field_6518.method_122() + '/JS',
                var2 - 25,
                field_6521 - field_6525 * 2,
                field_6528,
                -1,
                -1,
                TextAlignment.field_874,
                TextAlignment.field_874,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1396 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6528,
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
                    typeof FontRenderer.method_1396
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_6521 - field_6525,
                field_6528,
                -1,
                -1,
                TextAlignment.field_874,
                TextAlignment.field_874,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1396 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6528,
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
                    typeof FontRenderer.method_1396
            )(
                '--> ' + RS2ClientConsole.#method_4996(RS2ClientConsole.#field_6534),
                10,
                field_6521 - field_6525 + 3,
                field_6528,
                -1,
                -1,
                TextAlignment.field_872,
                TextAlignment.field_872,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_6518.field_2119.method_1607() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_1398 as ((arg0: string, arg1: typeof field_6528, arg2: null) => number) &
                            typeof FontRenderer.method_1398
                    )(
                        '--> ' + RS2ClientConsole.#method_4996(RS2ClientConsole.#field_6534).substring(0, RS2ClientConsole.#field_6536),
                        field_6528,
                        null
                    );
                const var15 = field_6521 - 15;
                field_6519.method_1072(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_6519.method_844();
    }

    // 831 obf: bootstrap.bge._xdh
    static readonly method_3702: (arg0: string) => void = RS2ClientConsole.#method_4997;

    // 831 obf: bootstrap.bge._xdj
    static readonly method_3641: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4999;

    // 831 obf: bootstrap.bge._xdk
    static readonly method_3703: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_5002;
}
