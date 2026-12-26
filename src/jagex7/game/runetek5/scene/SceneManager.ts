import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../assetbuilder/AssetBuilder2';
import type { ClientOptions } from '../clientoptions/ClientOptions';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LinkedList } from '../../../datastructure/LinkedList';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { FileSystemFileAPI } from '../../../hal/file/FileSystemFileAPI';
import { WebSQLFileAPI } from '../../../hal/file/WebSQLFileAPI';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { DiskCache } from '../../../js5/caching/DiskCache';
import { Js5Archive } from '../config/Js5Archive';
import { BuildMode } from './BuildMode';
import { World } from './World';
import { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import { WorldMapAreas } from './worldmap/WorldMapAreas';

// 854 obf: bootstrap.bbb.s
let method_5280: (arg0: number) => void;
// 854 obf: bootstrap.bbb.I
let method_5281: () => void;
// 854 obf: bootstrap.bbb.b
let method_5282: (arg0?: unknown) => void;
// 854 obf: bootstrap.bbb.j
let method_5283: (arg0?: unknown) => void;
// 854 obf: bootstrap.bbb.d
let method_5284: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 854 obf: bootstrap.bbb.g
let method_5285: (arg0: number) => void;
// 854 obf: bootstrap.bbb.r
let method_5286: (arg0?: unknown) => void;
// 854 obf: bootstrap.bbb.q
let method_5287: (arg0?: unknown) => void;

// Candidate method: _ira = destroyWorlds
// Candidate method: _irc = destroyWorldMapWorlds
// Candidate method: _irp = createWorldFromWorldArea
// Candidate method: _iru = rebuildRegion
// Candidate method: _isb = setActiveWorldByAreaID
// Candidate method: _isc = setActiveWorldByCoord

// 854 obf: bootstrap.bbb.K
const field_6807 = new Float32Array(3);

// 854 obf: bootstrap.bbb.O
let field_6808: typeof Js5ResourceProvider;
// 854 obf: bootstrap.bbb.P
let field_6809: typeof RT7Core;
// 854 obf: bootstrap.bbb.B
let field_6810: typeof ConfigProvider;
// 854 obf: bootstrap.bbb.i
let field_6811: typeof AssetBuilder;
// 854 obf: bootstrap.bbb.e
let field_6812: AssetBuilder2;
// 854 obf: bootstrap.bbb.G
let field_6813: number;
// 854 obf: bootstrap.bbb.L
let field_6814: ClientOptions;

// 854 obf: bootstrap.bbb.C
let field_6815: unknown = undefined;

// 854 obf: bootstrap.bbb.A
let field_6816 = new Array<{
    // 854 obf: bootstrap._jl
    method_302: () => void;

    // 854 obf: bootstrap._vfx
    method_2200: () => unknown;

    // 854 obf: bootstrap._vfg
    method_1498: () => unknown;

    // 854 obf: bootstrap._rz
    method_291: () => void;

    // 854 obf: bootstrap._jg
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 854 obf: bootstrap._ise
    method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 854 obf: bootstrap.bbb.k
let field_6817 = -1;
// 854 obf: bootstrap.bbb.c
let field_6818: number | undefined = undefined;
// 854 obf: bootstrap.bbb.J
let field_6819: number | undefined = undefined;
// 854 obf: bootstrap.bbb.D
let field_6820: ReturnType<NonNullable<typeof DiskCache>>;

// 854 obf: bootstrap.bbb.N
// 854 obf: bootstrap.bbb
export class SceneManager {
    private constructor() {}

    // 854 obf: bootstrap.bbb._cld
    static method_1704(): { field_1424: { method_1346: () => unknown } } {
        return field_6814;
    }

    // 854 obf: bootstrap.bbb._iqz
    static method_2987(arg0: unknown): void {
        field_6815 = arg0;
    }

    // 854 obf: bootstrap.bbb._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: typeof RT7Core,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6808 = arg0;
        field_6809 = arg1;
        field_6810 = arg2;
        field_6811 = arg3;
        field_6812 = arg4;
        field_6813 = arg5;
        field_6814 = arg6;
        (WorldMapAreas.method_1 as ((arg0: typeof field_6808) => void) & typeof WorldMapAreas.method_1)(field_6808);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = new FileSystemFileAPI(field_6808.method_1227() + '-scenecache', GameShell.method_1219().method_1184());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_6808.method_1227() + '-scenecache', GameShell.method_1219().method_1184());
        } else {
            throw new Error('1288 ');
        }

        field_6820 = DiskCache(
            var1 as
                | {
                      method_1023: () => void;
                      method_1021: () => unknown;
                      method_1022: () => void;
                      ready: () => unknown;
                      writeFile: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: unknown,
                          arg3: (arg0: unknown) => void,
                          arg4: (arg0: unknown, arg1?: unknown) => void
                      ) => void;
                      readFile: (
                          arg0: unknown,
                          arg1: (arg0: unknown, arg1: unknown) => void,
                          arg2: (arg0: unknown, arg1?: unknown) => void
                      ) => void;
                      deleteFile: (arg0: unknown, arg1: (arg0: unknown) => void, arg2: (arg0: unknown) => void) => void;
                      method_64: (arg0: () => void, arg1: unknown) => void;
                      method_1024: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 854 obf: bootstrap.bbb._ira
    static method_3420(): void {
        for (let var1 = 0; var1 < field_6816.length; var1++) {
            field_6816[var1].method_302();
        }
        field_6816 = new Array<{
            // 854 obf: bootstrap._jl
            method_302: () => void;

            // 854 obf: bootstrap._vfx
            method_2200: () => unknown;

            // 854 obf: bootstrap._vfg
            method_1498: () => unknown;

            // 854 obf: bootstrap._rz
            method_291: () => void;

            // 854 obf: bootstrap._jg
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 854 obf: bootstrap._ise
            method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6817 = -1;
        field_6818 = undefined;
    }

    // 854 obf: bootstrap.bbb._irc
    static method_2514: () => void;

    // 854 obf: bootstrap.bbb._ird
    static method_2511: () => void;

    // 854 obf: bootstrap.bbb._irf
    static method_2512: () => void;

    // 854 obf: bootstrap.bbb._irg
    static method_2517: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 854 obf: bootstrap.bbb._irn
    static method_3973: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 854 obf: bootstrap.bbb._irp
    static method_2518: (
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 854 obf: bootstrap.bbb._iru
    static method_3456: (
        arg0: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6?: boolean
    ) => boolean;

    // 854 obf: bootstrap.bbb._irw
    static method_2513: () => {
        method_302: () => void;
        method_2200: () => unknown;
        method_1498: () => unknown;
        method_291: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 854 obf: bootstrap.bbb._irx
    static method_2308: () => {
        // 854 obf: bootstrap._jl
        method_302: () => void;

        // 854 obf: bootstrap._vfx
        method_2200: () => unknown;

        // 854 obf: bootstrap._vfg
        method_1498: () => unknown;

        // 854 obf: bootstrap._rz
        method_291: () => void;

        // 854 obf: bootstrap._jg
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 854 obf: bootstrap._ise
        method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 854 obf: bootstrap.bbb._irz
    static method_3974: (arg0: number) => void;

    // 854 obf: bootstrap.bbb._isb
    static method_2515: (arg0: unknown, arg1?: boolean) => boolean;

    // 854 obf: bootstrap.bbb._isc
    static method_2516: (arg0: unknown, arg1?: boolean) => boolean;

    // 854 obf: bootstrap.bbb._rz
    static method_291: () => undefined;

    // 854 obf: bootstrap.bbb._jg
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 854 obf: bootstrap.bbb._ise
    static method_2164: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
        },
        arg3: unknown
    ) => number;

    // 854 obf: bootstrap.bbb.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap.x
            x: number;
            // 854 obf: bootstrap._bni
            field_948: number;
        }
    ) => number;

    // 854 obf: bootstrap.bbb._isf
    static method_1809: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 854 obf: bootstrap.bbb._isi
    static method_1807: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 854 obf: bootstrap.bbb._isk
    static method_1808: (arg0: number) => void;
}
// 854 obf: bootstrap.bbb.H
const method_5288 = SceneManager.method_3420;

// 854 obf: bootstrap.bbb._irc
SceneManager.method_2514 = (): void => {
    for (let var1 = 0; var1 < field_6816.length; var1++) {
        if (field_6816[var1].method_2200()) {
            field_6816[var1].method_302();
            field_6816.splice(var1, 1);
            if (field_6817 >= var1) {
                field_6817--;
            }
            if (field_6818 !== undefined && field_6818 >= var1) {
                field_6818--;
            }
            var1--;
        }
    }
};

// 854 obf: bootstrap.bbb._ird
SceneManager.method_2511 = (): void => {
    field_6818 = field_6817;
};

// 854 obf: bootstrap.bbb._irf
SceneManager.method_2512 = (): void => {
    field_6817 = field_6818!;
    field_6818 = undefined;
};

// 854 obf: bootstrap.bbb._irg
SceneManager.method_2517 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.getAreaByID(arg0);
    if (var1 === undefined) {
        throw new Error('1289 ' + arg0 + '1289 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_5288();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2507();
    }
    const var3 = field_6816.length;
    (field_6816[var3] as
        | {
              // 854 obf: bootstrap._jl
              method_302: () => void;

              // 854 obf: bootstrap._vfx
              method_2200: () => unknown;

              // 854 obf: bootstrap._vfg
              method_1498: () => unknown;

              // 854 obf: bootstrap._rz
              method_291: () => void;

              // 854 obf: bootstrap._jg
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 854 obf: bootstrap._ise
              method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_261: field_6809,
        js5ResourceProvider: field_6808,
        field_1662: field_6810,
        field_1679: field_6811,
        field_2677: var1,
        field_2680: var2,
        field_732: arg1,
        field_2678: BuildMode.field_501,
        field_2681: field_6815,
        field_4130: arg3
    });
    method_5280(var3);
    return true;
};

// 854 obf: bootstrap.bbb._irn
SceneManager.method_3973 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_2510(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('1290 ' + arg0 + '1290 ');
    }
    if (arg2) {
        method_5288();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2507();
    }
    const var3 = field_6816.length;
    (field_6816[var3] as
        | {
              // 854 obf: bootstrap._jl
              method_302: () => void;

              // 854 obf: bootstrap._vfx
              method_2200: () => unknown;

              // 854 obf: bootstrap._vfg
              method_1498: () => unknown;

              // 854 obf: bootstrap._rz
              method_291: () => void;

              // 854 obf: bootstrap._jg
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 854 obf: bootstrap._ise
              method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_261: field_6809,
        js5ResourceProvider: field_6808,
        field_1662: field_6810,
        field_1679: field_6811,
        field_2679: field_6812,
        field_2677: var1,
        field_2680: var2,
        field_732: arg1,
        field_2678: BuildMode.field_501,
        field_2681: field_6815,
        field_4130: arg3
    });
    method_5280(var3);
    return true;
};

