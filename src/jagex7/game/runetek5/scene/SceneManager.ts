import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetBuilder } from '../assetbuilder/AssetBuilder';
import type { AssetBuilder2 } from '../assetbuilder/AssetBuilder2';
import type { TextureAtlasOption } from '../clientoptions/options/TextureAtlasOption';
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

// 858 obf: bootstrap.bmi.q
let method_3691: (arg0: number) => void;
// 858 obf: bootstrap.bmi.E
let method_3692: () => void;
// 858 obf: bootstrap.bmi.b
let method_3693: (arg0?: unknown) => void;
// 858 obf: bootstrap.bmi.g
let method_3694: (arg0?: unknown) => void;
// 858 obf: bootstrap.bmi.d
let method_3695: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 858 obf: bootstrap.bmi.h
let method_3696: (arg0: number) => void;
// 858 obf: bootstrap.bmi.o
let method_3697: (arg0?: unknown) => void;
// 858 obf: bootstrap.bmi.n
let method_3698: (arg0?: unknown) => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.bmi.H
const field_4152 = new Float32Array(3);

// 858 obf: bootstrap.bmi.N
let field_4153: {
    // 858 obf: bootstrap._uba
    method_1044: () => unknown;

    // 858 obf: bootstrap._qia
    getIndex: (arg0: unknown) => { method_1008: () => number; method_1009: () => number };
};
// 858 obf: bootstrap.bmi.R
let field_4154: typeof RT7Core;
// 858 obf: bootstrap.bmi.G
let field_4155: typeof ConfigProvider;
// 858 obf: bootstrap.bmi.Q
let field_4156: typeof AssetBuilder;
// 858 obf: bootstrap.bmi.M
let field_4157: AssetBuilder2;
// 858 obf: bootstrap.bmi.D
let field_4158: number;
// 858 obf: bootstrap.bmi.J
let field_4159: {
    // 858 obf: bootstrap._ebm
    field_1059: { method_967: () => number };
};

// 858 obf: bootstrap.bmi.B
let field_4160: unknown = undefined;

