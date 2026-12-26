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
import { IndexedDBFileAPI } from '../../../hal/file/IndexedDBFileAPI';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { DiskCache } from '../../../js5/caching/DiskCache';
import { Js5Archive } from '../config/Js5Archive';
import { BuildMode } from './BuildMode';
import { World } from './World';
import { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import { WorldMapAreas } from './worldmap/WorldMapAreas';

// 780 obf: bootstrap.kt.E
let method_4952: (arg0: number) => void;
// 780 obf: bootstrap.kt.C
let method_4953: () => void;
// 780 obf: bootstrap.kt.c
let method_4954: (arg0?: unknown) => void;
// 780 obf: bootstrap.kt.g
let method_4955: (arg0?: unknown) => void;
// 780 obf: bootstrap.kt.e
let method_4956: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 780 obf: bootstrap.kt.v
let method_4957: (arg0: number) => void;
// 780 obf: bootstrap.kt.n
let method_4958: (arg0?: unknown) => void;
// 780 obf: bootstrap.kt.m
let method_4959: (arg0?: unknown) => void;

// Candidate method: _igs = destroyWorlds
// Candidate method: _igt = destroyWorldMapWorlds
// Candidate method: _ihj = createWorldFromWorldArea
// Candidate method: _ihv = setActiveWorldByAreaID
// Candidate method: _ihx = setActiveWorldByCoord

// 780 obf: bootstrap.kt.G
const field_6359 = new Float32Array(3);

// 780 obf: bootstrap.kt.M
let field_6360: typeof Js5ResourceProvider;
// 780 obf: bootstrap.kt.N
let field_6361: unknown;
// 780 obf: bootstrap.kt.F
let field_6362: typeof ConfigProvider;
// 780 obf: bootstrap.kt.A
let field_6363: typeof AssetBuilder;
// 780 obf: bootstrap.kt.y
let field_6364: AssetBuilder2;
// 780 obf: bootstrap.kt.B
let field_6365: number;
// 780 obf: bootstrap.kt.H
let field_6366: ClientOptions;

// 780 obf: bootstrap.kt.L
let field_6367: unknown = undefined;

// 780 obf: bootstrap.kt.t
let field_6368 = new Array<{
    // 780 obf: bootstrap._iq
    method_607: () => void;

    // 780 obf: bootstrap._trn
    method_3727: () => unknown;

    // 780 obf: bootstrap._tqz
    method_2424: () => unknown;

    // 780 obf: bootstrap._rn
    method_567: () => void;

    // 780 obf: bootstrap._ij
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 780 obf: bootstrap._ihz
    method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 780 obf: bootstrap.kt.h
let field_6369 = -1;
// 780 obf: bootstrap.kt.d
let field_6370: number | undefined = undefined;
// 780 obf: bootstrap.kt.D
let field_6371: number | undefined = undefined;
// 780 obf: bootstrap.kt.u
let field_6372: ReturnType<NonNullable<typeof DiskCache>>;

// 780 obf: bootstrap.kt.K
// 780 obf: bootstrap.kt
export class SceneManager {
    private constructor() {}

    // 780 obf: bootstrap.kt._cjx
    static method_2625(): { field_1319: { method_1104: () => unknown } } {
        return field_6366;
    }

    // 780 obf: bootstrap.kt._igq
    static method_3747(arg0: unknown): void {
        field_6367 = arg0;
    }

    // 780 obf: bootstrap.kt._bi
    static method_7(
        arg0: typeof Js5ResourceProvider,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6360 = arg0;
        field_6361 = arg1;
        field_6362 = arg2;
        field_6363 = arg3;
        field_6364 = arg4;
        field_6365 = arg5;
        field_6366 = arg6;
        (WorldMapAreas.method_7 as ((arg0: typeof field_6360) => void) & typeof WorldMapAreas.method_7)(field_6360);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var1 = new FileSystemFileAPI(field_6360.method_534() + '-scenecache', GameShell.method_470().method_406());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isIndexedDBSupported: () => unknown }).isIndexedDBSupported()) {
            var1 = new IndexedDBFileAPI(field_6360.method_534() + '-scenecache', 'scenecache');
        } else {
            throw new Error('902 ');
        }

        field_6372 = DiskCache(
            var1 as
                | {
                      method_438: () => void;
                      method_436: () => unknown;
                      method_437: () => void;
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
                      method_179: (arg0: () => void, arg1: unknown) => void;
                      method_439: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 780 obf: bootstrap.kt._igs
    static method_2626(): void {
        for (let var1 = 0; var1 < field_6368.length; var1++) {
            field_6368[var1].method_607();
        }
        field_6368 = new Array<{
            // 780 obf: bootstrap._iq
            method_607: () => void;

            // 780 obf: bootstrap._trn
            method_3727: () => unknown;

            // 780 obf: bootstrap._tqz
            method_2424: () => unknown;

            // 780 obf: bootstrap._rn
            method_567: () => void;

            // 780 obf: bootstrap._ij
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 780 obf: bootstrap._ihz
            method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6369 = -1;
        field_6370 = undefined;
    }

    // 780 obf: bootstrap.kt._igt
    static method_2885: () => void;

    // 780 obf: bootstrap.kt._igu
    static method_2882: () => void;

    // 780 obf: bootstrap.kt._igw
    static method_2883: () => void;

    // 780 obf: bootstrap.kt._igx
    static method_2888: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 780 obf: bootstrap.kt._ihi
    static method_3748: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 780 obf: bootstrap.kt._ihj
    static method_2627: (
        arg0: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 780 obf: bootstrap.kt._ihp
    static method_3440: (
        arg0: {
            // 780 obf: bootstrap.x
            x: unknown;
            // 780 obf: bootstrap._bnf
            field_954: unknown;
        },
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5?: boolean
    ) => boolean;

    // 780 obf: bootstrap.kt._ihq
    static method_2884: () => {
        method_607: () => void;
        method_3727: () => unknown;
        method_2424: () => unknown;
        method_567: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 780 obf: bootstrap.kt._ihs
    static method_1518: () => {
        // 780 obf: bootstrap._iq
        method_607: () => void;

        // 780 obf: bootstrap._trn
        method_3727: () => unknown;

        // 780 obf: bootstrap._tqz
        method_2424: () => unknown;

        // 780 obf: bootstrap._rn
        method_567: () => void;

        // 780 obf: bootstrap._ij
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 780 obf: bootstrap._ihz
        method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 780 obf: bootstrap.kt._iht
    static method_3749: (arg0: number) => void;

    // 780 obf: bootstrap.kt._ihv
    static method_2886: (arg0: unknown, arg1?: boolean) => boolean;

    // 780 obf: bootstrap.kt._ihx
    static method_2887: (arg0: unknown, arg1?: boolean) => boolean;

    // 780 obf: bootstrap.kt._rn
    static method_567: () => undefined;

    // 780 obf: bootstrap.kt._ij
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 780 obf: bootstrap.kt._ihz
    static method_1551: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
        },
        arg3: unknown
    ) => number;

    // 780 obf: bootstrap.kt.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap.x
            x: number;
            // 780 obf: bootstrap._bnf
            field_954: number;
        }
    ) => number;

    // 780 obf: bootstrap.kt._iia
    static method_3491: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 780 obf: bootstrap.kt._iid
    static method_3489: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 780 obf: bootstrap.kt._iie
    static method_3490: (arg0: number) => void;
}
// 780 obf: bootstrap.kt.a
const method_4960 = SceneManager.method_2626;

// 780 obf: bootstrap.kt._igt
SceneManager.method_2885 = (): void => {
    for (let var1 = 0; var1 < field_6368.length; var1++) {
        if (field_6368[var1].method_3727()) {
            field_6368[var1].method_607();
            field_6368.splice(var1, 1);
            if (field_6369 >= var1) {
                field_6369--;
            }
            if (field_6370 !== undefined && field_6370 >= var1) {
                field_6370--;
            }
            var1--;
        }
    }
};

// 780 obf: bootstrap.kt._igu
SceneManager.method_2882 = (): void => {
    field_6370 = field_6369;
};

// 780 obf: bootstrap.kt._igw
SceneManager.method_2883 = (): void => {
    field_6369 = field_6370!;
    field_6370 = undefined;
};

// 780 obf: bootstrap.kt._igx
SceneManager.method_2888 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_2881(arg0);
    if (var1 === undefined) {
        throw new Error('903 ' + arg0 + '903 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_4960();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2840();
    }
    const var3 = field_6368.length;
    (field_6368[var3] as
        | {
              // 780 obf: bootstrap._iq
              method_607: () => void;

              // 780 obf: bootstrap._trn
              method_3727: () => unknown;

              // 780 obf: bootstrap._tqz
              method_2424: () => unknown;

              // 780 obf: bootstrap._rn
              method_567: () => void;

              // 780 obf: bootstrap._ij
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 780 obf: bootstrap._ihz
              method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_266: field_6361,
        js5ResourceProvider: field_6360,
        field_1427: field_6362,
        field_1458: field_6363,
        field_3939: var1,
        field_3168: var2,
        field_864: arg1,
        field_3940: BuildMode.field_959,
        field_3942: field_6367,
        field_3943: arg3
    });
    method_4952(var3);
    return true;
};

// 780 obf: bootstrap.kt._ihi
SceneManager.method_3748 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_2880(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('904 ' + arg0 + '904 ');
    }
    if (arg2) {
        method_4960();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2840();
    }
    const var3 = field_6368.length;
    (field_6368[var3] as
        | {
              // 780 obf: bootstrap._iq
              method_607: () => void;

              // 780 obf: bootstrap._trn
              method_3727: () => unknown;

              // 780 obf: bootstrap._tqz
              method_2424: () => unknown;

              // 780 obf: bootstrap._rn
              method_567: () => void;

              // 780 obf: bootstrap._ij
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 780 obf: bootstrap._ihz
              method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_266: field_6361,
        js5ResourceProvider: field_6360,
        field_1427: field_6362,
        field_1458: field_6363,
        field_3941: field_6364,
        field_3939: var1,
        field_3168: var2,
        field_864: arg1,
        field_3940: BuildMode.field_959,
        field_3942: field_6367,
        field_3943: arg3
    });
    method_4952(var3);
    return true;
};

// 780 obf: bootstrap.kt._ihj
SceneManager.method_2627 = (
    arg0: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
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
        WorldMapAreas.method_2879 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_2879
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_3169: arg0.x,
            field_3170: arg0.field_954,
            field_3171: MapConstants.field_948 * 2
        });
    }
    if (arg2) {
        method_4960();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2840();
    }
    const var3 = field_6368.length;
    (field_6368[var3] as
        | {
              // 780 obf: bootstrap._iq
              method_607: () => void;

              // 780 obf: bootstrap._trn
              method_3727: () => unknown;

              // 780 obf: bootstrap._tqz
              method_2424: () => unknown;

              // 780 obf: bootstrap._rn
              method_567: () => void;

              // 780 obf: bootstrap._ij
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 780 obf: bootstrap._ihz
              method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_266: field_6361,
        js5ResourceProvider: field_6360,
        field_1427: field_6362,
        field_1458: field_6363,
        field_3941: field_6364,
        field_3939: var1,
        field_3168: var2,
        field_864: arg1,
        field_3940: BuildMode.field_959,
        field_3942: field_6367,
        field_3943: arg3
    });
    method_4952(var3);
    return true;
};
// 780 obf: bootstrap.kt.I
const method_4961 = SceneManager.method_2627;