// 854 obf: bootstrap.bbb._irp
SceneManager.method_2518 = (
    arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    },
    arg1: unknown,
    arg2?: boolean,
    arg3?: boolean
): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    let var1 = (
        WorldMapAreas.getAreaByCoord as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) &
            typeof WorldMapAreas.getAreaByCoord
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_3174: arg0.x,
            field_3175: arg0.field_948,
            field_3176: MapConstants.field_993 * 2
        });
    }
    if (arg2) {
        method_5288();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2507();
    }
    const var3 = field_6816.length;
    (field_6816[var3] as
        | {
              // 854 obf: bootstrap._jl
              method_302: () => void;

              // 854 obf: bootstrap._vfx
              method_2200: () => unknown;

              // 854 obf: bootstrap._vfg
              method_1498: () => unknown;

              // 854 obf: bootstrap._rz
              method_291: () => void;

              // 854 obf: bootstrap._jg
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 854 obf: bootstrap._ise
              method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_261: field_6809,
        js5ResourceProvider: field_6808,
        field_1662: field_6810,
        field_1679: field_6811,
        field_2679: field_6812,
        field_2677: var1,
        field_2680: var2,
        field_732: arg1,
        field_2678: BuildMode.field_501,
        field_2681: field_6815,
        field_4130: arg3
    });
    method_5280(var3);
    return true;
};
// 854 obf: bootstrap.bbb.y
const method_5289 = SceneManager.method_2518;

