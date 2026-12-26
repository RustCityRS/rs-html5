import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_84 } from '../../unidentified/class_84';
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

// 855 obf: bootstrap.byj.B
let field_6859:
    | ((arg0?: {
          // 855 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_6862.onpaste;

// Candidate method: _bg = init

// 855 obf: bootstrap.byj.N
let field_6860: {
    // 855 obf: bootstrap._bi
    field_129: {
        field_1107: class_84;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } }; field_3326: { value: unknown } };
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_3307: () => void;
        method_1286: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_1287: () => number;
        method_3305: () => number;
    };

    // 855 obf: bootstrap._ckn
    method_1315: () => { field_1928: { getValue: () => number } };
    // 855 obf: bootstrap._cie
    field_3329: typeof LoginManager;
    // 855 obf: bootstrap._clw
    field_3325: { addGameMessage: (arg0: string) => void };

    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_1152: () => number; method_1150: () => { method_2413: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1150: () => { method_2413: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1152: () => number };
    // 855 obf: bootstrap._cku
    field_1601: { method_1200: (arg0: number) => unknown };

    // 855 obf: bootstrap._cjn
    method_3974: () => number;

    // 855 obf: bootstrap._cjo
    method_290: () => string;

    // 855 obf: bootstrap._cjp
    method_291: () => string;
    // 855 obf: bootstrap._bwq
    field_1322: { method_2287: () => number };
    // 855 obf: bootstrap._coa
    field_3352: typeof ClientDebugOverlay;
    // 855 obf: bootstrap._cnr
    field_2774: { method_2393: () => PositionEntity; method_2389: () => void };
    // 855 obf: bootstrap._clt
    field_1579: typeof ConnectionManager;
    // 855 obf: bootstrap._coc
    field_3936: typeof ClientDebugTopBar;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
};
// 855 obf: bootstrap.byj.k
let field_6861: {
    // 855 obf: bootstrap._lvi
    method_478: (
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

    // 855 obf: bootstrap._bro
    method_485: () => void;

    // 855 obf: bootstrap._lvb
    method_468: () => void;
};
// 855 obf: bootstrap.byj.v
let field_6862: typeof document;
// 855 obf: bootstrap.byj.i
const field_6863 = 350;
// 855 obf: bootstrap.byj.o
const field_6864 = '\\/.:, _-+[]~@';
// 855 obf: bootstrap.byj.u
const field_6865 = 'Success';
// 855 obf: bootstrap.byj.C
const field_6866 = 'Failure';
// 855 obf: bootstrap.byj.G
const field_6867 = 20;
// 855 obf: bootstrap.byj.A
const field_6868 = 15;
// 855 obf: bootstrap.byj.M
let field_6869 = 0;
// 855 obf: bootstrap.byj.O
let field_6870: unknown = null;

// 855 obf: bootstrap.byj.K
// 855 obf: bootstrap.byj
export class RS2ClientConsole {
    // 855 obf: bootstrap.byj.D
    static readonly #field_6871 = new Float64Array(3);

    // 855 obf: bootstrap.byj.t
    static #field_6872 = false;

    // 855 obf: bootstrap.byj.E
    static #field_6873: string[] | null = null;

    // 855 obf: bootstrap.byj.h
    static #field_6874 = 0;

    // 855 obf: bootstrap.byj.g
    static #field_6875 = 0;

    // 855 obf: bootstrap.byj.e
    static #field_6876 = '';

    // 855 obf: bootstrap.byj.y
    static #field_6877 = 0;

    // 855 obf: bootstrap.byj.r
    static #field_6878 = 0;

    // 855 obf: bootstrap.byj.m
    static #field_6879: number;

    // 855 obf: bootstrap.byj.s
    static #field_6880 = -1;

    // 855 obf: bootstrap.byj.P
    static #field_6881: string[];

    // 855 obf: bootstrap.byj.n
    static #field_6882 = false;

    // 855 obf: bootstrap.byj.J
    static #method_5340(): void {
        if (RS2ClientConsole.#field_6873 === null) {
            RS2ClientConsole.method_1();
        }
        RS2ClientConsole.#field_6872 = true;
        field_6869 = 0;
        field_6859 = field_6862.onpaste;
        (field_6862.onpaste as
            | typeof field_6862.onpaste
            | ((arg0?: {
                  // 855 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_5342;
    }

    // 855 obf: bootstrap.byj.L
    static #method_5341(): void {
        RS2ClientConsole.#field_6872 = false;
        field_6860.interfaceManager.method_3307();
        (field_6862.onpaste as
            | typeof field_6862.onpaste
            | ((arg0?: {
                  // 855 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_6859;
    }

    // 855 obf: bootstrap.byj.I
    static #method_5342(arg0?: {
        // 855 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_5348(var1.split('\n'));
            }
        }
    }

    // 855 obf: bootstrap.byj.j
    static #method_5344(): void {
        if (RS2ClientConsole.#field_6877 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_6873!.length; var2++) {
                if (RS2ClientConsole.#field_6873![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_6877) {
                    RS2ClientConsole.#field_6876 = RS2ClientConsole.#field_6873![var2].substring(
                        RS2ClientConsole.#field_6873![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_6876 = '';
        }
    }

    // 855 obf: bootstrap.byj.F
    static readonly #method_5346 = (arg0: string) => {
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

    // 855 obf: bootstrap.byj.c
    static #method_5347(arg0: string): void {
        if (RS2ClientConsole.#field_6873 === null) {
            RS2ClientConsole.method_1();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_6874; var3 > 0; var3--) {
            RS2ClientConsole.#field_6873![var3] = RS2ClientConsole.#field_6873![var3 - 1];
        }
        RS2ClientConsole.#field_6873![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_6874 < RS2ClientConsole.#field_6873!.length - 1) {
            RS2ClientConsole.#field_6874++;
            if (RS2ClientConsole.#field_6875 > 0) {
                RS2ClientConsole.#field_6875++;
            }
        }
    }

    // 855 obf: bootstrap.byj.H
    static readonly #method_5348 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_19(value: string): boolean }).method_19('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_5347('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_6881 = arg0;
                    RS2ClientConsole.#field_6880 = var1 + 1;
                    RS2ClientConsole.#field_6879 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_6876 = arg0[var1];
                    RS2ClientConsole.#method_5350(false);
                }
            }
        } else {
            RS2ClientConsole.#field_6876 += arg0[0];
            RS2ClientConsole.#field_6878 += arg0[0].length;
        }
    };

    // 855 obf: bootstrap.byj.b
    static #method_5349(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_5352(var1, true, false);
    }

    // 855 obf: bootstrap.byj.d
    static readonly #method_5350 = (arg0: boolean) => {
        RS2ClientConsole.#field_6876 = RS2ClientConsole.#field_6876.trim();
        RS2ClientConsole.#field_6878 = RS2ClientConsole.#field_6876.length;
        if (RS2ClientConsole.#field_6876.length === 0) {
            return;
        }
        RS2ClientConsole.#method_5347('--> ' + RS2ClientConsole.#field_6876);
        RS2ClientConsole.#method_5352(RS2ClientConsole.#field_6876, false, arg0);
        RS2ClientConsole.#field_6877 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_6878 = 0;
            RS2ClientConsole.#field_6876 = '';
        }
    };

    // 855 obf: bootstrap.byj.q
    static #method_5351(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 855 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 855 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 855 obf: bootstrap.byj.a
    static readonly #method_5352 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_5347('commands - This command');
                RS2ClientConsole.#method_5347('cls - Clear console');
                RS2ClientConsole.#method_5347('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_5347('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_6874 = 0;
                RS2ClientConsole.#field_6875 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_6860.field_3352.method_3975();
                if (field_6860.field_3352.method_3302()) {
                    RS2ClientConsole.#method_5347('FPS on');
                } else {
                    RS2ClientConsole.#method_5347('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_6860.field_2774.method_2393();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2208(var3);
                    const var4 = CameraHelpers.method_2201(var3);
                    RS2ClientConsole.#method_5347('Camera look: xa: ' + var4.field_2433 + ', ya:' + var4.field_2434);
                    const var5 = field_6860.method_1149();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1150: () => unknown }).method_1150();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_2413: (arg0: CoordGrid, arg1: boolean) => void }).method_2413(var7, false);
                            RS2ClientConsole.#method_5347(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_1636 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_1636 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_5347('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_5347('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_6860.method_1149();
        if (field_6860.clientParameters.field_3326.value !== ModeWhere.field_1122 || (var9 !== undefined && (var9 as typeof var9 & { method_1152: () => number }).method_1152() >= 2)) {
            const var10 = field_6860.field_1579.method_1155();
            if (arg0 === 'debug') {
                if (field_6860.field_3936.isOpen()) {
                    field_6860.field_3936.method_3976();
                } else {
                    field_6860.field_3936.method_3977();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_6860.field_2774.method_2389();
                return;
            } else if (arg0 === 'disable2d') {
                field_6861.method_468();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                let var11 = '';
                if (var8.length >= 4) {
                    var11 = var8[3];
                }
                if (field_6860.field_3329.method_3121()) {
                    field_6860.field_3329.method_3841();
                }
                field_6860.field_3329.method_3837(var8[1], var8[2], var11, true);
                const var12 = LocalStoragePath.method_250('debugconsole');
                localStorage[var12 + 'directlogin.username'] = var8[1];
                localStorage[var12 + 'directlogin.password'] = RS2ClientConsole.#method_5351(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                if (var10.method_2383()) {
                    RS2ClientConsole.#method_5347(field_6866);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_5347(field_6866);
                    return;
                }
                let var13 = var8[2].trim();
                var13 += '.runescape.com';
                const var14 = field_6860.clientParameters.field_3326.value;
                const var15 = ServerPorts_.method_3800(var14, ServerPorts_.field_3928.field_785, var1);
                const var16 = ServerPorts_.method_3799(var14, ServerPorts_.field_3928.field_785, var1);
                WorldSwitcher_.method_3580(var13, var1, var15, var16);
                RS2ClientConsole.#method_5347(field_6865);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                if (var10.method_2383()) {
                    RS2ClientConsole.#method_5347(field_6866);
                    return;
                }
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_5347(field_6866);
                    return;
                }
                let var17 = var8[2].trim();
                var17 += '.runescape.com';
                (WorldSwitcher_ as typeof WorldSwitcher_ & { setMediaStream: (arg0: string, arg1: number) => void }).setMediaStream(
                    var17,
                    var1
                );
                field_6860.js5ResourceProvider.method_1610(
                    undefined,
                    (WorldSwitcher_ as typeof WorldSwitcher_ & { getCurrentMediaStream: () => { method_2289: () => unknown } })
                        .getCurrentMediaStream()
                        .method_2289()
                );
                field_6860.js5ResourceProvider.method_1614();
                RS2ClientConsole.#method_5347(field_6865);
                return;
            } else if (arg0 === 'clientdrop') {
                field_6860.field_1579.method_3650();
            } else if (arg0 === 'errortest') {
                throw new Error('1710 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_297();
                if (GameShell.method_298()) {
                    RS2ClientConsole.#method_5347('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_5347('Not filtering FPS data');
                }
                return;
            }

            if (var10.method_2383()) {
                const var18 = var10.method_1157(ClientProt.field_1520);
                var18.packet.method_179(arg0.length + 3);
                var18.packet.method_179(arg1 ? 1 : 0);
                var18.packet.method_179(arg2 ? 1 : 0);
                var18.packet.method_643(arg0);
                var10.method_1156(var18);
            }
        }
    };

    private constructor() {}

    // 855 obf: bootstrap.byj.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_6872;
    }

    // 855 obf: bootstrap.byj._bg
    static method_1(arg0?: {
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: class_84;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } }; field_3326: { value: unknown } };
        // 855 obf: bootstrap._coj
        interfaceManager: {
            method_3307: () => void;
            method_1286: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_1287: () => number;
            method_3305: () => number;
        };

        // 855 obf: bootstrap._ckn
        method_1315: () => { field_1928: { getValue: () => number } };
        // 855 obf: bootstrap._cie
        field_3329: typeof LoginManager;
        // 855 obf: bootstrap._clw
        field_3325: typeof ChatHistory;

        // 855 obf: bootstrap._cka
        method_1149: () =>
            | { method_1152: () => number; method_1150: () => { method_2413: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1150: () => { method_2413: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1152: () => number };
        // 855 obf: bootstrap._cku
        field_1601: typeof FontProvider;

        // 855 obf: bootstrap._cjn
        method_3974: () => number;

        // 855 obf: bootstrap._cjo
        method_290: () => string;

        // 855 obf: bootstrap._cjp
        method_291: () => string;
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._coa
        field_3352: typeof ClientDebugOverlay;
        // 855 obf: bootstrap._cnr
        field_2774: { method_2393: () => PositionEntity; method_2389: () => void };
        // 855 obf: bootstrap._clt
        field_1579: typeof ConnectionManager;
        // 855 obf: bootstrap._coc
        field_3936: typeof ClientDebugTopBar;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }): void {
        field_6860 = arg0!;
        field_6861 = field_6860.field_129.field_1107;
        field_6862 = document;
        RS2ClientConsole.#field_6873 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_6873.length; var1++) {
            RS2ClientConsole.#field_6873[var1] = '';
        }
        RS2ClientConsole.#method_5347(LocalisedText.field_1131[field_6860.clientParameters.field_1633.value.id]);
    }

    // 855 obf: bootstrap.byj._rw
    // 855 obf: bootstrap.byj.z
    static method_124(): void {
        const var1 = field_6860.interfaceManager.method_1286();
        const var2 = field_6860.interfaceManager.method_1287();
        if (!RS2ClientConsole.#field_6882 && Keyboard.isKeyHeld(Keyboard.field_564)) {
            RS2ClientConsole.#field_6882 = true;
            if (
                (field_6860.method_1315().field_1928.getValue() == ConsoleOption.field_1701 || Keyboard.method_283()) &&
                Keyboard.method_282() &&
                (
                    globalThis as typeof globalThis & {
                        // 855 obf: bootstrap._kkt
                        field_34: boolean;
                    }
                ).field_34
            ) {
                const var3 = LocalStoragePath.method_250('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_5351(localStorage[var3 + 'directlogin.password']);
                    if (field_6860.field_3329.method_3121()) {
                        field_6860.field_3329.method_3841();
                    }
                    field_6860.field_3329.method_3837(var4!, var5, '', true);
                    RS2ClientConsole.#method_5347('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_5347('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_6872) {
                if (field_6860.method_1315().field_1928.getValue() == ConsoleOption.field_1701 || Keyboard.method_283()) {
                    RS2ClientConsole.#method_5340();
                } else {
                    field_6860.field_3325.addGameMessage(LocalisedText.field_1132[field_6860.clientParameters.field_1633.value.id]);
                }
            } else if (field_6860.method_1315().field_1928.getValue() == ConsoleOption.field_1701 || Keyboard.method_283()) {
                RS2ClientConsole.#method_5341();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_564)) {
            RS2ClientConsole.#field_6882 = false;
        }

        const var6 = field_6860.method_1149();
        if (var6 !== undefined && (field_6860.clientParameters.field_3326.value !== ModeWhere.field_1122 || (var6 as typeof var6 & { method_1152: () => number }).method_1152() >= 2)) {
            if (Keyboard.method_284() && Keyboard.method_282()) {
                const var7 = (var6 as typeof var6 & { method_1150: () => unknown }).method_1150();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_2413: (arg0: CoordGrid, arg1: boolean) => void }).method_2413(var8, false);
                    const var9 = field_6860.interfaceManager.method_3305();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_5349(var8.level - var9, var8.x, var8.field_1636);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_6872) {
            return;
        }
        if (field_6869 < 102) {
            field_6869 += 6;
        }
        if (RS2ClientConsole.#field_6880 != -1) {
            if (RS2ClientConsole.#field_6879 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_6880; var10 < RS2ClientConsole.#field_6881.length; var10++) {
                    if ((RS2ClientConsole.#field_6881[var10] as string & { method_19(value: string): boolean }).method_19('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_6881[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_5347('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_6880 = var10 + 1;
                        RS2ClientConsole.#field_6879 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_6876 = RS2ClientConsole.#field_6881[var10];
                        RS2ClientConsole.#method_5350(false);
                    }
                }
                RS2ClientConsole.#field_6880 = -1;
            }
        }
        if (field_6860.interfaceManager.method_3305() !== 0) {
            RS2ClientConsole.#field_6875 -= Math.floor(field_6860.interfaceManager.method_3305() * 5);
            if (RS2ClientConsole.#field_6875 >= RS2ClientConsole.#field_6874) {
                RS2ClientConsole.#field_6875 = RS2ClientConsole.#field_6874 - 1;
            } else if (RS2ClientConsole.#field_6875 < 0) {
                RS2ClientConsole.#field_6875 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_559) {
                RS2ClientConsole.#method_5350(false);
            } else if (var13.keyCode === Keyboard.field_555) {
                RS2ClientConsole.#method_5350(true);
            } else if (var13.keyCode === Keyboard.field_560 && RS2ClientConsole.#field_6878 > 0) {
                RS2ClientConsole.#field_6876 =
                    RS2ClientConsole.#field_6876.substring(0, RS2ClientConsole.#field_6878 - 1) +
                    RS2ClientConsole.#field_6876.substring(RS2ClientConsole.#field_6878);
                RS2ClientConsole.#field_6878--;
            } else if (var13.keyCode === Keyboard.field_575 && RS2ClientConsole.#field_6878 < RS2ClientConsole.#field_6876.length) {
                RS2ClientConsole.#field_6876 =
                    RS2ClientConsole.#field_6876.substring(0, RS2ClientConsole.#field_6878) +
                    RS2ClientConsole.#field_6876.substring(RS2ClientConsole.#field_6878 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_570 && RS2ClientConsole.#field_6878 > 0) {
                    RS2ClientConsole.#field_6878--;
                } else if (var13.keyCode === Keyboard.field_571 && RS2ClientConsole.#field_6878 < RS2ClientConsole.#field_6876.length) {
                    RS2ClientConsole.#field_6878++;
                } else if (var13.keyCode === Keyboard.field_576) {
                    RS2ClientConsole.#field_6878 = 0;
                } else if (var13.keyCode === Keyboard.field_577) {
                    RS2ClientConsole.#field_6878 = RS2ClientConsole.#field_6876.length;
                } else if (var13.keyCode === Keyboard.field_578) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6875 += 5;
                        if (RS2ClientConsole.#field_6875 >= RS2ClientConsole.#field_6874) {
                            RS2ClientConsole.#field_6875 = RS2ClientConsole.#field_6874 - 1;
                        }
                    } else if (RS2ClientConsole.#field_6877 < RS2ClientConsole.#field_6873!.length) {
                        RS2ClientConsole.#field_6877++;
                        RS2ClientConsole.#method_5344();
                        RS2ClientConsole.#field_6878 = RS2ClientConsole.#field_6876.length;
                    }
                } else if (var13.keyCode === Keyboard.field_579) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6875 -= 5;
                        if (RS2ClientConsole.#field_6875 < 0) {
                            RS2ClientConsole.#field_6875 = 0;
                        }
                    } else if (RS2ClientConsole.#field_6877 > 0) {
                        RS2ClientConsole.#field_6877--;
                        RS2ClientConsole.#method_5344();
                        RS2ClientConsole.#field_6878 = RS2ClientConsole.#field_6876.length;
                    }
                }
            } else if (StringTools.method_1520(var13.keyChar) || field_6864.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_6876 =
                    RS2ClientConsole.#field_6876.substring(0, RS2ClientConsole.#field_6878) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_6876.substring(RS2ClientConsole.#field_6878);
                RS2ClientConsole.#field_6878++;
            }
        }
        field_6860.interfaceManager.method_3307();
    }

    // 855 obf: bootstrap.byj._xhh
    static method_3614(arg0: string): void {
        RS2ClientConsole.#field_6876 = arg0;
        RS2ClientConsole.#field_6878 = RS2ClientConsole.#field_6876.length;
    }

    // 855 obf: bootstrap.byj._iu
    // 855 obf: bootstrap.byj.x
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_6872) {
            return;
        }
        if (field_6870 === null) {
            const var1 = HardCodedSprites.field_1324.field_1326.field_330;
            if (var1 !== -1) {
                field_6870 = field_6860.field_1601.method_1200(var1);
            }
        }
        const var2 = field_6860.field_129.getCanvasWidth();
        const var3 = field_6860.field_129.getCanvasHeight();
        field_6860.field_129.method_185(0, 0, var2, field_6863);
        field_6861.method_478(0, 0, var2, field_6863, 857896704 | field_6869, 0, 0, 0, 0, null, field_6869 === 255);
        field_6861.method_478(
            0,
            field_6863 - field_6867,
            var2,
            field_6863 - field_6867 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_6869 === 255
        );
        const var4 = (field_6863 - field_6868) / field_6868;
        if (RS2ClientConsole.#field_6874 > 0) {
            const var5 = field_6863 - 4 - field_6868 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_6874 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_6874 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_6874 - 1 - RS2ClientConsole.#field_6875) * (var5 - var6)) /
                    (RS2ClientConsole.#field_6874 - 1);
            }
            field_6861.method_478(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_6869, 0, 0, 0, 0, null, field_6869 === 255);
            if (field_6870 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_6875;
                    var8 < RS2ClientConsole.#field_6875 + var4 && var8 < RS2ClientConsole.#field_6874;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_6873![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_1188 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_6870,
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
                                typeof FontRenderer.method_1188
                        )(
                            RS2ClientConsole.#method_5346(var9[var11]),
                            var12,
                            field_6863 - field_6867 - (var8 - RS2ClientConsole.#field_6875) * field_6868,
                            field_6870,
                            -1,
                            -1,
                            TextAlignment.field_1318,
                            TextAlignment.field_1320,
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
        if (field_6870 !== null) {
            const var13 = new Date(field_6860.method_3974() * 1e3);
            (
                FontRenderer.method_1188 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6870,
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
                    typeof FontRenderer.method_1188
            )(
                'Build: ' + field_6860.method_290() + ':' + field_6860.method_291() + '/JS',
                var2 - 25,
                field_6863 - field_6867 * 2,
                field_6870,
                -1,
                -1,
                TextAlignment.field_1320,
                TextAlignment.field_1320,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1188 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6870,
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
                    typeof FontRenderer.method_1188
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_6863 - field_6867,
                field_6870,
                -1,
                -1,
                TextAlignment.field_1320,
                TextAlignment.field_1320,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_1188 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6870,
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
                    typeof FontRenderer.method_1188
            )(
                '--> ' + RS2ClientConsole.#method_5346(RS2ClientConsole.#field_6876),
                10,
                field_6863 - field_6867 + 3,
                field_6870,
                -1,
                -1,
                TextAlignment.field_1318,
                TextAlignment.field_1318,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_6860.field_1322.method_2287() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_1190 as ((arg0: string, arg1: typeof field_6870, arg2: null) => number) &
                            typeof FontRenderer.method_1190
                    )(
                        '--> ' + RS2ClientConsole.#method_5346(RS2ClientConsole.#field_6876).substring(0, RS2ClientConsole.#field_6878),
                        field_6870,
                        null
                    );
                const var15 = field_6863 - 15;
                field_6861.method_478(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_6861.method_485();
    }

    // 855 obf: bootstrap.byj._xhk
    static readonly method_3613: (arg0: string) => void = RS2ClientConsole.#method_5347;

    // 855 obf: bootstrap.byj._xhm
    static readonly method_1154: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_5349;

    // 855 obf: bootstrap.byj._xhn
    static readonly method_3350: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_5352;
}