// 858 obf: bootstrap.bmi.y
let field_4161 = new Array<{
    // 858 obf: bootstrap._iv
    destroy: () => void;

    // 858 obf: bootstrap._vel
    isWorldMapWorld: () => unknown;

    // 858 obf: bootstrap._vdw
    getCurrentWorldMapArea: () => unknown;

    // 858 obf: bootstrap._rv
    mainLogic: () => void;

    // 858 obf: bootstrap._il
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 858 obf: bootstrap._isb
    method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 858 obf: bootstrap.bmi.i
let field_4162 = -1;
// 858 obf: bootstrap.bmi.c
let field_4163: number | undefined = undefined;
// 858 obf: bootstrap.bmi.F
let field_4164:
    | {
          // 858 obf: bootstrap.x
          x: number;
          // 858 obf: bootstrap._bnu
          z: number;
      }
    | undefined = undefined;
// 858 obf: bootstrap.bmi.z
let field_4165: ReturnType<NonNullable<typeof DiskCache>>;

// 858 obf: bootstrap.bmi.L
// 858 obf: bootstrap.bmi
export class SceneManager {
    private constructor() {}

    // 858 obf: bootstrap.bmi._clx
    static getOptions() {
        return field_4159;
    }

    // 858 obf: bootstrap.bmi._iqv
    static setMapDefaults(arg0: unknown): void {
        field_4160 = arg0;
    }

    // 858 obf: bootstrap.bmi._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._uba
            method_1044: () => unknown;

            // 858 obf: bootstrap._qia
            getIndex: (arg0: unknown) => { method_1008: () => number; method_1009: () => number };
        },
        arg1: typeof RT7Core,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: {
            // 858 obf: bootstrap._ebm
            field_1059: { method_967: () => number };
        }
    ): void {
        field_4153 = arg0;
        field_4154 = arg1;
        field_4155 = arg2;
        field_4156 = arg3;
        field_4157 = arg4;
        field_4158 = arg5;
        field_4159 = arg6;
        (WorldMapAreas.method_7 as ((arg0: typeof field_4153) => void) & typeof WorldMapAreas.method_7)(field_4153);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = new FileSystemFileAPI(field_4153.method_1044() + '-scenecache', GameShell.method_874().getMaxDiskCacheSizeMB());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_4153.method_1044() + '-scenecache', GameShell.method_874().getMaxDiskCacheSizeMB());
        } else {
            throw new Error('1152 ');
        }

        field_4165 = DiskCache(
            var1 as
                | {
                      method_876: () => void;
                      method_709: () => unknown;
                      method_877: () => void;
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
                      reset: (arg0: () => void, arg1: unknown) => void;
                      listFiles: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 858 obf: bootstrap.bmi._iqx
    static destroyWorlds(): void {
        for (let var1 = 0; var1 < field_4161.length; var1++) {
            field_4161[var1].destroy();
        }
        field_4161 = new Array<{
            // 858 obf: bootstrap._iv
            destroy: () => void;

            // 858 obf: bootstrap._vel
            isWorldMapWorld: () => unknown;

            // 858 obf: bootstrap._vdw
            getCurrentWorldMapArea: () => unknown;

            // 858 obf: bootstrap._rv
            mainLogic: () => void;

            // 858 obf: bootstrap._il
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 858 obf: bootstrap._isb
            method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_4162 = -1;
        field_4163 = undefined;
    }

    // 858 obf: bootstrap.bmi._iqz
    static destroyWorldMapWorlds: () => void;

    // 858 obf: bootstrap.bmi._irb
    static saveActiveWorldIndex: () => void;

    // 858 obf: bootstrap.bmi._irc
    static restoreActiveWorldIndex: () => void;

    // 858 obf: bootstrap.bmi._ird
    static method_2062: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 858 obf: bootstrap.bmi._irl
    static method_2063: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 858 obf: bootstrap.bmi._irn
    static createWorldFromWorldArea: (
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 858 obf: bootstrap.bmi._irt
    static rebuildRegion: (
        arg0: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6?: boolean
    ) => boolean;

    // 858 obf: bootstrap.bmi._iru
    static getWorlds: () => World[];

    // 858 obf: bootstrap.bmi._irw
    static getActiveWorld: () => {
        // 858 obf: bootstrap._iv
        destroy: () => void;

        // 858 obf: bootstrap._vel
        isWorldMapWorld: () => unknown;

        // 858 obf: bootstrap._vdw
        getCurrentWorldMapArea: () => unknown;

        // 858 obf: bootstrap._rv
        mainLogic: () => void;

        // 858 obf: bootstrap._il
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 858 obf: bootstrap._isb
        method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 858 obf: bootstrap.bmi._irx
    static setActiveWorldIndex: (arg0: number) => void;

    // 858 obf: bootstrap.bmi._irz
    static setActiveWorldByAreaID: (arg0: unknown, arg1?: boolean) => boolean;

    // 858 obf: bootstrap.bmi._isa
    static setActiveWorldByCoord: (arg0: unknown, arg1?: boolean) => boolean;

    // 858 obf: bootstrap.bmi._rv
    static mainLogic: () => undefined;

    // 858 obf: bootstrap.bmi._il
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 858 obf: bootstrap.bmi._isb
    static method_1432: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
        },
        arg3: unknown
    ) => number;

    // 858 obf: bootstrap.bmi.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap.x
            x: number;
            // 858 obf: bootstrap._bnu
            z: number;
        }
    ) => number;

    // 858 obf: bootstrap.bmi._isc
    static method_1316: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 858 obf: bootstrap.bmi._isg
    static method_1314: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 858 obf: bootstrap.bmi._ish
    static method_1315: (arg0: number) => void;
}
// 858 obf: bootstrap.bmi.I
const method_3699 = SceneManager.destroyWorlds;

// 858 obf: bootstrap.bmi._iqz
SceneManager.destroyWorldMapWorlds = (): void => {
    for (let var1 = 0; var1 < field_4161.length; var1++) {
        if (field_4161[var1].isWorldMapWorld()) {
            field_4161[var1].destroy();
            field_4161.splice(var1, 1);
            if (field_4162 >= var1) {
                field_4162--;
            }
            if (field_4163 !== undefined && field_4163 >= var1) {
                field_4163--;
            }
            var1--;
        }
    }
};

// 858 obf: bootstrap.bmi._irb
SceneManager.saveActiveWorldIndex = (): void => {
    field_4163 = field_4162;
};

// 858 obf: bootstrap.bmi._irc
SceneManager.restoreActiveWorldIndex = (): void => {
    field_4162 = field_4163!;
    field_4163 = undefined;
};

