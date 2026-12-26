import type { ScriptRunner } from './clientscript/ScriptRunner';
import type { MapOverlayManager } from './draw/MapOverlayManager';
import type { InterfaceManager } from './interface/InterfaceManager';
import type { ClientWatch } from './logic/anticheat/ClientWatch';
import type { DelayedStateChange } from './logic/DelayedStateChange';
import type { MainLogicManager } from './logic/MainLogicManager';
import type { RelationshipManager } from './logic/social/RelationshipManager';
import type { AccountCreationManager } from './login/AccountCreationManager';
import type { LoginManager } from './login/LoginManager';
import type { MiniMenu } from './minimenu/MiniMenu';
import type { Js5Preloader } from '../js5/Js5Preloader';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { class_2 } from '../unidentified/class_2';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { GameShell } from '../framework/baseapp/GameShell';
import { SoundSystem } from '../game/runetek5/audio/SoundSystem';
import { DrawDistanceOption } from '../game/runetek5/clientoptions/options/DrawDistanceOption';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { VarDomainType } from '../game/runetek5/config/vartype/constants/VarDomainType';
import { LODConstants } from '../game/runetek5/lod/LODConstants';
import { LODLevel } from '../game/runetek5/lod/LODLevel';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { Keyboard } from '../game/shared/framework/input/Keyboard';
import { Mouse } from '../game/shared/framework/input/Mouse';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { CoordGrid } from '../game/shared/movement/CoordGrid';
import { quat4 } from '../glMatrix/quat4';
import { ShaderManager } from '../graphics/runetek7/materials/shaders/ShaderManager';
import { class_102 } from '../unidentified/class_102';
import { class_122 } from '../unidentified/class_122';
import { class_39 } from '../unidentified/class_39';
import { class_63 } from '../unidentified/class_63';
import { class_120 } from '../unidentified/class_120';
import { class_75 } from '../unidentified/class_75';
import { class_97 } from '../unidentified/class_97';
import { class_84 } from '../unidentified/class_84';
import { class_14 } from '../unidentified/class_14';
import { class_72 } from '../unidentified/class_72';
import { class_112 } from '../unidentified/class_112';
import { ClientState } from './ClientState';
import { DeferredActionQueue } from './logic/DeferredActionQueue';
import { ClientVarDomain } from './logic/var/ClientVarDomain';
import { MiniMenuActionsThreeDView } from './minimenu/MiniMenuActionsThreeDView';

// 780 obf: bootstrap.gt.A
let method_5076: () => void;
// 780 obf: bootstrap.gt.z
let method_5077: () => void;
// 780 obf: bootstrap.gt.e
let field_6556: Float64Array<ArrayBuffer>;
// 780 obf: bootstrap.gt.G
let method_5078: () => void;
// 780 obf: bootstrap.gt.t
let method_5079: () => void;
// 780 obf: bootstrap.gt.C
let method_5080: () => void;

