import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_105 } from '../../unidentified/class_105';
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
import { class_154 } from '../../unidentified/class_154';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher } from '../login/WorldSwitcher';

// 822 obf: bootstrap.bki.z
let field_5746:
    | ((arg0?: {
          // 822 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_5749.onpaste;

// Candidate method: _bg = init

// 822 obf: bootstrap.bki.N
let field_5747: {
    // 822 obf: bootstrap._bi
    field_236: {
        field_844: class_105;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 822 obf: bootstrap.clientParameters
    clientParameters: { field_2564: { value: { id: number } }; field_1821: { value: unknown } };
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_2161: () => void;
        method_2162: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_2163: () => number;
        method_2164: () => number;
    };

    // 822 obf: bootstrap._ckr
    method_2034: () => { field_1052: { getValue: () => number } };
    // 822 obf: bootstrap._cik
    field_2578: { method_2165: (arg0: string, arg1: string, arg2: string, arg3: boolean) => void };
    // 822 obf: bootstrap._cly
    field_1820: { method_2166: (arg0: string) => void };

    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1855: () => number; method_1608: () => { method_1781: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1608: () => { method_1781: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1855: () => number };
    // 822 obf: bootstrap._ckz
    field_2579: { method_783: (arg0: number) => unknown };

    // 822 obf: bootstrap._cjt
    method_2167: () => number;

    // 822 obf: bootstrap._cjv
    method_996: () => string;

    // 822 obf: bootstrap._cjw
    method_997: () => string;
    // 822 obf: bootstrap._bwx
    field_1612: { method_1681: () => number };
    // 822 obf: bootstrap._com
    field_41: typeof ClientDebugOverlay;
    // 822 obf: bootstrap._coc
    field_1653: { method_2170: () => PositionEntity; method_2172: () => void };
    // 822 obf: bootstrap._clv
    field_2356: typeof ConnectionManager;
    // 822 obf: bootstrap._cor
    field_2580: typeof ClientDebugTopBar;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
};
// 822 obf: bootstrap.bki.M
let field_5748: {
    // 822 obf: bootstrap._lqj
    method_762: (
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

    // 822 obf: bootstrap._brp
    method_601: () => void;

    // 822 obf: bootstrap._lqb
    method_1205: () => void;
};
// 822 obf: bootstrap.bki.s
let field_5749: typeof document;
// 822 obf: bootstrap.bki.e
const field_5750 = 350;
// 822 obf: bootstrap.bki.k
const field_5751 = '\\/.:, _-+[]~@';
// 822 obf: bootstrap.bki.q
const field_5752 = 'Success';
// 822 obf: bootstrap.bki.B
const field_5753 = 'Failure';
// 822 obf: bootstrap.bki.F
const field_5754 = 20;
// 822 obf: bootstrap.bki.y
const field_5755 = 15;
// 822 obf: bootstrap.bki.L
let field_5756 = 0;
// 822 obf: bootstrap.bki.O
let field_5757: unknown = null;

// 822 obf: bootstrap.bki.J
// 822 obf: bootstrap.bki
export class RS2ClientConsole {
    // 822 obf: bootstrap.bki.C
    static readonly #field_5758 = new Float64Array(3);

    // 822 obf: bootstrap.bki.r
    static #field_5759 = false;

    // 822 obf: bootstrap.bki.D
    static #field_5760: string[] | null = null;

    // 822 obf: bootstrap.bki.d
    static #field_5761 = 0;

    // 822 obf: bootstrap.bki.c
    static #field_5762 = 0;

    // 822 obf: bootstrap.bki.b
    static #field_5763 = '';

    // 822 obf: bootstrap.bki.u
    static #field_5764 = 0;

    // 822 obf: bootstrap.bki.n
    static #field_5765 = 0;

    // 822 obf: bootstrap.bki.h
    static #field_5766: number;

    // 822 obf: bootstrap.bki.o
    static #field_5767 = -1;

    // 822 obf: bootstrap.bki.P
    static #field_5768: string[];

    // 822 obf: bootstrap.bki.i
    static #field_5769 = false;

    // 822 obf: bootstrap.bki.I
    static #method_4692(): void {
        if (RS2ClientConsole.#field_5760 === null) {
            RS2ClientConsole.method_1();
        }
        RS2ClientConsole.#field_5759 = true;
        field_5756 = 0;
        field_5746 = field_5749.onpaste;
        (field_5749.onpaste as
            | typeof field_5749.onpaste
            | ((arg0?: {
                  // 822 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4694;
    }

    // 822 obf: bootstrap.bki.K
    static #method_4693(): void {
        RS2ClientConsole.#field_5759 = false;
        field_5747.interfaceManager.method_2161();
        (field_5749.onpaste as
            | typeof field_5749.onpaste
            | ((arg0?: {
                  // 822 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_5746;
    }

    // 822 obf: bootstrap.bki.H
    static #method_4694(arg0?: {
        // 822 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4700(var1.split('\n'));
            }
        }
    }

    // 822 obf: bootstrap.bki.g
    static #method_4696(): void {
        if (RS2ClientConsole.#field_5764 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_5760!.length; var2++) {
                if (RS2ClientConsole.#field_5760![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_5764) {
                    RS2ClientConsole.#field_5763 = RS2ClientConsole.#field_5760![var2].substring(
                        RS2ClientConsole.#field_5760![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_5763 = '';
        }
    }

    // 822 obf: bootstrap.bki.E
    static readonly #method_4698 = (arg0: string) => {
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

    // 822 obf: bootstrap.bki.x
    static #method_4699(arg0: string): void {
        if (RS2ClientConsole.#field_5760 === null) {
            RS2ClientConsole.method_1();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_5761; var3 > 0; var3--) {
            RS2ClientConsole.#field_5760![var3] = RS2ClientConsole.#field_5760![var3 - 1];
        }
        RS2ClientConsole.#field_5760![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_5761 < RS2ClientConsole.#field_5760!.length - 1) {
            RS2ClientConsole.#field_5761++;
            if (RS2ClientConsole.#field_5762 > 0) {
                RS2ClientConsole.#field_5762++;
            }
        }
    }

    // 822 obf: bootstrap.bki.G
    static readonly #method_4700 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_19(value: string): boolean }).method_19('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4699('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_5768 = arg0;
                    RS2ClientConsole.#field_5767 = var1 + 1;
                    RS2ClientConsole.#field_5766 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_5763 = arg0[var1];
                    RS2ClientConsole.#method_4702(false);
                }
            }
        } else {
            RS2ClientConsole.#field_5763 += arg0[0];
            RS2ClientConsole.#field_5765 += arg0[0].length;
        }
    };

    // 822 obf: bootstrap.bki.v
    static #method_4701(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_4704(var1, true, false);
    }

    // 822 obf: bootstrap.bki.a
    static readonly #method_4702 = (arg0: boolean) => {
        RS2ClientConsole.#field_5763 = RS2ClientConsole.#field_5763.trim();
        RS2ClientConsole.#field_5765 = RS2ClientConsole.#field_5763.length;
        if (RS2ClientConsole.#field_5763.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4699('--> ' + RS2ClientConsole.#field_5763);
        RS2ClientConsole.#method_4704(RS2ClientConsole.#field_5763, false, arg0);
        RS2ClientConsole.#field_5764 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_5765 = 0;
            RS2ClientConsole.#field_5763 = '';
        }
    };

    // 822 obf: bootstrap.bki.m
    static #method_4703(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 822 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 822 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 822 obf: bootstrap.bki.t
    static readonly #method_4704 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4699('commands - This command');
                RS2ClientConsole.#method_4699('cls - Clear console');
                RS2ClientConsole.#method_4699('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4699('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_5761 = 0;
                RS2ClientConsole.#field_5762 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_5747.field_41.method_2168();
                if (field_5747.field_41.method_2169()) {
                    RS2ClientConsole.#method_4699('FPS on');
                } else {
                    RS2ClientConsole.#method_4699('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_5747.field_1653.method_2170();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2171(var3);
                    const var4 = CameraHelpers.method_1938(var3);
                    RS2ClientConsole.#method_4699('Camera look: xa: ' + var4.field_1855 + ', ya:' + var4.field_1856);
                    const var5 = field_5747.method_1809();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1608: () => unknown }).method_1608();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_1781: (arg0: CoordGrid, arg1: boolean) => void }).method_1781(var7, false);
                            RS2ClientConsole.#method_4699(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_1519 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_1519 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4699('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4699('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_5747.method_1809();
        if (field_5747.clientParameters.field_1821.value !== ModeWhere.field_1298 || (var9 !== undefined && (var9 as typeof var9 & { method_1855: () => number }).method_1855() >= 2)) {
            const var10 = field_5747.field_2356.method_2173();
            if (arg0 === 'debug') {
                if (field_5747.field_2580.isOpen()) {
                    field_5747.field_2580.method_2176();
                } else {
                    field_5747.field_2580.method_2177();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_5747.field_1653.method_2172();
                return;
            } else if (arg0 === 'disable2d') {
                field_5748.method_1205();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                let var11 = '';
                if (var8.length >= 4) {
                    var11 = var8[3];
                }
                field_5747.field_2578.method_2165(var8[1], var8[2], var11, true);
                const var12 = LocalStoragePath.method_263('debugconsole');
                localStorage[var12 + 'directlogin.username'] = var8[1];
                localStorage[var12 + 'directlogin.password'] = RS2ClientConsole.#method_4703(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                if (var10.method_2174()) {
                    RS2ClientConsole.#method_4699(field_5753);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4699(field_5753);
                    return;
                }
                let var13 = var8[2].trim();
                var13 += '.runescape.com';
                WorldSwitcher.method_2101(var13, var1);
                RS2ClientConsole.#method_4699(field_5752);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                if (var10.method_2174()) {
                    RS2ClientConsole.#method_4699(field_5753);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4699(field_5753);
                    return;
                }
                let var14 = var8[2].trim();
                var14 += '.runescape.com';
                WorldSwitcher.method_2102(var14, var1);
                field_5747.js5ResourceProvider.method_1460(undefined, WorldSwitcher.method_2091()!.method_2084());
                field_5747.js5ResourceProvider.method_1464();
                RS2ClientConsole.#method_4699(field_5752);
                return;
            } else if (arg0 === 'clientdrop') {
                field_5747.field_2356.method_2175();
            } else if (arg0 === 'errortest') {
                throw new Error('1639 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_1003();
                if (GameShell.method_1004()) {
                    RS2ClientConsole.#method_4699('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4699('Not filtering FPS data');
                }
                return;
            }

            if (var10.method_2174()) {
                const var15 = var10.method_2087(ClientProt.field_1989);
                var15.packet.method_119(arg0.length + 3);
                var15.packet.method_119(arg1 ? 1 : 0);
                var15.packet.method_119(arg2 ? 1 : 0);
                var15.packet.method_825(arg0);
                var10.method_2088(var15);
            }
        }
    };

    private constructor() {}

    // 822 obf: bootstrap.bki.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_5759;
    }

    // 822 obf: bootstrap.bki._bg
    static method_1(arg0?: {
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: class_105;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 822 obf: bootstrap.clientParameters
        clientParameters: { field_2564: { value: { id: number } }; field_1821: { value: unknown } };
        // 822 obf: bootstrap._coy
        interfaceManager: {
            method_2161: () => void;
            method_2162: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_2163: () => number;
            method_2164: () => number;
        };

        // 822 obf: bootstrap._ckr
        method_2034: () => { field_1052: { getValue: () => number } };
        // 822 obf: bootstrap._cik
        field_2578: typeof LoginManager;
        // 822 obf: bootstrap._cly
        field_1820: typeof ChatHistory;

        // 822 obf: bootstrap._cke
        method_1809: () =>
            | { method_1855: () => number; method_1608: () => { method_1781: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1608: () => { method_1781: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1855: () => number };
        // 822 obf: bootstrap._ckz
        field_2579: typeof FontProvider;

        // 822 obf: bootstrap._cjt
        method_2167: () => number;

        // 822 obf: bootstrap._cjv
        method_996: () => string;

        // 822 obf: bootstrap._cjw
        method_997: () => string;
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._com
        field_41: typeof ClientDebugOverlay;
        // 822 obf: bootstrap._coc
        field_1653: { method_2170: () => PositionEntity; method_2172: () => void };
        // 822 obf: bootstrap._clv
        field_2356: typeof ConnectionManager;
        // 822 obf: bootstrap._cor
        field_2580: typeof ClientDebugTopBar;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_5747 = arg0!;
        field_5748 = field_5747.field_236.field_844;
        field_5749 = document;
        RS2ClientConsole.#field_5760 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_5760.length; var1++) {
            RS2ClientConsole.#field_5760[var1] = '';
        }
        RS2ClientConsole.#method_4699(LocalisedText.field_2357[field_5747.clientParameters.field_2564.value.id]);
    }

    // 822 obf: bootstrap.bki._rt
    // 822 obf: bootstrap.bki.A
    static method_196(): void {
        const var1 = field_5747.interfaceManager.method_2162();
        const var2 = field_5747.interfaceManager.method_2163();
        if (!RS2ClientConsole.#field_5769 && Keyboard.isKeyHeld(Keyboard.field_940)) {
            RS2ClientConsole.#field_5769 = true;
            if ((field_5747.method_2034().field_1052.getValue() == class_154.field_1019 || Keyboard.method_803()) && Keyboard.method_802()) {
                const var3 = LocalStoragePath.method_263('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_4703(localStorage[var3 + 'directlogin.password']);
                    field_5747.field_2578.method_2165(var4!, var5, '', true);
                    RS2ClientConsole.#method_4699('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4699('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_5759) {
                if (field_5747.method_2034().field_1052.getValue() == class_154.field_1019 || Keyboard.method_803()) {
                    RS2ClientConsole.#method_4692();
                } else {
                    field_5747.field_1820.method_2166(LocalisedText.field_2358[field_5747.clientParameters.field_2564.value.id]);
                }
            } else if (field_5747.method_2034().field_1052.getValue() == class_154.field_1019 || Keyboard.method_803()) {
                RS2ClientConsole.#method_4693();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_940)) {
            RS2ClientConsole.#field_5769 = false;
        }

        const var6 = field_5747.method_1809();
        if (var6 !== undefined && (field_5747.clientParameters.field_1821.value !== ModeWhere.field_1298 || (var6 as typeof var6 & { method_1855: () => number }).method_1855() >= 2)) {
            if (Keyboard.method_804() && Keyboard.method_802()) {
                const var7 = (var6 as typeof var6 & { method_1608: () => unknown }).method_1608();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_1781: (arg0: CoordGrid, arg1: boolean) => void }).method_1781(var8, false);
                    const var9 = field_5747.interfaceManager.method_2164();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4701(var8.level - var9, var8.x, var8.field_1519);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_5759) {
            return;
        }
        if (field_5756 < 102) {
            field_5756 += 6;
        }
        if (RS2ClientConsole.#field_5767 != -1) {
            if (RS2ClientConsole.#field_5766 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_5767; var10 < RS2ClientConsole.#field_5768.length; var10++) {
                    if ((RS2ClientConsole.#field_5768[var10] as string & { method_19(value: string): boolean }).method_19('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_5768[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4699('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_5767 = var10 + 1;
                        RS2ClientConsole.#field_5766 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_5763 = RS2ClientConsole.#field_5768[var10];
                        RS2ClientConsole.#method_4702(false);
                    }
                }
                RS2ClientConsole.#field_5767 = -1;
            }
        }
        if (field_5747.interfaceManager.method_2164() !== 0) {
            RS2ClientConsole.#field_5762 -= Math.floor(field_5747.interfaceManager.method_2164() * 5);
            if (RS2ClientConsole.#field_5762 >= RS2ClientConsole.#field_5761) {
                RS2ClientConsole.#field_5762 = RS2ClientConsole.#field_5761 - 1;
            } else if (RS2ClientConsole.#field_5762 < 0) {
                RS2ClientConsole.#field_5762 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_935) {
                RS2ClientConsole.#method_4702(false);
            } else if (var13.keyCode === Keyboard.field_931) {
                RS2ClientConsole.#method_4702(true);
            } else if (var13.keyCode === Keyboard.field_936 && RS2ClientConsole.#field_5765 > 0) {
                RS2ClientConsole.#field_5763 =
                    RS2ClientConsole.#field_5763.substring(0, RS2ClientConsole.#field_5765 - 1) +
                    RS2ClientConsole.#field_5763.substring(RS2ClientConsole.#field_5765);
                RS2ClientConsole.#field_5765--;
            } else if (var13.keyCode === Keyboard.field_951 && RS2ClientConsole.#field_5765 < RS2ClientConsole.#field_5763.length) {
                RS2ClientConsole.#field_5763 =
                    RS2ClientConsole.#field_5763.substring(0, RS2ClientConsole.#field_5765) +
                    RS2ClientConsole.#field_5763.substring(RS2ClientConsole.#field_5765 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_946 && RS2ClientConsole.#field_5765 > 0) {
                    RS2ClientConsole.#field_5765--;
                } else if (var13.keyCode === Keyboard.field_947 && RS2ClientConsole.#field_5765 < RS2ClientConsole.#field_5763.length) {
                    RS2ClientConsole.#field_5765++;
                } else if (var13.keyCode === Keyboard.field_952) {
                    RS2ClientConsole.#field_5765 = 0;
                } else if (var13.keyCode === Keyboard.field_953) {
                    RS2ClientConsole.#field_5765 = RS2ClientConsole.#field_5763.length;
                } else if (var13.keyCode === Keyboard.field_954) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_5762 += 5;
                        if (RS2ClientConsole.#field_5762 >= RS2ClientConsole.#field_5761) {
                            RS2ClientConsole.#field_5762 = RS2ClientConsole.#field_5761 - 1;
                        }
                    } else if (RS2ClientConsole.#field_5764 < RS2ClientConsole.#field_5760!.length) {
                        RS2ClientConsole.#field_5764++;
                        RS2ClientConsole.#method_4696();
                        RS2ClientConsole.#field_5765 = RS2ClientConsole.#field_5763.length;
                    }
                } else if (var13.keyCode === Keyboard.field_955) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_5762 -= 5;
                        if (RS2ClientConsole.#field_5762 < 0) {
                            RS2ClientConsole.#field_5762 = 0;
                        }
                    } else if (RS2ClientConsole.#field_5764 > 0) {
                        RS2ClientConsole.#field_5764--;
                        RS2ClientConsole.#method_4696();
                        RS2ClientConsole.#field_5765 = RS2ClientConsole.#field_5763.length;
                    }
                }
            } else if (StringTools.method_1434(var13.keyChar) || field_5751.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_5763 =
                    RS2ClientConsole.#field_5763.substring(0, RS2ClientConsole.#field_5765) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_5763.substring(RS2ClientConsole.#field_5765);
                RS2ClientConsole.#field_5765++;
            }
        }
        field_5747.interfaceManager.method_2161();
    }

    // 822 obf: bootstrap.bki._wsj
    static method_2178(arg0: string): void {
        RS2ClientConsole.#field_5763 = arg0;
        RS2ClientConsole.#field_5765 = RS2ClientConsole.#field_5763.length;
    }

    // 822 obf: bootstrap.bki._jf
    // 822 obf: bootstrap.bki.j
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_5759) {
            return;
        }
        if (field_5757 === null) {
            const var1 = (HardCodedSprites.field_1746.field_1748 as { field_614: number }).field_614;
            if (var1 !== -1) {
                field_5757 = field_5747.field_2579.method_783(var1);
            }
        }
        const var2 = field_5747.field_236.getCanvasWidth();
        const var3 = field_5747.field_236.getCanvasHeight();
        field_5747.field_236.method_178(0, 0, var2, field_5750);
        field_5748.method_762(0, 0, var2, field_5750, 857896704 | field_5756, 0, 0, 0, 0, null, field_5756 === 255);
        field_5748.method_762(
            0,
            field_5750 - field_5754,
            var2,
            field_5750 - field_5754 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_5756 === 255
        );
        const var4 = (field_5750 - field_5755) / field_5755;
        if (RS2ClientConsole.#field_5761 > 0) {
            const var5 = field_5750 - 4 - field_5755 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_5761 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_5761 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_5761 - 1 - RS2ClientConsole.#field_5762) * (var5 - var6)) /
                    (RS2ClientConsole.#field_5761 - 1);
            }
            field_5748.method_762(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_5756, 0, 0, 0, 0, null, field_5756 === 255);
            if (field_5757 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_5762;
                    var8 < RS2ClientConsole.#field_5762 + var4 && var8 < RS2ClientConsole.#field_5761;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_5760![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_774 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_5757,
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
                                typeof FontRenderer.method_774
                        )(
                            RS2ClientConsole.#method_4698(var9[var11]),
                            var12,
                            field_5750 - field_5754 - (var8 - RS2ClientConsole.#field_5762) * field_5755,
                            field_5757,
                            -1,
                            -1,
                            TextAlignment.field_528,
                            TextAlignment.field_530,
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
        if (field_5757 !== null) {
            const var13 = new Date(field_5747.method_2167() * 1e3);
            (
                FontRenderer.method_774 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5757,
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
                    typeof FontRenderer.method_774
            )(
                'Build: ' + field_5747.method_996() + ':' + field_5747.method_997() + '/JS',
                var2 - 25,
                field_5750 - field_5754 * 2,
                field_5757,
                -1,
                -1,
                TextAlignment.field_530,
                TextAlignment.field_530,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_774 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5757,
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
                    typeof FontRenderer.method_774
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_5750 - field_5754,
                field_5757,
                -1,
                -1,
                TextAlignment.field_530,
                TextAlignment.field_530,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_774 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_5757,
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
                    typeof FontRenderer.method_774
            )(
                '--> ' + RS2ClientConsole.#method_4698(RS2ClientConsole.#field_5763),
                10,
                field_5750 - field_5754 + 3,
                field_5757,
                -1,
                -1,
                TextAlignment.field_528,
                TextAlignment.field_528,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_5747.field_1612.method_1681() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_776 as ((arg0: string, arg1: typeof field_5757, arg2: null) => number) &
                            typeof FontRenderer.method_776
                    )(
                        '--> ' + RS2ClientConsole.#method_4698(RS2ClientConsole.#field_5763).substring(0, RS2ClientConsole.#field_5765),
                        field_5757,
                        null
                    );
                const var15 = field_5750 - 15;
                field_5748.method_762(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_5748.method_601();
    }

    // 822 obf: bootstrap.bki._wsn
    static readonly method_2179: (arg0: string) => void = RS2ClientConsole.#method_4699;

    // 822 obf: bootstrap.bki._wso
    static readonly method_2180: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4701;

    // 822 obf: bootstrap.bki._wsq
    static readonly method_2181: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_4704;
}