// 858 obf: bootstrap.bmi._ird
SceneManager.method_2062 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.getAreaByID(arg0);
    if (var1 === undefined) {
        throw new Error('1153 ' + arg0 + '1153 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_3699();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1440();
    }
    const var3 = field_4161.length;
    (field_4161[var3] as
        | {
              // 858 obf: bootstrap._iv
              destroy: () => void;

              // 858 obf: bootstrap._vel
              isWorldMapWorld: () => unknown;

              // 858 obf: bootstrap._vdw
              getCurrentWorldMapArea: () => unknown;

              // 858 obf: bootstrap._rv
              mainLogic: () => void;

              // 858 obf: bootstrap._il
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 858 obf: bootstrap._isb
              method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_33: field_4154,
        js5ResourceProvider: field_4153,
        configProvider: field_4155,
        field_1194: field_4156,
        field_1776: var1,
        field_1450: var2,
        field_350: arg1,
        rebuildType: BuildMode.NORMAL,
        mapDefaults: field_4160,
        field_1782: arg3
    });
    method_3691(var3);
    return true;
};

// 858 obf: bootstrap.bmi._irl
SceneManager.method_2063 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.getAreaByDebugName(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('1154 ' + arg0 + '1154 ');
    }
    if (arg2) {
        method_3699();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1440();
    }
    const var3 = field_4161.length;
    (field_4161[var3] as
        | {
              // 858 obf: bootstrap._iv
              destroy: () => void;

              // 858 obf: bootstrap._vel
              isWorldMapWorld: () => unknown;

              // 858 obf: bootstrap._vdw
              getCurrentWorldMapArea: () => unknown;

              // 858 obf: bootstrap._rv
              mainLogic: () => void;

              // 858 obf: bootstrap._il
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 858 obf: bootstrap._isb
              method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_33: field_4154,
        js5ResourceProvider: field_4153,
        configProvider: field_4155,
        field_1194: field_4156,
        field_1777: field_4157,
        field_1776: var1,
        field_1450: var2,
        field_350: arg1,
        rebuildType: BuildMode.NORMAL,
        mapDefaults: field_4160,
        field_1782: arg3
    });
    method_3691(var3);
    return true;
};

// 858 obf: bootstrap.bmi._irn
SceneManager.createWorldFromWorldArea = (
    arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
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
            field_1451: arg0.x,
            field_1452: arg0.z,
            field_1453: MapConstants.TILES_PER_SQUARE * 2
        });
    }
    if (arg2) {
        method_3699();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1440();
    }
    const var3 = field_4161.length;
    (field_4161[var3] as
        | {
              // 858 obf: bootstrap._iv
              destroy: () => void;

              // 858 obf: bootstrap._vel
              isWorldMapWorld: () => unknown;

              // 858 obf: bootstrap._vdw
              getCurrentWorldMapArea: () => unknown;

              // 858 obf: bootstrap._rv
              mainLogic: () => void;

              // 858 obf: bootstrap._il
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 858 obf: bootstrap._isb
              method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_33: field_4154,
        js5ResourceProvider: field_4153,
        configProvider: field_4155,
        field_1194: field_4156,
        field_1777: field_4157,
        field_1776: var1,
        field_1450: var2,
        field_350: arg1,
        rebuildType: BuildMode.NORMAL,
        mapDefaults: field_4160,
        field_1782: arg3
    });
    method_3691(var3);
    return true;
};
// 858 obf: bootstrap.bmi.x
const method_3700 = SceneManager.createWorldFromWorldArea;

// 858 obf: bootstrap.bmi._irt
SceneManager.rebuildRegion = (
    arg0: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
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
        field_1451: arg0.x + (arg1 * MapConstants.TILES_PER_ZONE) / 2,
        field_1452: arg0.z + (arg2 * MapConstants.TILES_PER_ZONE) / 2,
        field_1453: Math.max(arg1, arg2) * MapConstants.TILES_PER_ZONE
    });
    if (arg6) {
        method_3699();
    }
    const var2 = field_4161.length;
    (field_4161[var2] as
        | {
              // 858 obf: bootstrap._iv
              destroy: () => void;

              // 858 obf: bootstrap._vel
              isWorldMapWorld: () => unknown;

              // 858 obf: bootstrap._vdw
              getCurrentWorldMapArea: () => unknown;

              // 858 obf: bootstrap._rv
              mainLogic: () => void;

              // 858 obf: bootstrap._il
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 858 obf: bootstrap._isb
              method_1432: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_33: unknown;
            js5ResourceProvider: {
                // 858 obf: bootstrap._uba
                method_1044: () => unknown;

                // 858 obf: bootstrap._qia
                getIndex: (arg0: unknown) => { method_1008: () => number; method_1009: () => number };
            };
            configProvider: unknown;
            field_1194: unknown;
            field_1777: unknown;
            field_1776: WorldMapAreaMetadata;
            field_1450: unknown;
            field_350: unknown;
            rebuildType: unknown;
            mapDefaults: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_33: field_4154,
        js5ResourceProvider: field_4153,
        configProvider: field_4155,
        field_1194: field_4156,
        field_1777: field_4157,
        field_1776: var1,
        field_1450: arg3,
        field_350: arg4,
        rebuildType: arg5,
        mapDefaults: field_4160
    });
    method_3691(var2);
    return true;
};