// 780 obf: bootstrap.kt._ihp
SceneManager.method_3440 = (
    arg0: {
        // 780 obf: bootstrap.x
        x: unknown;
        // 780 obf: bootstrap._bnf
        field_954: unknown;
    },
    arg1: number,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5?: boolean
): boolean => {
    if (arg5 === undefined) {
        arg5 = true;
    }
    const var1 = new (
        WorldMapAreaMetadata as (new (arg0: { field_3169: unknown; field_3170: unknown; field_3171: number }) => WorldMapAreaMetadata) &
            typeof WorldMapAreaMetadata
    )({
        field_3169: arg0.x,
        field_3170: arg0.field_954,
        field_3171: arg1 * MapConstants.field_936
    });
    if (arg5) {
        method_4960();
    }
    const var2 = field_6368.length;
    (field_6368[var2] as
        | {
              // 780 obf: bootstrap._iq
              method_607: () => void;

              // 780 obf: bootstrap._trn
              method_3727: () => unknown;

              // 780 obf: bootstrap._tqz
              method_2424: () => unknown;

              // 780 obf: bootstrap._rn
              method_567: () => void;

              // 780 obf: bootstrap._ij
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 780 obf: bootstrap._ihz
              method_1551: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_266: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1427: unknown;
            field_1458: unknown;
            field_3941: unknown;
            field_3939: WorldMapAreaMetadata;
            field_3168: unknown;
            field_864: unknown;
            field_3940: unknown;
            field_3942: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_266: field_6361,
        js5ResourceProvider: field_6360,
        field_1427: field_6362,
        field_1458: field_6363,
        field_3941: field_6364,
        field_3939: var1,
        field_3168: arg2,
        field_864: arg3,
        field_3940: arg4,
        field_3942: field_6367
    });
    method_4952(var2);
    return true;
};

