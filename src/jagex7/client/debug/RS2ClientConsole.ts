import type { ClientDebugTopBar } from './ClientDebugTopBar';
import type { ConnectionManager } from '../network/ConnectionManager';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { ChatHistory } from '../chat/ChatHistory';
import type { FontProvider } from '../draw/FontProvider';
import type { GameStateManager } from '../GameStateManager';
import type { ClientDebugOverlay } from '../interface/components/ClientDebugOverlay';
import type { LoginManager } from '../login/LoginManager';
import type { PositionEntity } from '../../game/runetek5/camera/position/PositionEntity';
import type { class_131 } from '../../unidentified/class_131';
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
import { class_102 } from '../../unidentified/class_102';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { WorldSwitcher_ } from '../login/WorldSwitcher';

// 789 obf: bootstrap.ox.u
let field_6675:
    | ((arg0?: {
          // 789 obf: bootstrap.clipboardData
          clipboardData: { getData: (arg0: string) => string };
      }) => void)
    | typeof field_6678.onpaste;

// Candidate method: _bi = init

// 789 obf: bootstrap.ox.M
let field_6676: {
    // 789 obf: bootstrap._bj
    field_259: {
        field_928: class_131;
        getCanvasWidth: () => number;
        getCanvasHeight: () => number;
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
    };
    // 789 obf: bootstrap.clientParameters
    clientParameters: { field_2498: { value: { id: number } }; field_1817: { value: unknown } };
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_3506: () => void;
        method_3504: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
        method_3505: () => number;
        method_3503: () => number;
    };

    // 789 obf: bootstrap._cki
    method_2233: () => { field_1136: { getValue: () => number } };
    // 789 obf: bootstrap._cig
    field_3255: { method_2278: (arg0: string, arg1: string) => void };
    // 789 obf: bootstrap._clt
    field_1816: { method_3728: (arg0: string) => void };

    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_1825: () => number; method_1629: () => { method_1756: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1629: () => { method_1756: (arg0: unknown, arg1: unknown) => unknown } }
        | { method_1825: () => number };
    // 789 obf: bootstrap._ckp
    field_1964: { method_924: (arg0: number) => unknown };

    // 789 obf: bootstrap._cjp
    method_3931: () => number;

    // 789 obf: bootstrap._cjq
    method_945: () => string;

    // 789 obf: bootstrap._cjs
    method_946: () => string;
    // 789 obf: bootstrap._bxb
    field_1482: { method_1492: () => number };
    // 789 obf: bootstrap._cny
    field_3757: typeof ClientDebugOverlay;
    // 789 obf: bootstrap._cnp
    field_1706: { method_2246: () => PositionEntity; method_3043: () => void };
    // 789 obf: bootstrap._coc
    field_4151: typeof ClientDebugTopBar;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 789 obf: bootstrap._clq
    field_2370: typeof ConnectionManager;
};
// 789 obf: bootstrap.ox.i
let field_6677: {
    // 789 obf: bootstrap._llu
    method_812: (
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

    // 789 obf: bootstrap._brn
    method_870: () => void;

    // 789 obf: bootstrap._llk
    method_1190: () => void;
};
// 789 obf: bootstrap.ox.q
let field_6678: typeof document;
// 789 obf: bootstrap.ox.e
const field_6679 = 350;
// 789 obf: bootstrap.ox.j
const field_6680 = '\\/.:, _-+[]~@';
// 789 obf: bootstrap.ox.y
const field_6681 = 'Success';
// 789 obf: bootstrap.ox.v
const field_6682 = 'Failure';
// 789 obf: bootstrap.ox.C
const field_6683 = 20;
// 789 obf: bootstrap.ox.t
const field_6684 = 15;
// 789 obf: bootstrap.ox.I
let field_6685 = 0;
// 789 obf: bootstrap.ox.K
let field_6686: unknown = null;

// 789 obf: bootstrap.ox.G
// 789 obf: bootstrap.ox
export class RS2ClientConsole {
    // 789 obf: bootstrap.ox.x
    static readonly #field_6687 = new Float64Array(3);

    // 789 obf: bootstrap.ox.o
    static #field_6688 = false;

    // 789 obf: bootstrap.ox.z
    static #field_6689: string[] | null = null;

    // 789 obf: bootstrap.ox.d
    static #field_6690 = 0;

    // 789 obf: bootstrap.ox.c
    static #field_6691 = 0;

    // 789 obf: bootstrap.ox.b
    static #field_6692 = '';

    // 789 obf: bootstrap.ox.r
    static #field_6693 = 0;

    // 789 obf: bootstrap.ox.m
    static #field_6694 = 0;

    // 789 obf: bootstrap.ox.g
    static #field_6695: number;

    // 789 obf: bootstrap.ox.n
    static #field_6696 = -1;

    // 789 obf: bootstrap.ox.L
    static #field_6697: string[];

    // 789 obf: bootstrap.ox.h
    static #field_6698 = false;

    // 789 obf: bootstrap.ox.F
    static #method_5203(): void {
        if (RS2ClientConsole.#field_6689 === null) {
            RS2ClientConsole.method_27();
        }
        RS2ClientConsole.#field_6688 = true;
        field_6685 = 0;
        field_6675 = field_6678.onpaste;
        (field_6678.onpaste as
            | typeof field_6678.onpaste
            | ((arg0?: {
                  // 789 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = RS2ClientConsole.#method_5205;
    }

    // 789 obf: bootstrap.ox.H
    static #method_5204(): void {
        RS2ClientConsole.#field_6688 = false;
        field_6676.interfaceManager.method_3506();
        (field_6678.onpaste as
            | typeof field_6678.onpaste
            | ((arg0?: {
                  // 789 obf: bootstrap.clipboardData
                  clipboardData: { getData: (arg0: string) => string };
              }) => void)) = field_6675;
    }

    // 789 obf: bootstrap.ox.E
    static #method_5205(arg0?: {
        // 789 obf: bootstrap.clipboardData
        clipboardData: { getData: (arg0: string) => string };
    }): void {
        if (arg0 !== undefined && arg0.clipboardData !== undefined) {
            const var1 = arg0.clipboardData.getData('text/plain');
            if (var1 !== undefined) {
                RS2ClientConsole.#method_5211(var1.split('\n'));
            }
        }
    }

    // 789 obf: bootstrap.ox.f
    static #method_5207(): void {
        if (RS2ClientConsole.#field_6693 > 0) {
            let var1 = 0;
            for (let var2 = 0; var2 < RS2ClientConsole.#field_6689!.length; var2++) {
                if (RS2ClientConsole.#field_6689![var2].indexOf('--> ') !== -1 && ++var1 === RS2ClientConsole.#field_6693) {
                    RS2ClientConsole.#field_6692 = RS2ClientConsole.#field_6689![var2].substring(
                        RS2ClientConsole.#field_6689![var2].indexOf('>') + 2
                    );
                    break;
                }
            }
        } else {
            RS2ClientConsole.#field_6692 = '';
        }
    }

    // 789 obf: bootstrap.ox.B
    static readonly #method_5209 = (arg0: string) => {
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

    // 789 obf: bootstrap.ox.O
    static #method_5210(arg0: string): void {
        if (RS2ClientConsole.#field_6689 === null) {
            RS2ClientConsole.method_27();
        }
        const var1 = new Date();
        const var2 = var1.getHours() + ':' + var1.getMinutes() + ':' + var1.getSeconds();
        for (let var3 = RS2ClientConsole.#field_6690; var3 > 0; var3--) {
            RS2ClientConsole.#field_6689![var3] = RS2ClientConsole.#field_6689![var3 - 1];
        }
        RS2ClientConsole.#field_6689![0] = var2 + ': ' + arg0;
        if (RS2ClientConsole.#field_6690 < RS2ClientConsole.#field_6689!.length - 1) {
            RS2ClientConsole.#field_6690++;
            if (RS2ClientConsole.#field_6691 > 0) {
                RS2ClientConsole.#field_6691++;
            }
        }
    }

    // 789 obf: bootstrap.ox.D
    static readonly #method_5211 = (arg0: string[]) => {
        if (arg0.length > 1) {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if ((arg0[var1] as string & { method_39(value: string): boolean }).method_39('pause')) {
                    let var2 = 5;
                    try {
                        var2 = parseInt(arg0[var1].substring(6));
                    } catch ($ex) {}
                    RS2ClientConsole.#method_5210('Pausing for ' + var2 + ' seconds...');
                    RS2ClientConsole.#field_6697 = arg0;
                    RS2ClientConsole.#field_6696 = var1 + 1;
                    RS2ClientConsole.#field_6695 = Date.now() + var2 * 1e3;
                    return;
                } else {
                    RS2ClientConsole.#field_6692 = arg0[var1];
                    RS2ClientConsole.#method_5213(false);
                }
            }
        } else {
            RS2ClientConsole.#field_6692 += arg0[0];
            RS2ClientConsole.#field_6694 += arg0[0].length;
        }
    };

    // 789 obf: bootstrap.ox.N
    static #method_5212(arg0: number, arg1: number, arg2: number): void {
        const var1 = 'tele ' + arg0 + ',' + (arg1 >> 6) + ',' + (arg2 >> 6) + ',' + (arg1 & 63) + ',' + (arg2 & 63);
        console.log(var1);
        RS2ClientConsole.#method_5215(var1, true, false);
    }

    // 789 obf: bootstrap.ox.a
    static readonly #method_5213 = (arg0: boolean) => {
        RS2ClientConsole.#field_6692 = RS2ClientConsole.#field_6692.trim();
        RS2ClientConsole.#field_6694 = RS2ClientConsole.#field_6692.length;
        if (RS2ClientConsole.#field_6692.length === 0) {
            return;
        }
        RS2ClientConsole.#method_5210('--> ' + RS2ClientConsole.#field_6692);
        RS2ClientConsole.#method_5215(RS2ClientConsole.#field_6692, false, arg0);
        RS2ClientConsole.#field_6693 = 0;
        if (!arg0) {
            RS2ClientConsole.#field_6694 = 0;
            RS2ClientConsole.#field_6692 = '';
        }
    };

    // 789 obf: bootstrap.ox.k
    static #method_5214(arg0: string): string {
        return arg0.replace(
            /[a-zA-Z]/g,
            (arg0: {
                // 789 obf: bootstrap.charCodeAt
                charCodeAt: (arg0: number) => number;
            }): string => {
                return String.fromCharCode(
                    ((arg0 <= 'Z' ? 90 : 122) >=
                    ((arg0 as
                        | {
                              // 789 obf: bootstrap.charCodeAt
                              charCodeAt: (arg0: number) => number;
                          }
                        | number) = arg0.charCodeAt(0) + 13)
                        ? arg0
                        : +arg0 - 26) as number
                );
            }
        );
    }

    // 789 obf: bootstrap.ox.J
    static readonly #method_5215 = (arg0: string, arg1: boolean, arg2: boolean) => {
        let var1: number | undefined = undefined;

        arg0 = arg0.toLowerCase();
        try {
            if (arg0 === 'commands' || arg0 === 'help') {
                RS2ClientConsole.#method_5210('commands - This command');
                RS2ClientConsole.#method_5210('cls - Clear console');
                RS2ClientConsole.#method_5210('displayfps - Toggle FPS and other information');
                RS2ClientConsole.#method_5210('getcamerapos - Print location and direction of camera for use in bug reports');
                return;
            }
            if (arg0 === 'cls') {
                RS2ClientConsole.#field_6690 = 0;
                RS2ClientConsole.#field_6691 = 0;
                return;
            }
            if (arg0 === 'displayfps') {
                field_6676.field_3757.method_2831();
                if (field_6676.field_3757.method_2832()) {
                    RS2ClientConsole.#method_5210('FPS on');
                } else {
                    RS2ClientConsole.#method_5210('FPS off');
                }
                return;
            }
            if (arg0 === 'getcamerapos') {
                const var2 = field_6676.field_1706.method_2246();
                if (var2.ready()) {
                    const var3 = quat4.create();
                    var2.method_2008(var3);
                    const var4 = CameraHelpers.method_1960(var3);
                    RS2ClientConsole.#method_5210('Camera look: xa: ' + var4.field_2170 + ', ya:' + var4.field_2171);
                    const var5 = field_6676.method_1784();
                    if (var5 !== undefined) {
                        const var6 = (var5 as typeof var5 & { method_1629: () => unknown }).method_1629();
                        if (var6 !== undefined) {
                            const var7 = new CoordGrid();
                            (var6 as typeof var6 & { method_1756: (arg0: CoordGrid, arg1: boolean) => void }).method_1756(var7, false);
                            RS2ClientConsole.#method_5210(
                                'Player pos: ' +
                                    var7.level +
                                    ',' +
                                    Math.floor(var7.x / 64) +
                                    ',' +
                                    Math.floor(var7.field_118 / 64) +
                                    ',' +
                                    (var7.x % 64) +
                                    ',' +
                                    (var7.field_118 % 64)
                            );
                        }
                    }
                    return;
                } else {
                    RS2ClientConsole.#method_5210('Camera not available yet');
                }
            }
        } catch ($ex) {
            RS2ClientConsole.#method_5210('There was an error executing the command.');
            return;
        }
        const var8 = arg0.split(' ');
        const var9 = field_6676.method_1784();
        if (field_6676.clientParameters.field_1817.value !== ModeWhere.field_1174 || (var9 !== undefined && (var9 as typeof var9 & { method_1825: () => number }).method_1825() >= 2)) {
            if (arg0 === 'debug') {
                if (field_6676.field_4151.isOpen()) {
                    field_6676.field_4151.method_3145();
                } else {
                    field_6676.field_4151.method_3144();
                }
                return;
            } else if (arg0 === 'debugcamera') {
                field_6676.field_1706.method_3043();
                return;
            } else if (arg0 === 'disable2d') {
                field_6677.method_1190();
                return;
            } else if (var8.length >= 3 && var8[0] === 'directlogin') {
                field_6676.field_3255.method_2278(var8[1], var8[2]);
                const var10 = LocalStoragePath.method_472('debugconsole');
                localStorage[var10 + 'directlogin.username'] = var8[1];
                localStorage[var10 + 'directlogin.password'] = RS2ClientConsole.#method_5214(var8[2]);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setlobby') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_2) {
                    RS2ClientConsole.#method_5210(field_6682);
                    return;
                }
                let var11 = var8[2].trim();
                var11 += '.runescape.com';
                WorldSwitcher_.method_3926(var11, var1);
                RS2ClientConsole.#method_5210(field_6681);
                return;
            } else if (var8.length >= 3 && var8[0] === 'setmediastream') {
                try {
                    var1 = parseInt(var8[1]);
                    var1 += 1099;
                } catch ($ex_3) {
                    RS2ClientConsole.#method_5210(field_6682);
                    return;
                }
                let var12 = var8[2].trim();
                var12 += '.runescape.com';
                WorldSwitcher_.method_3927(var12, var1);
                field_6676.js5ResourceProvider.method_1180(undefined, WorldSwitcher_.method_3921()!.method_2210());
                field_6676.js5ResourceProvider.method_1184();
                RS2ClientConsole.#method_5210(field_6681);
                return;
            } else if (arg0 === 'clientdrop') {
                field_6676.field_2370.method_2226();
            } else if (arg0 === 'errortest') {
                throw new Error('1321 ');
            } else if (arg0 === 'togglefilteredfps') {
                GameShell.method_952();
                if (GameShell.method_953()) {
                    RS2ClientConsole.#method_5210('Filtering FPS data');
                } else {
                    RS2ClientConsole.#method_5210('Not filtering FPS data');
                }
                return;
            }

            const var13 = field_6676.field_2370.method_2228();
            if (var13.method_2250()) {
                const var14 = var13.method_2082(ClientProt.field_2338);
                var14.packet.method_187(arg0.length + 3);
                var14.packet.method_187(arg1 ? 1 : 0);
                var14.packet.method_187(arg2 ? 1 : 0);
                var14.packet.method_287(arg0);
                var13.method_2083(var14);
            }
        }
    };

    private constructor() {}

    // 789 obf: bootstrap.ox.isOpen
    static isOpen(): boolean {
        return RS2ClientConsole.#field_6688;
    }

    // 789 obf: bootstrap.ox._bi
    static method_27(arg0?: {
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: class_131;
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        };
        // 789 obf: bootstrap.clientParameters
        clientParameters: { field_2498: { value: { id: number } }; field_1817: { value: unknown } };
        // 789 obf: bootstrap._coj
        interfaceManager: {
            method_3506: () => void;
            method_3504: () => { keyCode: number; keyChar: number; shiftKey: unknown }[];
            method_3505: () => number;
            method_3503: () => number;
        };

        // 789 obf: bootstrap._cki
        method_2233: () => { field_1136: { getValue: () => number } };
        // 789 obf: bootstrap._cig
        field_3255: typeof LoginManager;
        // 789 obf: bootstrap._clt
        field_1816: typeof ChatHistory;

        // 789 obf: bootstrap._ckb
        method_1784: () =>
            | { method_1825: () => number; method_1629: () => { method_1756: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1629: () => { method_1756: (arg0: unknown, arg1: unknown) => unknown } }
            | { method_1825: () => number };
        // 789 obf: bootstrap._ckp
        field_1964: typeof FontProvider;

        // 789 obf: bootstrap._cjp
        method_3931: () => number;

        // 789 obf: bootstrap._cjq
        method_945: () => string;

        // 789 obf: bootstrap._cjs
        method_946: () => string;
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._cny
        field_3757: typeof ClientDebugOverlay;
        // 789 obf: bootstrap._cnp
        field_1706: { method_2246: () => PositionEntity; method_3043: () => void };
        // 789 obf: bootstrap._coc
        field_4151: typeof ClientDebugTopBar;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._clq
        field_2370: typeof ConnectionManager;
    }): void {
        field_6676 = arg0!;
        field_6677 = field_6676.field_259.field_928;
        field_6678 = document;
        RS2ClientConsole.#field_6689 = new Array<string>(500);
        for (let var1 = 0; var1 < RS2ClientConsole.#field_6689.length; var1++) {
            RS2ClientConsole.#field_6689[var1] = '';
        }
        RS2ClientConsole.#method_5210(LocalisedText.field_2759[field_6676.clientParameters.field_2498.value.id]);
    }

    // 789 obf: bootstrap.ox._rm
    // 789 obf: bootstrap.ox.A
    static method_142(): void {
        const var1 = field_6676.interfaceManager.method_3504();
        const var2 = field_6676.interfaceManager.method_3505();
        if (!RS2ClientConsole.#field_6698 && Keyboard.isKeyHeld(Keyboard.field_1013)) {
            RS2ClientConsole.#field_6698 = true;
            if ((field_6676.method_2233().field_1136.getValue() == class_102.field_1102 || Keyboard.method_938()) && Keyboard.method_937()) {
                const var3 = LocalStoragePath.method_472('debugconsole');
                if (localStorage[var3 + 'directlogin.username'] !== undefined) {
                    const var4: string | undefined = localStorage[var3 + 'directlogin.username'];
                    const var5 = RS2ClientConsole.#method_5214(localStorage[var3 + 'directlogin.password']);
                    field_6676.field_3255.method_2278(var4!, var5);
                    RS2ClientConsole.#method_5210('Attempting direct login as: ' + var4);
                } else {
                    RS2ClientConsole.#method_5210('No previous direct login attempt found - please login manually the first time');
                }
            } else if (!RS2ClientConsole.#field_6688) {
                if (field_6676.method_2233().field_1136.getValue() == class_102.field_1102 || Keyboard.method_938()) {
                    RS2ClientConsole.#method_5203();
                } else {
                    field_6676.field_1816.method_3728(LocalisedText.field_2760[field_6676.clientParameters.field_2498.value.id]);
                }
            } else if (field_6676.method_2233().field_1136.getValue() == class_102.field_1102 || Keyboard.method_938()) {
                RS2ClientConsole.#method_5204();
            }
        } else if (!Keyboard.isKeyHeld(Keyboard.field_1013)) {
            RS2ClientConsole.#field_6698 = false;
        }

        const var6 = field_6676.method_1784();
        if (var6 !== undefined && (field_6676.clientParameters.field_1817.value !== ModeWhere.field_1174 || (var6 as typeof var6 & { method_1825: () => number }).method_1825() >= 2)) {
            if (Keyboard.method_939() && Keyboard.method_937()) {
                const var7 = (var6 as typeof var6 & { method_1629: () => unknown }).method_1629();
                if (var7 !== undefined) {
                    const var8 = new CoordGrid();
                    (var7 as typeof var7 & { method_1756: (arg0: CoordGrid, arg1: boolean) => void }).method_1756(var8, false);
                    const var9 = field_6676.interfaceManager.method_3503();
                    if (var9 !== 0) {
                        RS2ClientConsole.#method_5212(var8.level - var9, var8.x, var8.field_118);
                    }
                }
            }
        }
        if (!RS2ClientConsole.#field_6688) {
            return;
        }
        if (field_6685 < 102) {
            field_6685 += 6;
        }
        if (RS2ClientConsole.#field_6696 != -1) {
            if (RS2ClientConsole.#field_6695 < Date.now()) {
                for (let var10 = RS2ClientConsole.#field_6696; var10 < RS2ClientConsole.#field_6697.length; var10++) {
                    if ((RS2ClientConsole.#field_6697[var10] as string & { method_39(value: string): boolean }).method_39('pause')) {
                        let var11 = 5;
                        try {
                            var11 = parseInt(RS2ClientConsole.#field_6697[var10].substring(6));
                        } catch ($ex) {}
                        RS2ClientConsole.#method_5210('Pausing for ' + var11 + ' seconds...');
                        RS2ClientConsole.#field_6696 = var10 + 1;
                        RS2ClientConsole.#field_6695 = Date.now() + var11 * 1e3;
                        return;
                    } else {
                        RS2ClientConsole.#field_6692 = RS2ClientConsole.#field_6697[var10];
                        RS2ClientConsole.#method_5213(false);
                    }
                }
                RS2ClientConsole.#field_6696 = -1;
            }
        }
        if (field_6676.interfaceManager.method_3503() !== 0) {
            RS2ClientConsole.#field_6691 -= Math.floor(field_6676.interfaceManager.method_3503() * 5);
            if (RS2ClientConsole.#field_6691 >= RS2ClientConsole.#field_6690) {
                RS2ClientConsole.#field_6691 = RS2ClientConsole.#field_6690 - 1;
            } else if (RS2ClientConsole.#field_6691 < 0) {
                RS2ClientConsole.#field_6691 = 0;
            }
        }
        for (let var12 = 0; var12 < var2; var12++) {
            const var13 = var1[var12];
            if (var13.keyCode === Keyboard.field_1008) {
                RS2ClientConsole.#method_5213(false);
            } else if (var13.keyCode === Keyboard.field_1004) {
                RS2ClientConsole.#method_5213(true);
            } else if (var13.keyCode === Keyboard.field_1009 && RS2ClientConsole.#field_6694 > 0) {
                RS2ClientConsole.#field_6692 =
                    RS2ClientConsole.#field_6692.substring(0, RS2ClientConsole.#field_6694 - 1) +
                    RS2ClientConsole.#field_6692.substring(RS2ClientConsole.#field_6694);
                RS2ClientConsole.#field_6694--;
            } else if (var13.keyCode === Keyboard.field_1024 && RS2ClientConsole.#field_6694 < RS2ClientConsole.#field_6692.length) {
                RS2ClientConsole.#field_6692 =
                    RS2ClientConsole.#field_6692.substring(0, RS2ClientConsole.#field_6694) +
                    RS2ClientConsole.#field_6692.substring(RS2ClientConsole.#field_6694 + 1);
            } else if (var13.keyChar === 0) {
                if (var13.keyCode === Keyboard.field_1019 && RS2ClientConsole.#field_6694 > 0) {
                    RS2ClientConsole.#field_6694--;
                } else if (var13.keyCode === Keyboard.field_1020 && RS2ClientConsole.#field_6694 < RS2ClientConsole.#field_6692.length) {
                    RS2ClientConsole.#field_6694++;
                } else if (var13.keyCode === Keyboard.field_1025) {
                    RS2ClientConsole.#field_6694 = 0;
                } else if (var13.keyCode === Keyboard.field_1026) {
                    RS2ClientConsole.#field_6694 = RS2ClientConsole.#field_6692.length;
                } else if (var13.keyCode === Keyboard.field_1027) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6691 += 5;
                        if (RS2ClientConsole.#field_6691 >= RS2ClientConsole.#field_6690) {
                            RS2ClientConsole.#field_6691 = RS2ClientConsole.#field_6690 - 1;
                        }
                    } else if (RS2ClientConsole.#field_6693 < RS2ClientConsole.#field_6689!.length) {
                        RS2ClientConsole.#field_6693++;
                        RS2ClientConsole.#method_5207();
                        RS2ClientConsole.#field_6694 = RS2ClientConsole.#field_6692.length;
                    }
                } else if (var13.keyCode === Keyboard.field_1028) {
                    if (var13.shiftKey) {
                        RS2ClientConsole.#field_6691 -= 5;
                        if (RS2ClientConsole.#field_6691 < 0) {
                            RS2ClientConsole.#field_6691 = 0;
                        }
                    } else if (RS2ClientConsole.#field_6693 > 0) {
                        RS2ClientConsole.#field_6693--;
                        RS2ClientConsole.#method_5207();
                        RS2ClientConsole.#field_6694 = RS2ClientConsole.#field_6692.length;
                    }
                }
            } else if (StringTools.method_1143(var13.keyChar) || field_6680.indexOf(String.fromCharCode(var13.keyChar)) !== -1) {
                RS2ClientConsole.#field_6692 =
                    RS2ClientConsole.#field_6692.substring(0, RS2ClientConsole.#field_6694) +
                    String.fromCharCode(var13.keyChar) +
                    RS2ClientConsole.#field_6692.substring(RS2ClientConsole.#field_6694);
                RS2ClientConsole.#field_6694++;
            }
        }
        field_6676.interfaceManager.method_3506();
    }

    // 789 obf: bootstrap.ox._wbu
    static method_3844(arg0: string): void {
        RS2ClientConsole.#field_6692 = arg0;
        RS2ClientConsole.#field_6694 = RS2ClientConsole.#field_6692.length;
    }

    // 789 obf: bootstrap.ox._it
    // 789 obf: bootstrap.ox.s
    static mainDraw(): void {
        if (!RS2ClientConsole.#field_6688) {
            return;
        }
        if (field_6686 === null) {
            const var1 = (HardCodedSprites.field_1498.field_1500 as { field_480: number }).field_480;
            if (var1 !== -1) {
                field_6686 = field_6676.field_1964.method_924(var1);
            }
        }
        const var2 = field_6676.field_259.getCanvasWidth();
        const var3 = field_6676.field_259.getCanvasHeight();
        field_6676.field_259.method_193(0, 0, var2, field_6679);
        field_6677.method_812(0, 0, var2, field_6679, 857896704 | field_6685, 0, 0, 0, 0, null, field_6685 === 255);
        field_6677.method_812(
            0,
            field_6679 - field_6683,
            var2,
            field_6679 - field_6683 + 1,
            0xffffffff,
            0,
            0,
            0,
            0,
            null,
            field_6685 === 255
        );
        const var4 = (field_6679 - field_6684) / field_6684;
        if (RS2ClientConsole.#field_6690 > 0) {
            const var5 = field_6679 - 4 - field_6684 - 9;
            const var6 = (var4 * var5) / (var4 + RS2ClientConsole.#field_6690 - 1);
            let var7 = 4;
            if (RS2ClientConsole.#field_6690 > 1) {
                var7 +=
                    ((RS2ClientConsole.#field_6690 - 1 - RS2ClientConsole.#field_6691) * (var5 - var6)) /
                    (RS2ClientConsole.#field_6690 - 1);
            }
            field_6677.method_812(var2 - 16, var7, var2 - 4, var7 + var6, -256 | field_6685, 0, 0, 0, 0, null, field_6685 === 255);
            if (field_6686 !== null) {
                for (
                    let var8 = RS2ClientConsole.#field_6691;
                    var8 < RS2ClientConsole.#field_6691 + var4 && var8 < RS2ClientConsole.#field_6690;
                    var8++
                ) {
                    const var9 = RS2ClientConsole.#field_6689![var8].split('\b');
                    const var10 = (var2 - 8 - 16) / var9.length;
                    for (let var11 = 0; var11 < var9.length; var11++) {
                        const var12 = 8 + var11 * var10;
                        (
                            FontRenderer.method_825 as ((
                                arg0: string,
                                arg1: number,
                                arg2: number,
                                arg3: typeof field_6686,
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
                                typeof FontRenderer.method_825
                        )(
                            RS2ClientConsole.#method_5209(var9[var11]),
                            var12,
                            field_6679 - field_6683 - (var8 - RS2ClientConsole.#field_6691) * field_6684,
                            field_6686,
                            -1,
                            -1,
                            TextAlignment.field_578,
                            TextAlignment.field_580,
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
        if (field_6686 !== null) {
            const var13 = new Date(field_6676.method_3931() * 1e3);
            (
                FontRenderer.method_825 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6686,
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
                    typeof FontRenderer.method_825
            )(
                'Build: ' + field_6676.method_945() + ':' + field_6676.method_946() + '/JS',
                var2 - 25,
                field_6679 - field_6683 * 2,
                field_6686,
                -1,
                -1,
                TextAlignment.field_580,
                TextAlignment.field_580,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_825 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6686,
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
                    typeof FontRenderer.method_825
            )(
                'Build Time: ' + var13.toLocaleString(),
                var2 - 25,
                field_6679 - field_6683,
                field_6686,
                -1,
                -1,
                TextAlignment.field_580,
                TextAlignment.field_580,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            (
                FontRenderer.method_825 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3: typeof field_6686,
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
                    typeof FontRenderer.method_825
            )(
                '--> ' + RS2ClientConsole.#method_5209(RS2ClientConsole.#field_6692),
                10,
                field_6679 - field_6683 + 3,
                field_6686,
                -1,
                -1,
                TextAlignment.field_578,
                TextAlignment.field_578,
                0,
                0,
                0xffffffff,
                255,
                null,
                null
            );
            if (document.hasFocus() && field_6676.field_1482.method_1492() % 30 > 15) {
                const var14 =
                    10 +
                    (
                        FontRenderer.method_827 as ((arg0: string, arg1: typeof field_6686, arg2: null) => number) &
                            typeof FontRenderer.method_827
                    )(
                        '--> ' + RS2ClientConsole.#method_5209(RS2ClientConsole.#field_6692).substring(0, RS2ClientConsole.#field_6694),
                        field_6686,
                        null
                    );
                const var15 = field_6679 - 15;
                field_6677.method_812(var14, var15, var14 + 1, var15 + 12, 0xffffffff, 0, 0, 0, 0, null, true);
            }
        }
        field_6677.method_870();
    }

    // 789 obf: bootstrap.ox._wby
    static readonly method_3843: (arg0: string) => void = RS2ClientConsole.#method_5210;

    // 789 obf: bootstrap.ox._wbz
    static readonly method_2794: (arg0: number, arg1: number, arg2: number) => void = RS2ClientConsole.#method_5212;

    // 789 obf: bootstrap.ox._wca
    static readonly method_3155: (arg0: string, arg1: boolean, arg2: boolean) => void = RS2ClientConsole.#method_5215;
}