// 854 obf: bootstrap.bbb._iru
SceneManager.method_3456 = (
    arg0: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    },
    arg1: number,
    arg2: number,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6?: boolean
): boolean => {
    if (arg6 === undefined) {
        arg6 = true;
    }
    const var1 = new WorldMapAreaMetadata({
        field_3174: arg0.x + (arg1 * MapConstants.field_981) / 2,
        field_3175: arg0.field_948 + (arg2 * MapConstants.field_981) / 2,
        field_3176: Math.max(arg1, arg2) * MapConstants.field_981
    });
    if (arg6) {
        method_5288();
    }
    const var2 = field_6816.length;
    (field_6816[var2] as
        | {
              // 854 obf: bootstrap._jl
              method_302: () => void;

              // 854 obf: bootstrap._vfx
              method_2200: () => unknown;

              // 854 obf: bootstrap._vfg
              method_1498: () => unknown;

              // 854 obf: bootstrap._rz
              method_291: () => void;

              // 854 obf: bootstrap._jg
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 854 obf: bootstrap._ise
              method_2164: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_261: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1662: unknown;
            field_1679: unknown;
            field_2679: unknown;
            field_2677: WorldMapAreaMetadata;
            field_2680: unknown;
            field_732: unknown;
            field_2678: unknown;
            field_2681: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_261: field_6809,
        js5ResourceProvider: field_6808,
        field_1662: field_6810,
        field_1679: field_6811,
        field_2679: field_6812,
        field_2677: var1,
        field_2680: arg3,
        field_732: arg4,
        field_2678: arg5,
        field_2681: field_6815
    });
    method_5280(var2);
    return true;
};