// 780 obf: bootstrap.kt._ihq
SceneManager.method_2884 = () => {
    return field_6368;
};

// 780 obf: bootstrap.kt._ihs
SceneManager.method_1518 = () => {
    if (field_6369 === -1) {
        return null;
    } else {
        return field_6368[field_6369];
    }
};

// 780 obf: bootstrap.kt._iht
SceneManager.method_3749 = (arg0: number): void => {
    field_6369 = arg0;
};
// 780 obf: bootstrap.kt.E
method_4952 = SceneManager.method_3749;

// 780 obf: bootstrap.kt._ihv
SceneManager.method_2886 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6368.length; var1++) {
        if ((field_6368[var1].method_2424() as { method_2832: () => unknown }).method_2832() === arg0) {
            if (arg1 === false || field_6368[var1].method_3727()) {
                method_4952(var1);
                return true;
            }
        }
    }
    return false;
};

// 780 obf: bootstrap.kt._ihx
SceneManager.method_2887 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6368.length; var1++) {
        if ((field_6368[var1].method_2424() as { method_2841: (arg0: unknown) => unknown }).method_2841(arg0)) {
            if (arg1 === false || field_6368[var1].method_3727()) {
                method_4952(var1);
                return true;
            }
        }
    }
    return false;
};

// 780 obf: bootstrap.kt._rn
Object.defineProperty(SceneManager, 'method_567', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_4953();
        if (field_6369 === -1) {
            return;
        }
        field_6368[field_6369].method_567();
    }
});