// 780 obf: bootstrap.gt.B
let field_6557: {
    // 780 obf: bootstrap._ib
    field_1427: { method_452: () => void; method_1975: (arg0: unknown, arg1: number) => { method_1689: () => number } };

    // 780 obf: bootstrap._pz
    method_1919: () =>
        { method_179: () => void } | { method_452: () => number } | { method_1976: (arg0: { method_1689: () => unknown }) => number };

    // 780 obf: bootstrap._cke
    method_2624: () => unknown;
    // 780 obf: bootstrap._cko
    field_2980: { method_179: () => void };
    // 780 obf: bootstrap._cor
    field_3876: Js5Preloader;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: typeof Js5ResourceProvider;

    // 780 obf: bootstrap._cqc
    method_3819: (arg0: string) => void;
    // 780 obf: bootstrap._bk
    field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_567: () => void };

    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._cmj
    field_3514: { method_3183: () => void; method_567: () => void; method_3176: (arg0: boolean) => void };

    // 780 obf: bootstrap._cjq
    method_1523: () => unknown;
    // 780 obf: bootstrap._cnh
    field_1689: {
        method_2644: () => unknown;
        method_567: (arg0: number) => void;
        method_2637: () => unknown;
        method_2638: () => unknown;
        method_2640: () => unknown;
    };

    // 780 obf: bootstrap._cjo
    method_3327: (arg0: number) => void;
    // 780 obf: bootstrap._ckq
    field_3047: { isOpen: () => unknown; method_179: () => void; method_567: () => void };
    // 780 obf: bootstrap._clm
    field_2013: { method_567: () => void; method_2633: () => { method_1558: (arg0: unknown) => void } };
    // 780 obf: bootstrap._cku
    field_3094: { method_567: (arg0: number) => void; method_2727: (arg0: number) => void };
    // 780 obf: bootstrap._cia
    field_3755: { method_567: () => void };
    // 780 obf: bootstrap._cld
    field_3529: { method_567: () => void };
    // 780 obf: bootstrap._ob
    field_3124: { method_567: () => void };
    // 780 obf: bootstrap._cob
    field_3121: { method_567: () => void };
    // 780 obf: bootstrap._cmc
    field_3137: { method_567: () => void };
    // 780 obf: bootstrap._cjs
    field_4078: { method_567: () => void };

    // 780 obf: bootstrap._cjx
    method_2625: () => unknown;
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_3747: (arg0: class_63 | null) => void;
        method_1518: () => { method_3730: () => void; method_3744: (arg0: unknown, arg1: unknown) => void };
    };
    // 780 obf: bootstrap._cnc
    field_3142: { method_567: () => void };
    // 780 obf: bootstrap._cju
    method_3169: () => class_2;
};
// 780 obf: bootstrap.gt.b
const field_6558 = 0;
// 780 obf: bootstrap.gt.g
const field_6559 = new CoordGrid();
// 780 obf: bootstrap.gt.x
const field_6560 = CoordFine();
// 780 obf: bootstrap.gt.d
let field_6561 = 0;

// 780 obf: bootstrap.gt.s
let field_6562: class_72 | null = null;

// 780 obf: bootstrap.gt.E
let field_6563: class_39 | null = null;

// 780 obf: bootstrap.gt.q
let field_6564: class_14 | null = null;

// 780 obf: bootstrap.gt.c
let field_6565: class_84 | null = null;

// 780 obf: bootstrap.gt.D
let field_6566: class_122 | null = null;

// 780 obf: bootstrap.gt.m
let field_6567: class_63 | null = null;

// 780 obf: bootstrap.gt.f
let field_6568: class_97 | null = null;

// 780 obf: bootstrap.gt.o
let field_6569: ClientVarDomain | null = null;

// 780 obf: bootstrap.gt.i
let field_6570: unknown = undefined;

// 780 obf: bootstrap.gt.n
const field_6572 = {
    // 780 obf: bootstrap.gt._ji
    ready(): boolean {
        return false;
    }
};

// 780 obf: bootstrap.gt.A
method_5076 = () => {
    if (!field_6557.js5ResourceProvider.method_536(Js5Archive.field_894)) {
        return;
    }
    let var1 = true;
    if (field_6562 === null) {
        const var2 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_4014, 0, Js5FetchPriority.field_574);
        if (var2 === null) {
            var1 = false;
        } else {
            field_6562 = new class_72({
                data: var2
            });
        }
    }
    if (field_6563 === null) {
        const var3 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_2212, 0, Js5FetchPriority.field_574);
        if (var3 === null) {
            var1 = false;
        } else {
            field_6563 = new class_39({
                data: var3
            });
        }
    }
    if (field_6564 === null) {
        const var4 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_2492, 0, Js5FetchPriority.field_574);
        if (var4 === null) {
            var1 = false;
        } else {
            field_6564 = new class_14({
                data: var4
            });
        }
    }
    if (field_6565 === null) {
        const var5 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_4017, 0, Js5FetchPriority.field_574);
        if (var5 === null) {
            var1 = false;
        } else {
            field_6565 = new class_84({
                data: var5
            });
        }
    }
    if (field_6566 === null) {
        const var6 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_4015, 0, Js5FetchPriority.field_574);
        if (var6 === null) {
            var1 = false;
        } else {
            field_6566 = new class_122({
                data: var6
            });
        }
    }
    if (field_6567 === null) {
        const var7 = field_6557.js5ResourceProvider.getFile(Js5Archive.field_894, class_75.field_2214, 0, Js5FetchPriority.field_574);
        if (var7 === null) {
            var1 = false;
        } else {
            field_6567 = new class_63({
                data: var7
            });
        }
    }
    if (var1) {
        field_6568 = new class_97({
            field_1457: field_6557,
            field_4074: field_6564!.method_3813()
        });
        if (field_6557.method_2624()) {
            method_5082((field_6557.method_2625() as { field_1310: { getValue: () => unknown } }).field_1310.getValue());
            field_6557.sceneManager.method_3747(field_6567);
        }
        const var8 = document.getElementById('loadingImage');
        if (var8 !== null) {
            var8.style.display = 'none';
            const var9 = document.getElementById(GameShell.method_457());
            var9!.style.display = 'block';
        }
        field_6557.method_3327(ClientState.field_3075);
    }
};

