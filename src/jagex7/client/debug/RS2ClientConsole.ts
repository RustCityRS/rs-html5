import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_130 } from '../../unidentified/class_130';
import { ModeWhere } from '../../constants/ModeWhere';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { GameShell } from '../../framework/baseapp/GameShell';
import { CameraHelpers } from '../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { quat4 } from '../../glMatrix/quat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_50 } from '../../unidentified/class_50';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher } from '../login/WorldSwitcher';

// 783 obf: bootstrap.pf.t
let field_5512:
    | ((arg0?: {
          // 783 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_5515.onpaste;

// Candidate method: _bg = init

// 783 obf: bootstrap.pf.N
let field_5513: {
    // 783 obf: bootstrap._bh
    field_159: {
        field_215: class_130;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 783 obf: bootstrap.clientParameters
    clientParameters: { field_2271: { value: { id: number } }; field_2268: { value: unknown } };
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_2243: () => void;
        method_2244: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_2245: () => number;
        method_2246: () => number;
    };

    // 783 obf: bootstrap._cjm
    method_2116: () => { field_1630: { getValue: () => number } };
    // 783 obf: bootstrap._chp
    field_2675: { method_2247: (arg0: string, arg1: string) => void };
    // 783 obf: bootstrap._cld
    field_2676: { method_2248: (arg0: string) => void };

    // 783 obf: bootstrap._cjd
    method_1744: () =>
        | { method_2249: () => number; method_1748: () => { method_2250: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1748: () => { method_2250: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_2249: () => number };
    // 783 obf: bootstrap._cjx
    field_2677: { method_1144: (arg0: number) => unknown };

    // 783 obf: bootstrap._ciu
    method_2251: () => number;

    // 783 obf: bootstrap._ciw
    method_365: () => string;

    // 783 obf: bootstrap._cix
    method_366: () => string;
    // 783 obf: bootstrap._bwm
    field_1693: { method_1746: () => number };
    // 783 obf: bootstrap._cmz
    field_2678: typeof ClientDebugOverlay;
    // 783 obf: bootstrap._cmu
    field_1691: { method_1682: () => PositionEntity; method_2254: () => void };
    // 783 obf: bootstrap._cnb
    field_2679: typeof ClientDebugTopBar;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 783 obf: bootstrap._clb
    field_2649: typeof ConnectionManager;
};
// 783 obf: bootstrap.pf.a
let field_5514: {
    // 783 obf: bootstrap._lhi
    method_771: (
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

    // 783 obf: bootstrap._bre
    method_1120: () => void;

    // 783 obf: bootstrap._lha
    method_1461: () => void;
};
// 783 obf: bootstrap.pf.q
let field_5515: typeof document;
// 783 obf: bootstrap.pf.f
const field_5516 = 350;
// 783 obf: bootstrap.pf.j
const field_5517 = '\\/.:, _-+[]~@';
// 783 obf: bootstrap.pf.O
const field_5518 = 'Success';
// 783 obf: bootstrap.pf.v
const field_5519 = 'Failure';
// 783 obf: bootstrap.pf.B
const field_5520 = 20;
// 783 obf: bootstrap.pf.s
const field_5521 = 15;
// 783 obf: bootstrap.pf.H
let field_5522 = 0;
// 783 obf: bootstrap.pf.I
let field_5523: unknown = null;

// 783 obf: bootstrap.pf.F
// 783 obf: bootstrap.pf
export class RS2ClientConsole {
    // 783 obf: bootstrap.pf.y
    static readonly #field_5524 = new Float64Array(3);

    // 783 obf: bootstrap.pf.o
    static #field_5525 = false;

    // 783 obf: bootstrap.pf.z
    static #field_5526: string[] | null = null;

    // 783 obf: bootstrap.pf.e
    static #field_5527 = 0;

    // 783 obf: bootstrap.pf.d
    static #field_5528 = 0;

    // 783 obf: bootstrap.pf.c
    static #field_5529 = '';

    // 783 obf: bootstrap.pf.r
    static #field_5530 = 0;

    // 783 obf: bootstrap.pf.m
    static #field_5531 = 0;

    // 783 obf: bootstrap.pf.h
    static #field_5532: number;

    // 783 obf: bootstrap.pf.n
    static #field_5533 = -1;

    // 783 obf: bootstrap.pf.J
    static #field_5534: string[];

    // 783 obf: bootstrap.pf.i
    static #field_5535 = false;

    // 783 obf: bootstrap.pf.E
    static #method_4482(): void {
        if (RS2ClientConsole.#field_5526 === null) {
            RS2ClientConsole.method_1();
        }
        RS2ClientConsole.#field_5525 = true;
        field_5522 = 0;
        field_5512 = field_5515.onpaste;
        (field_5515.onpaste as
            | typeof field_5515.onpaste
            | ((arg0?: {
                  // 783 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4484;
    }

    // 783 obf: bootstrap.pf.G
    static #method_4483(): void {
        RS2ClientConsole.#field_5525 = false;
        field_5513.field_1694.method_2243();
        (field_5515.onpaste as
            | typeof field_5515.onpaste
            | ((arg0?: {
                  // 783 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_5512;
    }

    // 783 obf: bootstrap.pf.D
    static #method_4484(arg0?: {
        // 783 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4490(var1.split('\n'));
            }
        }
    }

    // 783 obf: bootstrap.pf.g
    static #method_4486(): void {
        if (RS2ClientConsole.#field_5530 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_5526!.length; var2++) {
                if (RS2ClientConsole.#field_5526![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_5530) {
                    RS2ClientConsole.#field_5529 = RS2ClientConsole.#field_5526![var2].substring(
                        RS2ClientConsole.#field_5526![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_5529 = '';
        }
    }

    // 783 obf: bootstrap.pf.A
    static readonly #method_4488 = (arg0: string) => {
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

    // 783 obf: bootstrap.pf.M
    static #method_4489(arg0: string): void {
        if (RS2ClientConsole.#field_5526 === null) {
            RS2ClientConsole.method_1();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_5527; var3 > 0; var3--) {
            RS2ClientConsole.#field_5526![var3] = RS2ClientConsole.#field_5526![var3 - 1];
        }
        RS2ClientConsole.#field_5526![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_5527 < RS2ClientConsole.#field_5526!.length - 1) {
            RS2ClientConsole.#field_5527++;
            if (RS2ClientConsole.#field_5528 > 0) {
                RS2ClientConsole.#field_5528++;
            }
        }
    }

    // 783 obf: bootstrap.pf.C
    static readonly #method_4490 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_19(value: string): boolean }).method_19('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4489('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_5534 = arg0;
                    RS2ClientConsole.#field_5533 = var1 + 1;
                    RS2ClientConsole.#field_5532 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_5529 = arg0[var1];
                    RS2ClientConsole.#method_4492(false);
                }
            }
        } else {
            RS2ClientConsole.#field_5529 += arg0[0];
            RS2ClientConsole.#field_5531 += arg0[0].length;
        }
    };

    // 783 obf: bootstrap.pf.L
    static #method_4491(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_4494(var1, true, false);
    }

    // 783 obf: bootstrap.pf.b
    static readonly #method_4492 = (arg0: boolean) => {
        RS2ClientConsole.#field_5529 = RS2ClientConsole.#field_5529.trim();
        RS2ClientConsole.#field_5531 = RS2ClientConsole.#field_5529.length;
        if (RS2ClientConsole.#field_5529.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4489('--> ' + RS2ClientConsole.#field_5529);
        RS2ClientConsole.#method_4494(RS2ClientConsole.#field_5529, false, arg0);
        RS2ClientConsole.#field_5530 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_5531 = 0;
            RS2ClientConsole.#field_5529 = '';
        }
    };

    // 783 obf: bootstrap.pf.k
    static #method_4493(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 783 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 783 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 783 obf: bootstrap.pf.K
    static readonly #method_4494 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4489('commands - This command');
                RS2ClientConsole.#method_4489('cls - Clear console');
                RS2ClientConsole.#method_4489('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4489('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_5527 = 0;
                RS2ClientConsole.#field_5528 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_5513.field_2678.method_2252();
                if (field_5513.field_2678.method_2253()) {
                    RS2ClientConsole.#method_4489('FPS on');
                } else {
                    RS2ClientConsole.#method_4489('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_5513.field_1691.method_1682();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_1685(var3);
                    const var4 = CameraHelpers.method_1676(var3);
                    RS2ClientConsole.#method_4489('Camera look: xa: ' + var4.field_1689 + ', ya:' + var4.field_1690);
                    const var5 = field_5513.method_1744();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1748: () => unknown }).method_1748();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_2250: (arg0: CoordGrid, arg1: boolean) => void }).method_2250(var7, false);
                            RS2ClientConsole.#method_4489(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_1784 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_1784 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4489('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4489('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_5513.method_1744();
        if (field_5513.clientParameters.field_2268.value !== ModeWhere.field_552 || (var9 !== undefined && (var9 as typeof var9 & { method_2249: () => number }).method_2249() >= 2)) {
            if (arg0 === 'debug') {
                if (field_5513.field_2679.isOpen()) {
                    field_5513.field_2679.method_2255();
                } else {
                    field_5513.field_2679.method_2256();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_5513.field_1691.method_2254();
                return;
            } else if (arg0 === 'disable2d') {
                field_5514.method_1461();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                field_5513.field_2675.method_2247(var8[1], var8[2]);
                const var10 = LocalStoragePath.method_340('debugconsole');
                localStorage[var10 + 'directlogin.username'] = var8[1];
                localStorage[var10 + 'directlogin.password'] = RS2ClientConsole.#method_4493(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4489(field_5519);
                    return;
                }
                let var11 = var8[2].trim();
                var11 += '.runescape.com';
                WorldSwitcher.method_2186(var11, var1);
                RS2ClientConsole.#method_4489(field_5518);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4489(field_5519);
                    return;
                }
                let var12 = var8[2].trim();
                var12 += '.runescape.com';
                WorldSwitcher.method_2187(var12, var1);
                field_5513.js5ResourceProvider.method_580(undefined, WorldSwitcher.method_2176()!.method_1760());
                field_5513.js5ResourceProvider.method_585();
                RS2ClientConsole.#method_4489(field_5518);
                return;
            } else if (arg0 === 'clientdrop') {
                field_5513.field_2649.method_2257();
            } else if (arg0 === 'errortest') {
                throw new Error('1780 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_372();
                if (GameShell.method_373()) {
                    RS2ClientConsole.#method_4489('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4489('Not filtering FPS data');
                }
                return;
            }

            const var13 = field_5513.field_2649.method_2258();
            if (var13.method_2259()) {
                const var14 = var13.method_2172(ClientProt.field_2455);
                var14.packet.method_454(arg0.length + 3);
                var14.packet.method_454(arg1 ? 1 : 0);
                var14.packet.method_454(arg2 ? 1 : 0);
                var14.packet.method_465(arg0);
                var13.method_2173(var14);
            }
        }
    };

    private constructor() {}

    // 783 obf: bootstrap.pf.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_5525;
    }

    // 783 obf: bootstrap.pf._bg
    static method_1(arg0?: {
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: class_130;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 783 obf: bootstrap.clientParameters
        clientParameters: { field_2271: { value: { id: number } }; field_2268: { value: unknown } };
        // 783 obf: bootstrap._ckj
        field_1694: {
            method_2243: () => void;
            method_2244: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_2245: () => number;
            method_2246: () => number;
        };

        // 783 obf: bootstrap._cjm
        method_2116: () => { field_1630: { getValue: () => number } };
        // 783 obf: bootstrap._chp
        field_2675: typeof LoginManager;
        // 783 obf: bootstrap._cld
        field_2676: typeof ChatHistory;

        // 783 obf: bootstrap._cjd
        method_1744: () =>
            | { method_2249: () => number; method_1748: () => { method_2250: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1748: () => { method_2250: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_2249: () => number };
        // 783 obf: bootstrap._cjx
        field_2677: typeof FontProvider;

        // 783 obf: bootstrap._ciu
        method_2251: () => number;

        // 783 obf: bootstrap._ciw
        method_365: () => string;

        // 783 obf: bootstrap._cix
        method_366: () => string;
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cmz
        field_2678: typeof ClientDebugOverlay;
        // 783 obf: bootstrap._cmu
        field_1691: { method_1682: () => PositionEntity; method_2254: () => void };
        // 783 obf: bootstrap._cnb
        field_2679: typeof ClientDebugTopBar;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._clb
        field_2649: typeof ConnectionManager;
    }): void {
        field_5513 = arg0!;
        field_5514 = field_5513.field_159.field_215;
        field_5515 = document;
        RS2ClientConsole.#field_5526 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_5526.length; var1++) {
            RS2ClientConsole.#field_5526[var1] = '';
        }
        RS2ClientConsole.#method_4489(LocalisedText.field_1879[field_5513.clientParameters.field_2271.value.id]);
    }

    // 783 obf: bootstrap.pf._rq
    // 783 obf: bootstrap.pf.x
    static method_698(): void {
        const var1 = field_5513.field_1694.method_2244();
        const var2 = field_5513.field_1694.method_2245();
        if (!RS2ClientConsole.#field_5535 && Keyboard.isKeyHeld(Keyboard.field_496)) {
            RS2ClientConsole.#field_5535 = true;
            if ((field_5513.method_2116().field_1630.getValue() == class_50.field_1524 || Keyboard.method_321()) && Keyboard.method_320()) {
                const var3 = LocalStoragePath.method_340('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_4493(localStorage[var3 + 'directlogin.password']);
                    field_5513.field_2675.method_2247(var4!, var5);
                    RS2ClientConsole.#method_4489('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4489('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_5525) {
                if (field_5513.method_2116().field_1630.getValue() == class_50.field_1524 || Keyboard.method_321()) {
                    RS2ClientConsole.#method_4482();
                } else {
                    field_5513.field_2676.method_2248(LocalisedText.field_1880[field_5513.clientParameters.field_2271.value.id]);
                }
            } else if (field_5513.method_2116().field_1630.getValue() == class_50.field_1524 || Keyboard.method_321()) {
                RS2ClientConsole.#method_4483();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_496)) {
            RS2ClientConsole.#field_5535 = false;
        }

        const var6 = field_5513.method_1744();
        if (var6 !== undefined && (field_5513.clientParameters.field_2268.value !== ModeWhere.field_552 || (var6 as typeof var6 & { method_2249: () => number }).method_2249() >= 2)) {
            if (Keyboard.method_322() && Keyboard.method_320()) {
                const var7 = (var6 as typeof var6 & { method_1748: () => unknown }).method_1748();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_2250: (arg0: CoordGrid, arg1: boolean) => void }).method_2250(var8, false);
                    const var9 = field_5513.field_1694.method_2246();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4491(var8.level - var9, var8.x, var8.field_1784);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_5525) {
            return;
        }
        if (field_5522 < 102) {
            field_5522 += 6;
        }
        if (RS2ClientConsole.#field_5533 != -1) {
            if (RS2ClientConsole.#field_5532 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_5533; var10 < RS2ClientConsole.#field_5534.length; var10++) {
                    if ((RS2ClientConsole.#field_5534[var10] as string & { method_19(value: string): boolean }).method_19('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_5534[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4489('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_5533 = var10 + 1;
                        RS2ClientConsole.#field_5532 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_5529 = RS2ClientConsole.#field_5534[var10];
                        RS2ClientConsole.#method_4492(false);
                    }
                }
                RS2ClientConsole.#field_5533 = -1;
            }
        }
        if (field_5513.field_1694.method_2246() !== 0) {
            RS2ClientConsole.#field_5528 -= Math.floor(field_5513.field_1694.method_2246() * 5);
            if (RS2ClientConsole.#field_5528 >= RS2ClientConsole.#field_5527) {
                RS2ClientConsole.#field_5528 = RS2ClientConsole.#field_5527 - 1;
            } else if (RS2ClientConsole.#field_5528 < 0) {
                RS2ClientConsole.#field_5528 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_491) {
                RS2ClientConsole.#method_4492(false);
            } else if (var13.keyCode === Keyboard.field_487) {
                RS2ClientConsole.#method_4492(true);
            } else if (var13.keyCode === Keyboard.field_492 && RS2ClientConsole.#field_5531 > 0) {
                RS2ClientConsole.#field_5529 =
                    RS2ClientConsole.#field_5529.substring(0, RS2ClientConsole.#field_5531 - 1) +
                    RS2ClientConsole.#field_5529.substring(RS2ClientConsole.#field_5531);
                RS2ClientConsole.#field_5531--;
            } else if (var13.keyCode === Keyboard.field_507 && RS2ClientConsole.#field_5531 < RS2ClientConsole.#field_5529.length) {
                RS2ClientConsole.#field_5529 =
                    RS2ClientConsole.#field_5529.substring(0, RS2ClientConsole.#field_5531) +
                    RS2ClientConsole.#field_5529.substring(RS2ClientConsole.#field_5531 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_502 && RS2ClientConsole.#field_5531 > 0) {
                    RS2ClientConsole.#field_5531--;
                } else if (var13.keyCode === Keyboard.field_503 && RS2ClientConsole.#field_5531 < RS2ClientConsole.#field_5529.length) {
                    RS2ClientConsole.#field_5531++;
                } else if (var13.keyCode === Keyboard.field_508) {
                    RS2ClientConsole.#field_5531 = 0;
                } else if (var13.keyCode === Keyboard.field_509) {
                    RS2ClientConsole.#field_5531 = RS2ClientConsole.#field_5529.length;
                } else if (var13.keyCode === Keyboard.field_510) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_5528 += 5;
                        if (RS2ClientConsole.#field_5528 >= RS2ClientConsole.#field_5527) {
                            RS2ClientConsole.#field_5528 = RS2ClientConsole.#field_5527 - 1;
                        }
                    } else if (RS2ClientConsole.#field_5530 < RS2ClientConsole.#field_5526!.length) {
                        RS2ClientConsole.#field_5530++;
                        RS2ClientConsole.#method_4486();
                        RS2ClientConsole.#field_5531 = RS2ClientConsole.#field_5529.length;
                    }
                } else if (var13.keyCode === Keyboard.field_511) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_5528 -= 5;
                        if (RS2ClientConsole.#field_5528 < 0) {
                            RS2ClientConsole.#field_5528 = 0;
                        }
                    } else if (RS2ClientConsole.#field_5530 > 0) {
                        RS2ClientConsole.#field_5530--;
                        RS2ClientConsole.#method_4486();
                        RS2ClientConsole.#field_5531 = RS2ClientConsole.#field_5529.length;
                    }
                }
            } else if (StringTools.method_417(var13.keyChar) || field_5517.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_5529 =
                    RS2ClientConsole.#field_5529.substring(0, RS2ClientConsole.#field_5531) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_5529.substring(RS2ClientConsole.#field_5531);
                RS2ClientConsole.#field_5531++;
            }
        }
        field_5513.field_1694.method_2243();
    }

    // 783 obf: bootstrap.pf._vom
    static method_2260(arg0: string): void {
        RS2ClientConsole.#field_5529 = arg0;
        RS2ClientConsole.#field_5531 = RS2ClientConsole.#field_5529.length;
    }

    // 783 obf: bootstrap.pf._io
    // 783 obf: bootstrap.pf.u
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_5525) {
            return;
        }
        if (field_5523 === null) {
            const var1 = (HardCodedSprites.field_2635.field_2637 as { field_634: number }).field_634;
            if (var1 !== -1) {
                field_5523 = field_5513.field_2677.method_1144(var1);
            }
        }
        const var2 = field_5513.field_159.getCanvasWidth();
        const var3 = field_5513.field_159.getCanvasHeight();
        field_5513.field_159.method_808(0, 0, var2, field_5516);
        field_5514.method_771(0, 0, var2, field_5516, 857896704 | field_5522, 0, 0, 0, 0, null, field_5522 === 255);
        field_5514.method_771(
            0,
            field_5516 - field_5520,
            var2,
            field_5516 - field_5520 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_5522 === 255
        );
        const var4 = (field_5516 - field_5521) / field_5521;
        if (RS2ClientConsole.#field_5527 > 0) {
            const var5 = field_5516 - 4 - field_5521 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_5527 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_5527 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_5527 - 1 - RS2ClientConsole.#field_5528) * (var5 - var6)) /
                    (RS2ClientConsole.#field_5527 - 1);
            }
            field_5514.method_771(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_5522, 0, 0, 0, 0, null, field_5522 === 255);
            if (field_5523 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_5528;
                    var8 < RS2ClientConsole.#field_5528 + var4 && var8 < RS2ClientConsole.#field_5527;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_5526![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_785 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_5523,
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
                                typeof FontRenderer.method_785
                        )(
                            RS2ClientConsole.#method_4488(var9[var11]),
                            var12,
                            field_5516 - field_5520 - (var8 - RS2ClientConsole.#field_5528) * field_5521,
                            field_5523,
                            -1,
                            -1,
                            TextAlignment.field_966,
                            TextAlignment.field_968,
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
        if (field_5523 !== null) {
            const var13 = new Date(field_5513.method_2251() * 1e3);
            (
                FontRenderer.method_785 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5523,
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
                    typeof FontRenderer.method_785
            )(
                'Build: ' + field_5513.method_365() + ':' + field_5513.method_366() + '/JS',
                var2 - 25,
                field_5516 - field_5520 * 2,
                field_5523,
                -1,
                -1,
                TextAlignment.field_968,
                TextAlignment.field_968,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_785 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5523,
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
                    typeof FontRenderer.method_785
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_5516 - field_5520,
                field_5523,
                -1,
                -1,
                TextAlignment.field_968,
                TextAlignment.field_968,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_785 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5523,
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
                    typeof FontRenderer.method_785
            )(
                '--> ' + RS2ClientConsole.#method_4488(RS2ClientConsole.#field_5529),
                10,
                field_5516 - field_5520 + 3,
                field_5523,
                -1,
                -1,
                TextAlignment.field_966,
                TextAlignment.field_966,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_5513.field_1693.method_1746() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_787 as ((arg0: string, arg1: typeof field_5523, arg2: null) => number) &
                            typeof FontRenderer.method_787
                    )(
                        '--> ' + RS2ClientConsole.#method_4488(RS2ClientConsole.#field_5529).substring(0, RS2ClientConsole.#field_5531),
                        field_5523,
                        null
                    );
                const var15 = field_5516 - 15;
                field_5514.method_771(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_5514.method_1120();
    }

    // 783 obf: bootstrap.pf._vop
    static readonly method_2261: (arg0: string) => void = RS2ClientConsole.#method_4489;

    // 783 obf: bootstrap.pf._voq
    static readonly method_2262: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4491;

    // 783 obf: bootstrap.pf._vor
    static readonly method_2263: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_4494;
}