// 780 obf: bootstrap.kt._ij
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6369 === -1) {
        return 0;
    }
    return field_6368[field_6369].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 780 obf: bootstrap.kt._ihz
SceneManager.method_1551 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
    },
    arg3: unknown
): number => {
    if (field_6371 === undefined || (field_6371 as number | typeof arg2) !== arg2) {
        if (field_6369 === -1) {
            method_4961(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_2879 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_2879
            )(arg2);
            if (var1 !== field_6368[field_6369].method_2424()) {
                method_4961(arg2, arg3);
            }
        }
        if (field_6369 === -1) {
            return 0;
        }
        (field_6371 as
            | number
            | {
                  // 780 obf: bootstrap.x
                  x: number;
                  // 780 obf: bootstrap._bnf
                  field_954: number;
              }
            | undefined) = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 780 obf: bootstrap.kt.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap.x
        x: number;
        // 780 obf: bootstrap._bnf
        field_954: number;
    }
): number => {
    if (field_6369 === -1) {
        return 0;
    }
    field_6359[0] = arg2.x * MapConstants.field_937;
    field_6359[1] = 0;
    field_6359[2] = arg2.field_954 * MapConstants.field_937;
    return field_6368[field_6369].method_1551(arg0, arg1, field_6359);
};
// 780 obf: bootstrap.kt.z
const field_6374 = false;
// 780 obf: bootstrap.kt.p
const field_6375 = false;
// 780 obf: bootstrap.kt.j
const field_6376 = 2;
// 780 obf: bootstrap.kt.x
const field_6377 = [
    Js5Archive.field_882,
    Js5Archive.field_875,
    Js5Archive.field_876,
    Js5Archive.field_892,
    Js5Archive.field_895,
    Js5Archive.field_893
];
// 780 obf: bootstrap.kt.J
const field_6378 = 9 + field_6377.length * 8;
// 780 obf: bootstrap.kt.q
const field_6379 = new Packet(field_6378);
// 780 obf: bootstrap.kt.P
let field_6380 = false;
// 780 obf: bootstrap.kt.s
let field_6381: ({ name: number; field_737: Date; size: number } | undefined)[] | undefined = undefined;
// 780 obf: bootstrap.kt.o
const field_6382 = new LinkedList();
// 780 obf: bootstrap.kt.k
let field_6383 = 0;
// 780 obf: bootstrap.kt.b
let field_6384 = 0;
// 780 obf: bootstrap.kt.f
const field_6385 = 1e3;