// 780 obf: bootstrap.gt.z
method_5077 = (): void => {
    let var1 = (
        field_6557.method_1919() as (
            { method_179: () => void } | { method_452: () => number } | { method_1976: (arg0: { method_1689: () => unknown }) => number }
        ) & {
            method_452: () => number;
        }
    ).method_452();
    while (var1 !== -1) {
        method_5081(var1);
        field_6557.field_3094.method_2727(var1);
        var1 = (
            field_6557.method_1919() as (
                | { method_179: () => void }
                | { method_452: () => number }
                | { method_1976: (arg0: { method_1689: () => unknown }) => number }
            ) & {
                method_452: () => number;
            }
        ).method_452();
    }
    field_6557.field_3142.method_567();
};

// 780 obf: bootstrap.gt.F
const method_5081 = (arg0: number) => {
    const var1 = field_6557.field_1427.method_1975(VarDomainType.field_1440, arg0);
    const var2 = var1.method_1689();
    if (var2 === 0) {
        return;
    }
    const var3 = (
        field_6557.method_1919() as (
            { method_179: () => void } | { method_452: () => number } | { method_1976: (arg0: { method_1689: () => unknown }) => number }
        ) & {
            method_1976: (arg0: { method_1689: () => number }) => number;
        }
    ).method_1976(var1);
    if (var2 === 5) {
        (field_6557.method_2625() as { method_1322: (arg0: boolean) => void }).method_1322(var3 !== 0);
    }
    if (var2 === 6) {
        field_6562!.method_3816(var3 === 0);
    }
};

// 780 obf: bootstrap.gt.k
const method_5082 = (arg0: unknown): void => {
    const var1 = field_6557.method_2625();
    let var2: number;
    const selector = arg0;
    if (selector === DrawDistanceOption.field_539) {
        var2 = LODLevel.field_537;
    } else if (selector === DrawDistanceOption.LOW) {
        var2 = LODLevel.HIGH;
    } else if (selector === DrawDistanceOption.field_538) {
        var2 = LODLevel.field_538;
    } else if (selector === DrawDistanceOption.HIGH) {
        var2 = LODLevel.LOW;
    } else if (selector === DrawDistanceOption.field_537) {
        var2 = LODLevel.field_539;
    } else {
        throw new Error('668 ' + arg0);
    }
    (
        var1 as {
            field_1310: {
                setValue: (
                    arg0: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_567: () => void },
                    arg1: unknown,
                    arg2: unknown
                ) => void;
            };
        }
    ).field_1310.setValue(field_6557.field_266, field_6557.field_1689.method_2637(), arg0);
    if (LODConstants.method_2270() === -1 || LODConstants.method_2270() <= var2) {
        LODConstants.method_2269(var2);
    }
    const var3 = field_6557.field_1689.method_2644();
    if ((var3 as { ready: () => unknown }).ready()) {
        (var3 as { method_2373: (arg0: Float64Array<ArrayBuffer>) => void }).method_2373(field_6556);
        const var4 = field_6557.sceneManager.method_1518();
        if (var4 !== null) {
            var4.method_3730();
            (var3 as { method_2367: () => void }).method_2367();
            var4.method_3744(
                (var3 as { method_2365: () => unknown }).method_2365(),
                (var3 as { method_2273: () => unknown }).method_2273()
            );
        }
    }
    (var1 as { method_1323: () => void }).method_1323();
    field_6557.field_3514.method_3176(false);
};

// 780 obf: bootstrap.gt.v
// 780 obf: bootstrap.gt
export class GameStateManager {
    private constructor() {}

    // 780 obf: bootstrap.gt._bzr
    static method_1480(): number {
        return field_6561;
    }