// 854 obf: bootstrap.bbb._irw
SceneManager.method_2513 = () => {
    return field_6816;
};

// 854 obf: bootstrap.bbb._irx
SceneManager.method_2308 = () => {
    if (field_6817 === -1) {
        return null;
    } else {
        return field_6816[field_6817];
    }
};

// 854 obf: bootstrap.bbb._irz
SceneManager.method_3974 = (arg0: number): void => {
    field_6817 = arg0;
};
// 854 obf: bootstrap.bbb.s
method_5280 = SceneManager.method_3974;

// 854 obf: bootstrap.bbb._isb
SceneManager.method_2515 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6816.length; var1++) {
        if ((field_6816[var1].method_1498() as { method_2500: () => unknown }).method_2500() === arg0) {
            if (arg1 === false || field_6816[var1].method_2200()) {
                method_5280(var1);
                return true;
            }
        }
    }
    return false;
};

// 854 obf: bootstrap.bbb._isc
SceneManager.method_2516 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6816.length; var1++) {
        if ((field_6816[var1].method_1498() as { method_2508: (arg0: unknown) => unknown }).method_2508(arg0)) {
            if (arg1 === false || field_6816[var1].method_2200()) {
                method_5280(var1);
                return true;
            }
        }
    }
    return false;
};

// 854 obf: bootstrap.bbb._rz
Object.defineProperty(SceneManager, 'method_291', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_5281();
        if (field_6817 === -1) {
            return;
        }
        field_6816[field_6817].method_291();
    }
});

// 854 obf: bootstrap.bbb._jg
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6817 === -1) {
        return 0;
    }
    return field_6816[field_6817].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 854 obf: bootstrap.bbb._ise
SceneManager.method_2164 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    },
    arg3: unknown
): number => {
    if (field_6819 === undefined || (field_6819 as number | typeof arg2) !== arg2) {
        if (field_6817 === -1) {
            method_5289(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.getAreaByCoord as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.getAreaByCoord
            )(arg2);
            if (var1 !== field_6816[field_6817].method_1498()) {
                method_5289(arg2, arg3);
            }
        }
        if (field_6817 === -1) {
            return 0;
        }
        (field_6819 as
            | number
            | {
                  // 854 obf: bootstrap.x
                  x: number;
                  // 854 obf: bootstrap._bni
                  field_948: number;
              }
            | undefined) = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 854 obf: bootstrap.bbb.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap.x
        x: number;
        // 854 obf: bootstrap._bni
        field_948: number;
    }
): number => {
    if (field_6817 === -1) {
        return 0;
    }
    field_6807[0] = arg2.x * MapConstants.field_982;
    field_6807[1] = 0;
    field_6807[2] = arg2.field_948 * MapConstants.field_982;
    return field_6816[field_6817].method_2164(arg0, arg1, field_6807);
};
// 854 obf: bootstrap.bbb.F
const field_6822 = false;
// 854 obf: bootstrap.bbb.u
const field_6823 = false;
// 854 obf: bootstrap.bbb.n
const field_6824 = 2;
// 854 obf: bootstrap.bbb.E
const field_6825 = [
    Js5Archive.field_660,
    Js5Archive.field_654,
    Js5Archive.field_655,
    Js5Archive.field_670,
    Js5Archive.field_673,
    Js5Archive.field_671
];
// 854 obf: bootstrap.bbb.M
const field_6826 = 9 + field_6825.length * 8;
// 854 obf: bootstrap.bbb.v
const field_6827 = Packet(field_6826);
// 854 obf: bootstrap.bbb.R
let field_6828 = false;
// 854 obf: bootstrap.bbb.z
let field_6829: ({ name: number; field_1099: Date; size: number } | undefined)[] | undefined = undefined;
// 854 obf: bootstrap.bbb.t
const field_6830 = new LinkedList();
// 854 obf: bootstrap.bbb.o
let field_6831 = 0;
// 854 obf: bootstrap.bbb.a
let field_6832 = 0;
// 854 obf: bootstrap.bbb.h
const field_6833 = 1e3;