// 780 obf: bootstrap.kt.C
method_4953 = () => {
    if (field_6380) {
        const var1 = Date.now();
        if (var1 - field_6384 > field_6385) {
            method_4962();
            field_6384 = var1;
        }
        return;
    }
    if (!field_6372.ready()) {
        return;
    }
    if (field_6381 === undefined) {
        field_6372.method_439(method_4963, method_4964);
        (field_6381 as
            | ({ name: number; field_737: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_737: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 780 obf: bootstrap.kt.r
const method_4962 = (): void => {
    if (field_6383 > Js5Archive.field_871) {
        const var1 = field_6382.method_518();
        (field_6382.unlink as ((arg0: typeof var1) => void) & typeof field_6382.unlink)(var1);
        field_6381![(var1 as { name: number }).name] = undefined;
        field_6372.deleteFile((var1 as { name: number }).name);
        field_6383 -= (var1 as { size: number }).size;
    }
};

// 780 obf: bootstrap.kt.O
const method_4963 = (arg0: ({ name: number; field_737: Date; size: number } | undefined)[]): void => {
    field_6381 = arg0;
    for (const var1 in field_6381) {
        const var2 = field_6381[var1];
        let var3 = false;
        if (var2!.field_737 !== undefined) {
            for (let var4 = field_6382.method_382(); var4 !== null; var4 = field_6382.method_383()) {
                if ((var4 as typeof var4 & { field_737: unknown }).field_737 !== undefined && var2!.field_737.getTime() > (var4 as typeof var4 & { field_737: { getTime: () => number } }).field_737.getTime()) {
                    (field_6382.method_522 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6382.method_522)(var2, var4);
                    field_6383 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6382.method_521 as ((arg0: typeof var2) => void) & typeof field_6382.method_521)(var2);
            field_6383 += var2!.size;
        }
    }
    method_4962();
    field_6380 = true;
};

// 780 obf: bootstrap.kt.i
const method_4964 = (): void => {
    field_6380 = true;
};

// 780 obf: bootstrap.kt._iia
SceneManager.method_3491 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6380 || field_6381![arg0] !== undefined || Js5Archive.field_871 === 0) {
        return;
    }
    field_6379.setPos(0);
    field_6379.method_286(field_6376);
    field_6379.method_290(field_6365);
    field_6379.method_290(field_6366.field_1319.method_1104() as number);
    for (let var1 = 0; var1 < field_6377.length; var1++) {
        const var2 = field_6360.method_537(field_6377[var1]);
        if (var2 === null) {
            return;
        }
        field_6379.method_290(var2.method_489());
        field_6379.method_290(var2.method_493() as number);
    }
    field_6372.writeFile(arg0, field_6379.getData(), false, undefined, undefined);
    field_6372.writeFile(arg0, arg1, true, method_4955, method_4954);
    field_6381![arg0] = {
        name: arg0,
        field_737: new Date(),
        size: arg1.byteLength
    };
    field_6383 += arg1.byteLength;
    (field_6382.method_520 as ((arg0: { name: number; field_737: Date; size: number }) => void) & typeof field_6382.method_520)(
        field_6381![arg0]
    );
    method_4962();
};

// 780 obf: bootstrap.kt.c
method_4954 = (arg0?: unknown): void => {};

// 780 obf: bootstrap.kt.g
method_4955 = (arg0?: unknown): void => {};

// 780 obf: bootstrap.kt._iid
SceneManager.method_3489 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6380) {
        arg2(arg0);
        return;
    }
    if (field_6381![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6372.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6372.readFile>) &
            typeof field_6372.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_4956(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 780 obf: bootstrap.kt.e
method_4956 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6376) {
        method_4957(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6365) {
        method_4957(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6366.field_1319.method_1104()) {
        method_4957(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6377.length; var5++) {
        const var6 = field_6360.method_537(field_6377[var5]);
        if (var6 === null) {
            method_4957(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_489() || var8 !== var6.method_493()) {
            method_4957(arg0);
            return undefined;
        }
    }
    return var1;
};

// 780 obf: bootstrap.kt._iie
SceneManager.method_3490 = (arg0: number): void => {
    (field_6382.unlink as typeof field_6382.unlink & Record<string, void>)[`${field_6381![arg0]}`];
    field_6381![arg0] = undefined;
    field_6372.deleteFile(arg0, method_4958, method_4959);
};
// 780 obf: bootstrap.kt.v
method_4957 = SceneManager.method_3490;

// 780 obf: bootstrap.kt.n
method_4958 = (arg0?: unknown): void => {};

// 780 obf: bootstrap.kt.m
method_4959 = (arg0?: unknown): void => {};