    // 780 obf: bootstrap.gt._bzt
    static getGraphicsDefaults(): class_72 | null {
        return field_6562;
    }

    // 780 obf: bootstrap.gt._bzv
    static method_3629(): class_39 | null {
        return field_6563;
    }

    // 780 obf: bootstrap.gt._bzw
    static method_3405(): class_14 | null {
        return field_6564;
    }

    // 780 obf: bootstrap.gt._bzy
    static method_3225(): class_84 | null {
        return field_6565;
    }

    // 780 obf: bootstrap.gt._caa
    static method_3820(): class_122 | null {
        return field_6566;
    }

    // 780 obf: bootstrap.gt._cab
    static method_3821(): class_63 | null {
        return field_6567;
    }

    // 780 obf: bootstrap.gt._cac
    static method_3361(): class_97 | null {
        return field_6568;
    }

    // 780 obf: bootstrap.gt._cae
    static method_3232(): ClientVarDomain | null {
        return field_6569;
    }

    // 780 obf: bootstrap.gt._caf
    static method_3404(): unknown {
        return field_6570;
    }

    // 780 obf: bootstrap.gt._cah
    static method_3402(): void {
        field_6570 = undefined;
    }

    // 780 obf: bootstrap.gt._caj
    static method_3403(): void {
        if (field_6570 === undefined) {
            field_6570 = new class_102();
        }
    }

    // 780 obf: bootstrap.gt._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ib
        field_1427: { method_452: () => void; method_1975: (arg0: unknown, arg1: number) => { method_1689: () => number } };

        // 780 obf: bootstrap._pz
        method_1919: () =>
            { method_179: () => void } | { method_452: () => number } | { method_1976: (arg0: { method_1689: () => unknown }) => number };

        // 780 obf: bootstrap._cke
        method_2624: () => unknown;
        // 780 obf: bootstrap._cko
        field_2980: { method_179: () => void };
        // 780 obf: bootstrap._cor
        field_3876: Js5Preloader;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;