// 854 obf: bootstrap.bbb.I
method_5281 = () => {
    if (field_6828) {
        const var1 = Date.now();
        if (var1 - field_6832 > field_6833) {
            method_5290();
            field_6832 = var1;
        }
        return;
    }
    if (!field_6820.ready()) {
        return;
    }
    if (field_6829 === undefined) {
        field_6820.method_1024(method_5291, method_5292);
        (field_6829 as
            | ({ name: number; field_1099: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_1099: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 854 obf: bootstrap.bbb.x
const method_5290 = (): void => {
    if (field_6831 > Js5Archive.requiredDiskCacheSize) {
        const var1 = field_6830.method_519();
        (field_6830.unlink as ((arg0: typeof var1) => void) & typeof field_6830.unlink)(var1);
        field_6829![(var1 as { name: number }).name] = undefined;
        field_6820.deleteFile((var1 as { name: number }).name);
        field_6831 -= (var1 as { size: number }).size;
    }
};

// 854 obf: bootstrap.bbb.Q
const method_5291 = (arg0: ({ name: number; field_1099: Date; size: number } | undefined)[]): void => {
    field_6829 = arg0;
    for (const var1 in field_6829) {
        const var2 = field_6829[var1];
        let var3 = false;
        if (var2!.field_1099 !== undefined) {
            for (let var4 = field_6830.method_517(); var4 !== null; var4 = field_6830.method_518()) {
                if ((var4 as typeof var4 & { field_1099: unknown }).field_1099 !== undefined && var2!.field_1099.getTime() > (var4 as typeof var4 & { field_1099: { getTime: () => number } }).field_1099.getTime()) {
                    (field_6830.method_515 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6830.method_515)(var2, var4);
                    field_6831 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6830.method_514 as ((arg0: typeof var2) => void) & typeof field_6830.method_514)(var2);
            field_6831 += var2!.size;
        }
    }
    method_5290();
    field_6828 = true;
};

// 854 obf: bootstrap.bbb.m
const method_5292 = (): void => {
    field_6828 = true;
};

// 854 obf: bootstrap.bbb._isf
SceneManager.method_1809 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6828 || field_6829![arg0] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
        return;
    }
    field_6827.setPos(0);
    field_6827.method_149(field_6824);
    field_6827.method_153(field_6813);
    field_6827.method_153(field_6814.field_1424.method_1346() as number);
    for (let var1 = 0; var1 < field_6825.length; var1++) {
        const var2 = field_6808.method_403(field_6825[var1]);
        if (var2 === null) {
            return;
        }
        field_6827.method_153(var2.method_1005());
        field_6827.method_153(var2.method_1009() as number);
    }
    field_6820.writeFile(arg0, field_6827.getData(), false, undefined, undefined);
    field_6820.writeFile(arg0, arg1, true, method_5283, method_5282);
    field_6829![arg0] = {
        name: arg0,
        field_1099: new Date(),
        size: arg1.byteLength
    };
    field_6831 += arg1.byteLength;
    (field_6830.method_513 as ((arg0: { name: number; field_1099: Date; size: number }) => void) & typeof field_6830.method_513)(
        field_6829![arg0]
    );
    method_5290();
};

// 854 obf: bootstrap.bbb.b
method_5282 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.bbb.j
method_5283 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.bbb._isi
SceneManager.method_1807 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6828) {
        arg2(arg0);
        return;
    }
    if (field_6829![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6820.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6820.readFile>) &
            typeof field_6820.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_5284(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 854 obf: bootstrap.bbb.d
method_5284 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6824) {
        method_5285(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6813) {
        method_5285(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6814.field_1424.method_1346()) {
        method_5285(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6825.length; var5++) {
        const var6 = field_6808.method_403(field_6825[var5]);
        if (var6 === null) {
            method_5285(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1005() || var8 !== var6.method_1009()) {
            method_5285(arg0);
            return undefined;
        }
    }
    return var1;
};

// 854 obf: bootstrap.bbb._isk
SceneManager.method_1808 = (arg0: number): void => {
    (field_6830.unlink as typeof field_6830.unlink & Record<string, void>)[`${field_6829![arg0]}`];
    field_6829![arg0] = undefined;
    field_6820.deleteFile(arg0, method_5286, method_5287);
};
// 854 obf: bootstrap.bbb.g
method_5285 = SceneManager.method_1808;

// 854 obf: bootstrap.bbb.r
method_5286 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.bbb.q
method_5287 = (arg0?: unknown): void => {};