// 858 obf: bootstrap.bmi._iru
Object.defineProperty(SceneManager, 'getWorlds', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        return field_4161;
    }
});

// 858 obf: bootstrap.bmi._irw
SceneManager.getActiveWorld = () => {
    if (field_4162 === -1) {
        return null;
    } else {
        return field_4161[field_4162];
    }
};

// 858 obf: bootstrap.bmi._irx
SceneManager.setActiveWorldIndex = (arg0: number): void => {
    field_4162 = arg0;
};
// 858 obf: bootstrap.bmi.q
method_3691 = SceneManager.setActiveWorldIndex;

// 858 obf: bootstrap.bmi._irz
SceneManager.setActiveWorldByAreaID = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_4161.length; var1++) {
        if ((field_4161[var1].getCurrentWorldMapArea() as { getConfigID: () => unknown }).getConfigID() === arg0) {
            if (arg1 === false || field_4161[var1].isWorldMapWorld()) {
                method_3691(var1);
                return true;
            }
        }
    }
    return false;
};

// 858 obf: bootstrap.bmi._isa
SceneManager.setActiveWorldByCoord = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_4161.length; var1++) {
        if ((field_4161[var1].getCurrentWorldMapArea() as { containsCoord: (arg0: unknown) => unknown }).containsCoord(arg0)) {
            if (arg1 === false || field_4161[var1].isWorldMapWorld()) {
                method_3691(var1);
                return true;
            }
        }
    }
    return false;
};

// 858 obf: bootstrap.bmi._rv
Object.defineProperty(SceneManager, 'mainLogic', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_3692();
        if (field_4162 === -1) {
            return;
        }
        field_4161[field_4162].mainLogic();
    }
});

// 858 obf: bootstrap.bmi._il
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_4162 === -1) {
        return 0;
    }
    return field_4161[field_4162].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 858 obf: bootstrap.bmi._isb
SceneManager.method_1432 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
    },
    arg3: unknown
): number => {
    if (field_4164 === undefined || field_4164 !== arg2) {
        if (field_4162 === -1) {
            method_3700(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.getAreaByCoord as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.getAreaByCoord
            )(arg2);
            if (var1 !== field_4161[field_4162].getCurrentWorldMapArea()) {
                method_3700(arg2, arg3);
            }
        }
        if (field_4162 === -1) {
            return 0;
        }
        field_4164 = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 858 obf: bootstrap.bmi.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap.x
        x: number;
        // 858 obf: bootstrap._bnu
        z: number;
    }
): number => {
    if (field_4162 === -1) {
        return 0;
    }
    field_4152[0] = arg2.x * MapConstants.FINE_PER_TILE;
    field_4152[1] = 0;
    field_4152[2] = arg2.z * MapConstants.FINE_PER_TILE;
    return field_4161[field_4162].method_1432(arg0, arg1, field_4152);
};
// 858 obf: bootstrap.bmi.C
const field_4167 = false;
// 858 obf: bootstrap.bmi.s
const field_4168 = false;
// 858 obf: bootstrap.bmi.k
const field_4169 = 2;
// 858 obf: bootstrap.bmi.A
const field_4170 = [
    Js5Archive.JS5_CONFIG_LOC,
    Js5Archive.JS5_MAPS,
    Js5Archive.JS5_MODELS,
    Js5Archive.JS5_MATERIALS,
    Js5Archive.JS5_CONFIG_BILLBOARD,
    Js5Archive.JS5_CONFIG_PARTICLE
];
// 858 obf: bootstrap.bmi.K
const field_4171 = 9 + field_4170.length * 8;
// 858 obf: bootstrap.bmi.t
const field_4172 = new Packet(field_4171);
// 858 obf: bootstrap.bmi.P
let field_4173 = false;
// 858 obf: bootstrap.bmi.v
let field_4174: ({ name: number; field_977: Date; size: number } | undefined)[] | undefined = undefined;
// 858 obf: bootstrap.bmi.r
const field_4175 = new LinkedList();
// 858 obf: bootstrap.bmi.m
let field_4176 = 0;
// 858 obf: bootstrap.bmi.a
let field_4177 = 0;
// 858 obf: bootstrap.bmi.e
const field_4178 = 1e3;