        // 780 obf: bootstrap._cqc
        method_3819: (arg0: string) => void;
        // 780 obf: bootstrap._bk
        field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_567: () => void };

        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._cmj
        field_3514: typeof ClientWatch;

        // 780 obf: bootstrap._cjq
        method_1523: () => unknown;
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;

        // 780 obf: bootstrap._cjo
        method_3327: (arg0: number) => void;
        // 780 obf: bootstrap._ckq
        field_3047: typeof MiniMenu;
        // 780 obf: bootstrap._clm
        field_2013: { method_567: () => void; method_2633: () => { method_1558: (arg0: unknown) => void } };
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._cia
        field_3755: typeof LoginManager;
        // 780 obf: bootstrap._cld
        field_3529: typeof AccountCreationManager;
        // 780 obf: bootstrap._ob
        field_3124: typeof ScriptRunner;
        // 780 obf: bootstrap._cob
        field_3121: typeof MapOverlayManager;
        // 780 obf: bootstrap._cmc
        field_3137: typeof RelationshipManager;
        // 780 obf: bootstrap._cjs
        field_4078: { method_567: () => void };

        // 780 obf: bootstrap._cjx
        method_2625: () => unknown;
        // 780 obf: bootstrap._ckk
        sceneManager: {
            method_3747: (arg0: class_63 | null) => void;
            method_1518: () => { method_3730: () => void; method_3744: (arg0: unknown, arg1: unknown) => void };
        };
        // 780 obf: bootstrap._cnc
        field_3142: typeof DelayedStateChange;
        // 780 obf: bootstrap._cju
        method_3169: () => class_2;
    }): void {
        field_6557 = arg0;
    }

    // 780 obf: bootstrap.gt._can
    static method_1549(arg0: unknown, arg1: number): void {
        const var1 = field_6568!.method_3407();
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = new PlayerStat({
                field_4076: field_6564!.method_3406(var2),
                field_4077: false
            });
            var1[var2] = var3;
        }
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3076) {
            field_6569 = (
                ClientVarDomain as ((arg0: {
                    field_1457: {
                        // 780 obf: bootstrap._ib
                        field_1427: { method_452: () => void; method_1975: (arg0: unknown, arg1: number) => { method_1689: () => number } };

                        // 780 obf: bootstrap._pz
                        method_1919: () =>
                            | { method_179: () => void }
                            | { method_452: () => number }
                            | { method_1976: (arg0: { method_1689: () => unknown }) => number };

                        // 780 obf: bootstrap._cke
                        method_2624: () => unknown;
                        // 780 obf: bootstrap._cko
                        field_2980: { method_179: () => void };
                        // 780 obf: bootstrap._cor
                        field_3876: { method_3818: (arg0: number) => void; method_452: () => void; method_1474: () => void };
                        // 780 obf: bootstrap._bo
                        js5ResourceProvider: typeof Js5ResourceProvider;

                        // 780 obf: bootstrap._cqc
                        method_3819: (arg0: string) => void;
                        // 780 obf: bootstrap._bk
                        field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown; method_567: () => void };

                        // 780 obf: bootstrap._cjm
                        getMainState: () => number;
                        // 780 obf: bootstrap._cmj
                        field_3514: { method_3183: () => void; method_567: () => void; method_3176: (arg0: boolean) => void };

                        // 780 obf: bootstrap._cjq
                        method_1523: () => unknown;
                        // 780 obf: bootstrap._cnh
                        field_1689: {
                            method_2644: () => unknown;
                            method_567: (arg0: number) => void;
                            method_2637: () => unknown;
                            method_2638: () => unknown;
                            method_2640: () => unknown;
                        };

                        // 780 obf: bootstrap._cjo
                        method_3327: (arg0: number) => void;
                        // 780 obf: bootstrap._ckq
                        field_3047: { isOpen: () => unknown; method_179: () => void; method_567: () => void };
                        // 780 obf: bootstrap._clm
                        field_2013: { method_567: () => void; method_2633: () => { method_1558: (arg0: unknown) => void } };
                        // 780 obf: bootstrap._cku
                        field_3094: { method_567: (arg0: number) => void; method_2727: (arg0: number) => void };
                        // 780 obf: bootstrap._cia
                        field_3755: { method_567: () => void };
                        // 780 obf: bootstrap._cld
                        field_3529: { method_567: () => void };
                        // 780 obf: bootstrap._ob
                        field_3124: { method_567: () => void };
                        // 780 obf: bootstrap._cob
                        field_3121: { method_567: () => void };
                        // 780 obf: bootstrap._cmc
                        field_3137: { method_567: () => void };
                        // 780 obf: bootstrap._cjs
                        field_4078: { method_567: () => void };

                        // 780 obf: bootstrap._cjx
                        method_2625: () => unknown;
                        // 780 obf: bootstrap._ckk
                        sceneManager: {
                            method_3747: (arg0: class_63 | null) => void;
                            method_1518: () => { method_3730: () => void; method_3744: (arg0: unknown, arg1: unknown) => void };
                        };
                        // 780 obf: bootstrap._cnc
                        field_3142: { method_567: () => void };
                        // 780 obf: bootstrap._cju
                        method_3169: () => class_2;
                    };
                    field_1427: { method_452: () => void; method_1975: (arg0: unknown, arg1: number) => { method_1689: () => number } };
                }) => ClientVarDomain) &
                    typeof ClientVarDomain
            )({
                field_1457: field_6557,
                field_1427: field_6557.field_1427
            });
        }
        if (arg1 === ClientState.field_3080 || arg1 === ClientState.field_3081) {
            field_6569!.method_3714();
        }
        (
            field_6557.method_1919() as (
                | { method_179: () => void }
                | { method_452: () => number }
                | { method_1976: (arg0: { method_1689: () => unknown }) => number }
            ) & {
                method_179: () => void;
            }
        ).method_179();
        if (field_6557.method_2624()) {
            field_6557.field_2980.method_179();
        }
        class_112.method_3817();
        let var4 = 0;
        if (arg1 === ClientState.LOGINSCREEN || arg1 === ClientState.field_3076 || arg1 === ClientState.field_3077) {
            var4 = 50;
        } else if (arg1 === ClientState.field_3078) {
            var4 = 0;
        }

        field_6557.field_3876.method_3818(var4);
        if (field_6569 !== null) {
            field_6569.method_3715();
        }
    }

    // 780 obf: bootstrap.gt._rn
    static method_567(): void {
        let var1: unknown;

        field_6557.js5ResourceProvider.method_452();
        field_6557.field_3876.method_452();
        if (field_6557.js5ResourceProvider.method_533() > 3) {
            if (window.location.protocol !== 'https:') {
                window.parent.location.href = 'https:' + window.parent.location.href.substring(window.parent.location.protocol.length);
            } else {
                field_6557.method_3819('js5connect');
            }
            GameShell.method_455();
            return;
        }
        const var2 = field_6557.field_266.getCanvasWidth();
        const var3 = field_6557.field_266.getCanvasHeight();
        field_6557.field_266.method_567();
        const var4 = field_6557.field_266.getCanvasWidth();
        const var5 = field_6557.field_266.getCanvasHeight();
        if (field_6557.getMainState() === ClientState.field_3078 && (var4 !== var2 || var5 !== var3)) {
            field_6557.field_3514.method_3183();
        }
        field_6557.field_1427.method_452();
        if (field_6557.method_1523() !== undefined) {
            const var6 = (field_6557.method_1523() as { method_1481: () => unknown }).method_1481();
            if (var6 !== undefined) {
                (var6 as typeof var6 & { method_2308: (arg0: CoordFine) => void }).method_2308(field_6560);
            }
        }
        var1 = field_6557.method_2624() ? (var1 = field_6557.field_1689.method_2644()) : field_6572;
        (
            SoundSystem.method_452 as ((arg0: typeof var1, arg1: typeof field_6560) => ReturnType<typeof SoundSystem.method_452>) &
                typeof SoundSystem.method_452
        )(var1, field_6560);
        if (field_6557.getMainState() === ClientState.STARTUP) {
            method_5076();
        } else if (field_6557.getMainState() === ClientState.field_3075) {
            field_6557.method_3327(ClientState.LOGINSCREEN);
        } else {
            if (!field_6557.field_3047.isOpen()) {
                field_6557.field_3047.method_179();
            }
            field_6557.field_2013.method_567();
            method_5077();
            field_6569!.method_452();
            if (field_6557.method_2624()) {
                field_6557.field_1689.method_567(field_6561);
            }
            field_6557.field_3094.method_567(field_6561);
            field_6557.field_3047.method_567();
            field_6557.field_3755.method_567();
            field_6557.field_3529.method_567();
            field_6557.field_3124.method_567();
            field_6557.field_3514.method_567();
            if (field_6557.method_2624()) {
                field_6557.field_3121.method_567();
                method_5078();
                method_5079();
                method_5080();
            }
            Mouse.method_401();
            field_6557.field_3137.method_567();
            if (field_6557.field_4078 !== undefined) {
                field_6557.field_4078.method_567();
            }
            if (field_6557.getMainState() === ClientState.LOGINSCREEN) {
                if (field_6561 % 1500 === 0) {
                    class_112.method_3817();
                }
            }
            if (field_6566 !== undefined) {
                if (field_6557.getMainState() === ClientState.LOGINSCREEN || field_6557.getMainState() === ClientState.field_3076 || field_6557.getMainState() === ClientState.field_3077) {
                    const var7 = field_6566!.method_3583();
                    SoundSystem.method_1378(var7, true);
                }
            }
        }

        if (field_6557.getMainState() !== ClientState.field_3078) {
            GameShell.method_463(true);
        }
        if (ShaderManager.isShaderDeferred() || ShaderManager.isPreloadingShaders()) {
            GameShell.method_463(false);
        }
        if (field_6557.getMainState() === ClientState.field_3078) {
            DeferredActionQueue.method_452();
        }
        field_6561++;
    }

    // 780 obf: bootstrap.gt._caw
    static readonly method_3184: (arg0: unknown) => void = method_5082;
}

