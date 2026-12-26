import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_104 } from '../../unidentified/class_104';
import { ModeWhere } from '../../constants/ModeWhere';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools_ } from '../../core/stringtools/StringTools';
import { GameShell } from '../../framework/baseapp/GameShell';
import { CameraHelpers } from '../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { quat4 } from '../../glMatrix/quat4';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { class_111 } from '../../unidentified/class_111';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher } from '../login/WorldSwitcher';

// 780 obf: bootstrap.blo.v
let field_6237:
    | ((arg0?: {
          // 780 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_6240.onpaste;

// Candidate method: _bi = init

// 780 obf: bootstrap.blo.a
let field_6238: {
    // 780 obf: bootstrap._bk
    field_266: {
        field_927: class_104;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 780 obf: bootstrap.clientParameters
    clientParameters: { field_2010: { value: { id: number } }; field_2006: { value: unknown } };
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2707: () => void;
        method_2705: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_2706: () => number;
        method_2703: () => number;
    };

    // 780 obf: bootstrap._cjx
    method_2625: () => { field_1330: { getValue: () => number } };
    // 780 obf: bootstrap._cia
    field_3755: { method_3357: (arg0: string, arg1: string) => void };
    // 780 obf: bootstrap._clq
    field_3136: { method_3148: (arg0: string) => void };

    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_2680: () => number; method_1481: () => { method_2660: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1481: () => { method_2660: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_2680: () => number };
    // 780 obf: bootstrap._cki
    field_3046: { method_765: (arg0: number) => unknown };

    // 780 obf: bootstrap._cjf
    method_3553: () => number;

    // 780 obf: bootstrap._cjh
    method_453: () => string;

    // 780 obf: bootstrap._cjj
    method_454: () => string;
    // 780 obf: bootstrap._bwp
    field_1459: { method_1480: () => number };
    // 780 obf: bootstrap._cnn
    field_3134: typeof ClientDebugOverlay;
    // 780 obf: bootstrap._cnh
    field_1689: { method_2643: () => PositionEntity; method_2639: () => void };
    // 780 obf: bootstrap._cnp
    field_3830: typeof ClientDebugTopBar;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 780 obf: bootstrap._clm
    field_2013: typeof ConnectionManager;
};
// 780 obf: bootstrap.blo.H
let field_6239: {
    // 780 obf: bootstrap._lhs
    method_228: (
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

    // 780 obf: bootstrap._brk
    method_768: () => void;

    // 780 obf: bootstrap._lhj
    method_1216: () => void;
};
// 780 obf: bootstrap.blo.s
let field_6240: typeof document;
// 780 obf: bootstrap.blo.f
const field_6241 = 350;
// 780 obf: bootstrap.blo.k
const field_6242 = '\\/.:, _-+[]~@';
// 780 obf: bootstrap.blo.K
const field_6243 = 'Success';
// 780 obf: bootstrap.blo.x
const field_6244 = 'Failure';
// 780 obf: bootstrap.blo.D
const field_6245 = 20;
// 780 obf: bootstrap.blo.u
const field_6246 = 15;
// 780 obf: bootstrap.blo.L
let field_6247 = 0;
// 780 obf: bootstrap.blo.M
let field_6248: unknown = null;

// 780 obf: bootstrap.blo.I
// 780 obf: bootstrap.blo
export class RS2ClientConsole {
    // 780 obf: bootstrap.blo.y
    static readonly #field_6249 = new Float64Array(3);

    // 780 obf: bootstrap.blo.r
    static #field_6250 = false;

    // 780 obf: bootstrap.blo.A
    static #field_6251: string[] | null = null;

    // 780 obf: bootstrap.blo.e
    static #field_6252 = 0;

    // 780 obf: bootstrap.blo.d
    static #field_6253 = 0;

    // 780 obf: bootstrap.blo.c
    static #field_6254 = '';

    // 780 obf: bootstrap.blo.t
    static #field_6255 = 0;

    // 780 obf: bootstrap.blo.p
    static #field_6256 = 0;

    // 780 obf: bootstrap.blo.h
    static #field_6257: number;

    // 780 obf: bootstrap.blo.q
    static #field_6258 = -1;

    // 780 obf: bootstrap.blo.N
    static #field_6259: string[];

    // 780 obf: bootstrap.blo.i
    static #field_6260 = false;

    // 780 obf: bootstrap.blo.G
    static #method_4764(): void {
        if (RS2ClientConsole.#field_6251 === null) {
            RS2ClientConsole.method_7();
        }
        RS2ClientConsole.#field_6250 = true;
        field_6247 = 0;
        field_6237 = field_6240.onpaste;
        (field_6240.onpaste as
            | typeof field_6240.onpaste
            | ((arg0?: {
                  // 780 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_4766;
    }

    // 780 obf: bootstrap.blo.J
    static #method_4765(): void {
        RS2ClientConsole.#field_6250 = false;
        field_6238.field_3094.method_2707();
        (field_6240.onpaste as
            | typeof field_6240.onpaste
            | ((arg0?: {
                  // 780 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_6237;
    }

    // 780 obf: bootstrap.blo.F
    static #method_4766(arg0?: {
        // 780 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_4772(var1.split('\n'));
            }
        }
    }

    // 780 obf: bootstrap.blo.g
    static #method_4768(): void {
        if (RS2ClientConsole.#field_6255 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_6251!.length; var2++) {
                if (RS2ClientConsole.#field_6251![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_6255) {
                    RS2ClientConsole.#field_6254 = RS2ClientConsole.#field_6251![var2].substring(
                        RS2ClientConsole.#field_6251![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_6254 = '';
        }
    }

    // 780 obf: bootstrap.blo.C
    static readonly #method_4770 = (arg0: string) => {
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

    // 780 obf: bootstrap.blo.o
    static #method_4771(arg0: string): void {
        if (RS2ClientConsole.#field_6251 === null) {
            RS2ClientConsole.method_7();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_6252; var3 > 0; var3--) {
            RS2ClientConsole.#field_6251![var3] = RS2ClientConsole.#field_6251![var3 - 1];
        }
        RS2ClientConsole.#field_6251![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_6252 < RS2ClientConsole.#field_6251!.length - 1) {
            RS2ClientConsole.#field_6252++;
            if (RS2ClientConsole.#field_6253 > 0) {
                RS2ClientConsole.#field_6253++;
            }
        }
    }

    // 780 obf: bootstrap.blo.E
    static readonly #method_4772 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_19(value: string): boolean }).method_19('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_4771('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_6259 = arg0;
                    RS2ClientConsole.#field_6258 = var1 + 1;
                    RS2ClientConsole.#field_6257 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_6254 = arg0[var1];
                    RS2ClientConsole.#method_4774(false);
                }
            }
        } else {
            RS2ClientConsole.#field_6254 += arg0[0];
            RS2ClientConsole.#field_6256 += arg0[0].length;
        }
    };

    // 780 obf: bootstrap.blo.m
    static #method_4773(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_4776(var1, true, false);
    }

    // 780 obf: bootstrap.blo.b
    static readonly #method_4774 = (arg0: boolean) => {
        RS2ClientConsole.#field_6254 = RS2ClientConsole.#field_6254.trim();
        RS2ClientConsole.#field_6256 = RS2ClientConsole.#field_6254.length;
        if (RS2ClientConsole.#field_6254.length === 0) {
            return;
        }
        RS2ClientConsole.#method_4771('--> ' + RS2ClientConsole.#field_6254);
        RS2ClientConsole.#method_4776(RS2ClientConsole.#field_6254, false, arg0);
        RS2ClientConsole.#field_6255 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_6256 = 0;
            RS2ClientConsole.#field_6254 = '';
        }
    };

    // 780 obf: bootstrap.blo.n
    static #method_4775(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 780 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 780 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 780 obf: bootstrap.blo.j
    static readonly #method_4776 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_4771('commands - This command');
                RS2ClientConsole.#method_4771('cls - Clear console');
                RS2ClientConsole.#method_4771('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_4771('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_6252 = 0;
                RS2ClientConsole.#field_6253 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_6238.field_3134.method_3554();
                if (field_6238.field_3134.method_3457()) {
                    RS2ClientConsole.#method_4771('FPS on');
                } else {
                    RS2ClientConsole.#method_4771('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_6238.field_1689.method_2643();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2329(var3);
                    const var4 = CameraHelpers.method_2264(var3);
                    RS2ClientConsole.#method_4771('Camera look: xa: ' + var4.field_2871 + ', ya:' + var4.field_2872);
                    const var5 = field_6238.method_1523();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1481: () => unknown }).method_1481();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_2660: (arg0: CoordGrid, arg1: boolean) => void }).method_2660(var7, false);
                            RS2ClientConsole.#method_4771(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_954 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_954 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_4771('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_4771('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_6238.method_1523();
        if (field_6238.clientParameters.field_2006.value !== ModeWhere.field_555 || (var9 !== undefined && (var9 as typeof var9 & { method_2680: () => number }).method_2680() >= 2)) {
            if (arg0 === 'debug') {
                if (field_6238.field_3830.isOpen()) {
                    field_6238.field_3830.method_3555();
                } else {
                    field_6238.field_3830.method_3556();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_6238.field_1689.method_2639();
                return;
            } else if (arg0 === 'disable2d') {
                field_6239.method_1216();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                field_6238.field_3755.method_3357(var8[1], var8[2]);
                const var10 = LocalStoragePath.method_441('debugconsole');
                localStorage[var10 + 'directlogin.username'] = var8[1];
                localStorage[var10 + 'directlogin.password'] = RS2ClientConsole.#method_4775(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_4771(field_6244);
                    return;
                }
                let var11 = var8[2].trim();
                var11 += '.runescape.com';
                WorldSwitcher.method_3547(var11, var1);
                RS2ClientConsole.#method_4771(field_6243);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_4771(field_6244);
                    return;
                }
                let var12 = var8[2].trim();
                var12 += '.runescape.com';
                WorldSwitcher.method_3548(var12, var1);
                field_6238.js5ResourceProvider.method_535(undefined, WorldSwitcher.method_3541()!.method_1554());
                field_6238.js5ResourceProvider.method_543();
                RS2ClientConsole.#method_4771(field_6243);
                return;
            } else if (arg0 === 'clientdrop') {
                field_6238.field_2013.method_3326();
            } else if (arg0 === 'errortest') {
                throw new Error('1495 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_460();
                if (GameShell.method_461()) {
                    RS2ClientConsole.#method_4771('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_4771('Not filtering FPS data');
                }
                return;
            }

            const var13 = field_6238.field_2013.method_2633();
            if (var13.method_1556()) {
                const var14 = var13.method_1557(ClientProt.field_1815);
                var14.packet.method_286(arg0.length + 3);
                var14.packet.method_286(arg1 ? 1 : 0);
                var14.packet.method_286(arg2 ? 1 : 0);
                var14.packet.method_297(arg0);
                var13.method_1558(var14);
            }
        }
    };

    private constructor() {}

    // 780 obf: bootstrap.blo.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_6250;
    }

    // 780 obf: bootstrap.blo._bi
    static method_7(arg0?: {
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: class_104;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 780 obf: bootstrap.clientParameters
        clientParameters: { field_2010: { value: { id: number } }; field_2006: { value: unknown } };
        // 780 obf: bootstrap._cku
        field_3094: {
            method_2707: () => void;
            method_2705: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_2706: () => number;
            method_2703: () => number;
        };

        // 780 obf: bootstrap._cjx
        method_2625: () => { field_1330: { getValue: () => number } };
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;
        // 780 obf: bootstrap._clq
        field_3136: typeof ChatHistory;

        // 780 obf: bootstrap._cjq
        method_1523: () =>
            | { method_2680: () => number; method_1481: () => { method_2660: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1481: () => { method_2660: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_2680: () => number };
        // 780 obf: bootstrap._cki
        field_3046: typeof FontProvider;

        // 780 obf: bootstrap._cjf
        method_3553: () => number;

        // 780 obf: bootstrap._cjh
        method_453: () => string;

        // 780 obf: bootstrap._cjj
        method_454: () => string;
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._cnn
        field_3134: typeof ClientDebugOverlay;
        // 780 obf: bootstrap._cnh
        field_1689: { method_2643: () => PositionEntity; method_2639: () => void };
        // 780 obf: bootstrap._cnp
        field_3830: typeof ClientDebugTopBar;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._clm
        field_2013: typeof ConnectionManager;
    }): void {
        field_6238 = arg0!;
        field_6239 = field_6238.field_266.field_927;
        field_6240 = document;
        RS2ClientConsole.#field_6251 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_6251.length; var1++) {
            RS2ClientConsole.#field_6251[var1] = '';
        }
        RS2ClientConsole.#method_4771(LocalisedText.field_2360[field_6238.clientParameters.field_2010.value.id]);
    }

    // 780 obf: bootstrap.blo._rn
    // 780 obf: bootstrap.blo.B
    static method_567(): void {
        const var1 = field_6238.field_3094.method_2705();
        const var2 = field_6238.field_3094.method_2706();
        if (!RS2ClientConsole.#field_6260 && Keyboard.isKeyHeld(Keyboard.field_643)) {
            RS2ClientConsole.#field_6260 = true;
            if ((field_6238.method_2625().field_1330.getValue() == class_111.field_323 || Keyboard.method_389()) && Keyboard.method_388()) {
                const var3 = LocalStoragePath.method_441('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_4775(localStorage[var3 + 'directlogin.password']);
                    field_6238.field_3755.method_3357(var4!, var5);
                    RS2ClientConsole.#method_4771('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_4771('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_6250) {
                if (field_6238.method_2625().field_1330.getValue() == class_111.field_323 || Keyboard.method_389()) {
                    RS2ClientConsole.#method_4764();
                } else {
                    field_6238.field_3136.method_3148(LocalisedText.field_2361[field_6238.clientParameters.field_2010.value.id]);
                }
            } else if (field_6238.method_2625().field_1330.getValue() == class_111.field_323 || Keyboard.method_389()) {
                RS2ClientConsole.#method_4765();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_643)) {
            RS2ClientConsole.#field_6260 = false;
        }

        const var6 = field_6238.method_1523();
        if (var6 !== undefined && (field_6238.clientParameters.field_2006.value !== ModeWhere.field_555 || (var6 as typeof var6 & { method_2680: () => number }).method_2680() >= 2)) {
            if (Keyboard.method_390() && Keyboard.method_388()) {
                const var7 = (var6 as typeof var6 & { method_1481: () => unknown }).method_1481();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_2660: (arg0: CoordGrid, arg1: boolean) => void }).method_2660(var8, false);
                    const var9 = field_6238.field_3094.method_2703();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_4773(var8.level - var9, var8.x, var8.field_954);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_6250) {
            return;
        }
        if (field_6247 < 102) {
            field_6247 += 6;
        }
        if (RS2ClientConsole.#field_6258 != -1) {
            if (RS2ClientConsole.#field_6257 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_6258; var10 < RS2ClientConsole.#field_6259.length; var10++) {
                    if ((RS2ClientConsole.#field_6259[var10] as string & { method_19(value: string): boolean }).method_19('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_6259[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_4771('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_6258 = var10 + 1;
                        RS2ClientConsole.#field_6257 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_6254 = RS2ClientConsole.#field_6259[var10];
                        RS2ClientConsole.#method_4774(false);
                    }
                }
                RS2ClientConsole.#field_6258 = -1;
            }
        }
        if (field_6238.field_3094.method_2703() !== 0) {
            RS2ClientConsole.#field_6253 -= Math.floor(field_6238.field_3094.method_2703() * 5);
            if (RS2ClientConsole.#field_6253 >= RS2ClientConsole.#field_6252) {
                RS2ClientConsole.#field_6253 = RS2ClientConsole.#field_6252 - 1;
            } else if (RS2ClientConsole.#field_6253 < 0) {
                RS2ClientConsole.#field_6253 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_638) {
                RS2ClientConsole.#method_4774(false);
            } else if (var13.keyCode === Keyboard.field_634) {
                RS2ClientConsole.#method_4774(true);
            } else if (var13.keyCode === Keyboard.field_639 && RS2ClientConsole.#field_6256 > 0) {
                RS2ClientConsole.#field_6254 =
                    RS2ClientConsole.#field_6254.substring(0, RS2ClientConsole.#field_6256 - 1) +
                    RS2ClientConsole.#field_6254.substring(RS2ClientConsole.#field_6256);
                RS2ClientConsole.#field_6256--;
            } else if (var13.keyCode === Keyboard.field_654 && RS2ClientConsole.#field_6256 < RS2ClientConsole.#field_6254.length) {
                RS2ClientConsole.#field_6254 =
                    RS2ClientConsole.#field_6254.substring(0, RS2ClientConsole.#field_6256) +
                    RS2ClientConsole.#field_6254.substring(RS2ClientConsole.#field_6256 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_649 && RS2ClientConsole.#field_6256 > 0) {
                    RS2ClientConsole.#field_6256--;
                } else if (var13.keyCode === Keyboard.field_650 && RS2ClientConsole.#field_6256 < RS2ClientConsole.#field_6254.length) {
                    RS2ClientConsole.#field_6256++;
                } else if (var13.keyCode === Keyboard.field_655) {
                    RS2ClientConsole.#field_6256 = 0;
                } else if (var13.keyCode === Keyboard.field_656) {
                    RS2ClientConsole.#field_6256 = RS2ClientConsole.#field_6254.length;
                } else if (var13.keyCode === Keyboard.field_657) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6253 += 5;
                        if (RS2ClientConsole.#field_6253 >= RS2ClientConsole.#field_6252) {
                            RS2ClientConsole.#field_6253 = RS2ClientConsole.#field_6252 - 1;
                        }
                    } else if (RS2ClientConsole.#field_6255 < RS2ClientConsole.#field_6251!.length) {
                        RS2ClientConsole.#field_6255++;
                        RS2ClientConsole.#method_4768();
                        RS2ClientConsole.#field_6256 = RS2ClientConsole.#field_6254.length;
                    }
                } else if (var13.keyCode === Keyboard.field_658) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6253 -= 5;
                        if (RS2ClientConsole.#field_6253 < 0) {
                            RS2ClientConsole.#field_6253 = 0;
                        }
                    } else if (RS2ClientConsole.#field_6255 > 0) {
                        RS2ClientConsole.#field_6255--;
                        RS2ClientConsole.#method_4768();
                        RS2ClientConsole.#field_6256 = RS2ClientConsole.#field_6254.length;
                    }
                }
            } else if (StringTools_.method_481(var13.keyChar) || field_6242.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_6254 =
                    RS2ClientConsole.#field_6254.substring(0, RS2ClientConsole.#field_6256) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_6254.substring(RS2ClientConsole.#field_6256);
                RS2ClientConsole.#field_6256++;
            }
        }
        field_6238.field_3094.method_2707();
    }

    // 780 obf: bootstrap.blo._vmy
    static method_3166(arg0: string): void {
        RS2ClientConsole.#field_6254 = arg0;
        RS2ClientConsole.#field_6256 = RS2ClientConsole.#field_6254.length;
    }

    // 780 obf: bootstrap.blo._ij
    // 780 obf: bootstrap.blo.z
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_6250) {
            return;
        }
        if (field_6248 === null) {
            const var1 = (HardCodedSprites.field_3032.field_3034 as { field_327: number }).field_327;
            if (var1 !== -1) {
                field_6248 = field_6238.field_3046.method_765(var1);
            }
        }
        const var2 = field_6238.field_266.getCanvasWidth();
        const var3 = field_6238.field_266.getCanvasHeight();
        field_6238.field_266.method_750(0, 0, var2, field_6241);
        field_6239.method_228(0, 0, var2, field_6241, 857896704 | field_6247, 0, 0, 0, 0, null, field_6247 === 255);
        field_6239.method_228(
            0,
            field_6241 - field_6245,
            var2,
            field_6241 - field_6245 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_6247 === 255
        );
        const var4 = (field_6241 - field_6246) / field_6246;
        if (RS2ClientConsole.#field_6252 > 0) {
            const var5 = field_6241 - 4 - field_6246 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_6252 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_6252 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_6252 - 1 - RS2ClientConsole.#field_6253) * (var5 - var6)) /
                    (RS2ClientConsole.#field_6252 - 1);
            }
            field_6239.method_228(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_6247, 0, 0, 0, 0, null, field_6247 === 255);
            if (field_6248 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_6253;
                    var8 < RS2ClientConsole.#field_6253 + var4 && var8 < RS2ClientConsole.#field_6252;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_6251![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_244 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_6248,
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
                                typeof FontRenderer.method_244
                        )(
                            RS2ClientConsole.#method_4770(var9[var11]),
                            var12,
                            field_6241 - field_6245 - (var8 - RS2ClientConsole.#field_6253) * field_6246,
                            field_6248,
                            -1,
                            -1,
                            TextAlignment.field_457,
                            TextAlignment.field_459,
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
        if (field_6248 !== null) {
            const var13 = new Date(field_6238.method_3553() * 1e3);
            (
                FontRenderer.method_244 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6248,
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
                    typeof FontRenderer.method_244
            )(
                'Build: ' + field_6238.method_453() + ':' + field_6238.method_454() + '/JS',
                var2 - 25,
                field_6241 - field_6245 * 2,
                field_6248,
                -1,
                -1,
                TextAlignment.field_459,
                TextAlignment.field_459,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_244 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6248,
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
                    typeof FontRenderer.method_244
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_6241 - field_6245,
                field_6248,
                -1,
                -1,
                TextAlignment.field_459,
                TextAlignment.field_459,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_244 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6248,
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
                    typeof FontRenderer.method_244
            )(
                '--> ' + RS2ClientConsole.#method_4770(RS2ClientConsole.#field_6254),
                10,
                field_6241 - field_6245 + 3,
                field_6248,
                -1,
                -1,
                TextAlignment.field_457,
                TextAlignment.field_457,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_6238.field_1459.method_1480() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_246 as ((arg0: string, arg1: typeof field_6248, arg2: null) => number) &
                            typeof FontRenderer.method_246
                    )(
                        '--> ' + RS2ClientConsole.#method_4770(RS2ClientConsole.#field_6254).substring(0, RS2ClientConsole.#field_6256),
                        field_6248,
                        null
                    );
                const var15 = field_6241 - 15;
                field_6239.method_228(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_6239.method_768();
    }

    // 780 obf: bootstrap.blo._vnb
    static readonly method_3165: (arg0: string) => void = RS2ClientConsole.#method_4771;

    // 780 obf: bootstrap.blo._vnd
    static readonly method_2681: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_4773;

    // 780 obf: bootstrap.blo._vnf
    static readonly method_3433: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_4776;
}