// 858 obf: bootstrap.bmi.E
method_3692 = () => {
    if (field_4173) {
        const var1 = Date.now();
        if (var1 - field_4177 > field_4178) {
            method_3701();
            field_4177 = var1;
        }
        return;
    }
    if (!field_4165.ready()) {
        return;
    }
    if (field_4174 === undefined) {
        field_4165.listFiles(method_3702, method_3703);
        (field_4174 as
            | ({ name: number; field_977: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_977: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 858 obf: bootstrap.bmi.u
const method_3701 = (): void => {
    if (field_4176 > Js5Archive.requiredDiskCacheSize) {
        const var1 = field_4175.getPrevious();
        (field_4175.unlink as ((arg0: typeof var1) => void) & typeof field_4175.unlink)(var1);
        field_4174![(var1 as { name: number }).name] = undefined;
        field_4165.deleteFile((var1 as { name: number }).name);
        field_4176 -= (var1 as { size: number }).size;
    }
};

// 858 obf: bootstrap.bmi.O
const method_3702 = (arg0: ({ name: number; field_977: Date; size: number } | undefined)[]): void => {
    field_4174 = arg0;
    for (const var1 in field_4174) {
        const var2 = field_4174[var1];
        let var3 = false;
        if (var2!.field_977 !== undefined) {
            for (let var4 = field_4175.getFirst(); var4 !== null; var4 = field_4175.getNext()) {
                if ((var4 as typeof var4 & { field_977: unknown }).field_977 !== undefined && var2!.field_977.getTime() > (var4 as typeof var4 & { field_977: { getTime: () => number } }).field_977.getTime()) {
                    (field_4175.addBefore as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_4175.addBefore)(var2, var4);
                    field_4176 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_4175.addLast as ((arg0: typeof var2) => void) & typeof field_4175.addLast)(var2);
            field_4176 += var2!.size;
        }
    }
    method_3701();
    field_4173 = true;
};

// 858 obf: bootstrap.bmi.j
const method_3703 = (): void => {
    field_4173 = true;
};

// 858 obf: bootstrap.bmi._isc
SceneManager.method_1316 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_4173 || field_4174![arg0] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
        return;
    }
    field_4172.setPos(0);
    field_4172.p1(field_4169);
    field_4172.p4(field_4158);
    field_4172.p4(field_4159.field_1059.method_967());
    for (let var1 = 0; var1 < field_4170.length; var1++) {
        const var2 = field_4153.getIndex(field_4170[var1]);
        if (var2 === null) {
            return;
        }
        field_4172.p4(var2.method_1008());
        field_4172.p4(var2.method_1009());
    }
    field_4165.writeFile(arg0, field_4172.getData(), false, undefined, undefined);
    field_4165.writeFile(arg0, arg1, true, method_3694, method_3693);
    field_4174![arg0] = {
        name: arg0,
        field_977: new Date(),
        size: arg1.byteLength
    };
    field_4176 += arg1.byteLength;
    (field_4175.addFirst as ((arg0: { name: number; field_977: Date; size: number }) => void) & typeof field_4175.addFirst)(
        field_4174![arg0]
    );
    method_3701();
};

// 858 obf: bootstrap.bmi.b
method_3693 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.bmi.g
method_3694 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.bmi._isg
SceneManager.method_1314 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_4173) {
        arg2(arg0);
        return;
    }
    if (field_4174![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_4165.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_4165.readFile>) &
            typeof field_4165.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_3695(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 858 obf: bootstrap.bmi.d
method_3695 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_4169) {
        method_3696(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_4158) {
        method_3696(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_4159.field_1059.method_967()) {
        method_3696(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_4170.length; var5++) {
        const var6 = field_4153.getIndex(field_4170[var5]);
        if (var6 === null) {
            method_3696(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1008() || var8 !== var6.method_1009()) {
            method_3696(arg0);
            return undefined;
        }
    }
    return var1;
};

// 858 obf: bootstrap.bmi._ish
SceneManager.method_1315 = (arg0: number): void => {
    (field_4175.unlink as typeof field_4175.unlink & Record<string, void>)[`${field_4174![arg0]}`];
    field_4174![arg0] = undefined;
    field_4165.deleteFile(arg0, method_3697, method_3698);
};
// 858 obf: bootstrap.bmi.h
method_3696 = SceneManager.method_1315;

// 858 obf: bootstrap.bmi.o
method_3697 = (arg0?: unknown): void => {};

// 858 obf: bootstrap.bmi.n
method_3698 = (arg0?: unknown): void => {};