// 780 obf: bootstrap.gt.j
const field_6573 = quat4.create();
// 780 obf: bootstrap.gt.p
const field_6574 = quat4.create();
// 780 obf: bootstrap.gt.e
field_6556 = new Float64Array(3);

// 780 obf: bootstrap.gt.y
const method_5083 = (arg0: unknown): void => {
    const var1 = field_6557.method_2625();
    (var1 as { field_1329: { setValue: (arg0: unknown) => void } }).field_1329.setValue(arg0);
    Js5Archive.method_430(arg0);
    field_6557.js5ResourceProvider.method_510();
    (var1 as { method_1323: () => void }).method_1323();
    field_6557.field_3514.method_3176(false);
    field_6557.field_3876.method_1474();
};

// 780 obf: bootstrap.gt.G
method_5078 = (): void => {
    const var1 = field_6557.method_2625();
    if (field_6557.field_1689.method_2638()) {
        const var2 = field_6557.field_1689.method_2640();
        (var2 as { method_1311: (arg0: Float32Array<ArrayBuffer>) => void }).method_1311(field_6573);
        quat4.method_959(field_6573);
        let var3 = 300;
        if (Keyboard.method_388()) {
            var3 = 1e4;
        }
        if (Keyboard.isKeyHeld(33)) {
            field_6556[0] = 0;
            field_6556[1] = 0;
            field_6556[2] = var3;
            quat4.method_38(field_6573, field_6556);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        } else if (Keyboard.isKeyHeld(49)) {
            field_6556[0] = 0;
            field_6556[1] = 0;
            field_6556[2] = -var3;
            quat4.method_38(field_6573, field_6556);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        } else if (Keyboard.isKeyHeld(48)) {
            field_6556[0] = -var3;
            field_6556[1] = 0;
            field_6556[2] = 0;
            quat4.method_38(field_6573, field_6556);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        } else if (Keyboard.isKeyHeld(50)) {
            field_6556[0] = var3;
            field_6556[1] = 0;
            field_6556[2] = 0;
            quat4.method_38(field_6573, field_6556);
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        } else if (Keyboard.isKeyHeld(32)) {
            field_6556[0] = 0;
            field_6556[1] = var3;
            field_6556[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        } else if (Keyboard.isKeyHeld(64)) {
            field_6556[0] = 0;
            field_6556[1] = -var3;
            field_6556[2] = 0;
            (var2 as { translate: (arg0: Float64Array<ArrayBuffer>) => void }).translate(field_6556);
        }
    }
};

// 780 obf: bootstrap.gt.t
method_5079 = (): void => {
    if (field_6557.field_1689.method_2638()) {
        if (Mouse.method_397(Mouse.field_660)) {
            const var1 = field_6557.field_1689.method_2640();
            (var1 as { method_1311: (arg0: Float32Array<ArrayBuffer>) => void }).method_1311(field_6573);
            const var2 = Mouse.method_402();
            field_6556[0] = 1;
            field_6556[1] = 0;
            field_6556[2] = 0;
            quat4.method_957(field_6556, -var2.y / 100, field_6574);
            quat4.method_24(field_6574, field_6573, field_6573);
            field_6556[0] = 0;
            field_6556[1] = 1;
            field_6556[2] = 0;
            quat4.method_38(field_6573, field_6556);
            quat4.method_957(field_6556, -var2.x / 100, field_6574);
            quat4.method_24(field_6574, field_6573, field_6573);
            quat4.normalize(field_6573);
            (var1 as { setOrientation: (arg0: Float32Array<ArrayBuffer>) => void }).setOrientation(field_6573);
        }
    }
};
// 780 obf: bootstrap.gt.h
let field_6575 = -1;

// 780 obf: bootstrap.gt.C
method_5080 = (): void => {
    const var1 = class_120.method_449();
    if (field_6557.field_1689.method_2638()) {
        const var2 = field_6557.field_1689.method_2640() as {
            // 780 obf: bootstrap._thg
            method_1311: (arg0: Float32Array) => void;

            // 780 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 780 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._kha
            method_1307: (arg0: Float64Array) => void;

            // 780 obf: bootstrap._exw
            method_2329: (arg0: Float32Array) => void;

            // 780 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        var2.method_1311(field_6573);
        quat4.method_959(field_6573);
        let var3 = 50;
        if (class_120.method_451(class_120.field_685)) {
            var3 = 10;
        }
        if (class_120.method_451(class_120.field_686)) {
            var3 = 200;
        }
        const var4 = class_120.method_450(class_120.field_675);
        const var5 = class_120.method_450(class_120.field_676);
        if (var4 > var1 || var4 < -var1 || var5 > var1 || var5 < -var1) {
            field_6556[0] = 0;
            field_6556[1] = 0;
            field_6556[2] = -var5 * var3;
            quat4.method_38(field_6573, field_6556);
            var2.translate(field_6556);
            field_6556[0] = var4 * var3;
            field_6556[1] = 0;
            field_6556[2] = 0;
            quat4.method_38(field_6573, field_6556);
            var2.translate(field_6556);
        }
        if (class_120.method_451(class_120.field_683)) {
            field_6556[0] = 0;
            field_6556[1] = var3;
            field_6556[2] = 0;
            var2.translate(field_6556);
        }
        if (class_120.method_451(class_120.field_684)) {
            field_6556[0] = 0;
            field_6556[1] = -var3;
            field_6556[2] = 0;
            var2.translate(field_6556);
        }
        const var6 = class_120.method_450(class_120.field_677);
        const var7 = class_120.method_450(class_120.field_678);
        if (var6 > var1 || var6 < -var1 || var7 > var1 || var7 < -var1) {
            var2.method_1311(field_6573);
            field_6556[0] = 1;
            field_6556[1] = 0;
            field_6556[2] = 0;
            quat4.method_957(field_6556, -var7 / 100, field_6574);
            quat4.method_24(field_6574, field_6573, field_6573);
            field_6556[0] = 0;
            field_6556[1] = 1;
            field_6556[2] = 0;
            quat4.method_38(field_6573, field_6556);
            quat4.method_957(field_6556, -var6 / 100, field_6574);
            quat4.method_24(field_6574, field_6573, field_6573);
            var2.setOrientation(field_6573);
        }
    } else {
        const var8 = field_6557.field_1689.method_2644() as {
            // 780 obf: bootstrap._thg
            method_1311: (arg0: Float32Array) => void;

            // 780 obf: bootstrap.translate
            translate: (arg0: Float64Array) => void;

            // 780 obf: bootstrap.setOrientation
            setOrientation: (arg0: Float32Array) => void;

            // 780 obf: bootstrap._kha
            method_1307: (arg0: Float64Array) => void;

            // 780 obf: bootstrap._exw
            method_2329: (arg0: Float32Array) => void;

            // 780 obf: bootstrap.rotate
            rotate: (arg0: Float32Array) => void;
        };
        const var9 = class_120.method_450(class_120.field_675);
        const var10 = class_120.method_450(class_120.field_676);
        if (var9 > var1 || var9 < -var1 || var10 > var1 || var10 < -var1) {
            if (field_6575 < field_6561 - 10) {
                const var11 = (field_6557.method_1523() as { method_1481: () => unknown }).method_1481();
                if (var11 !== undefined) {
                    (var11 as typeof var11 & { method_2660: (arg0: CoordGrid, arg1: boolean) => void }).method_2660(field_6559, false);
                    const var12 = (var11 as typeof var11 & { method_3027: () => unknown }).method_3027();
                    const var13 = 2;
                    var8.method_1307(field_6556);
                    let var14: number | undefined;
                    let var15: number | undefined;
                    if (var10 < -var1) {
                        var14 = Math.round(field_6559.x - field_6556[0] * var13);
                        var15 = Math.round(field_6559.field_954 - field_6556[2] * var13);
                    } else if (var10 > var1) {
                        var14 = Math.round(field_6559.x + field_6556[0] * var13);
                        var15 = Math.round(field_6559.field_954 + field_6556[2] * var13);
                    }

                    const var16 = (
                        MiniMenuActionsThreeDView.method_2800 as ((
                            arg0: typeof var14,
                            arg1: typeof var15,
                            arg2: number
                        ) => ReturnType<typeof MiniMenuActionsThreeDView.method_2800>) &
                            typeof MiniMenuActionsThreeDView.method_2800
                    )(var14, var15, 0);
                    field_6557.field_2013.method_2633().method_1558(var16);
                    field_6575 = field_6561;
                }
            }
        }
        const var17 = class_120.method_450(class_120.field_677);
        const var18 = class_120.method_450(class_120.field_678);
        if (var17 > var1 || var17 < -var1 || var18 > var1 || var18 < -var1) {
            field_6556[0] = 1;
            field_6556[1] = 0;
            field_6556[2] = 0;
            var8.method_2329(field_6573);
            quat4.method_38(field_6573, field_6556);
            quat4.method_957(field_6556, -var18 / 50, field_6573);
            var8.rotate(field_6573);
            field_6556[0] = 0;
            field_6556[1] = 1;
            field_6556[2] = 0;
            quat4.method_957(field_6556, var17 / 50, field_6573);
            quat4.normalize(field_6573);
            var8.rotate(field_6573);
        }
    }
};
