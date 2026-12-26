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

// 855 obf: bootstrap.bp.q
let method_5303: (arg0: number) => void;
// 855 obf: bootstrap.bp.H
let method_5304: () => void;
// 855 obf: bootstrap.bp.b
let method_5305: (arg0?: unknown) => void;
// 855 obf: bootstrap.bp.h
let method_5306: (arg0?: unknown) => void;
// 855 obf: bootstrap.bp.d
let method_5307: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 855 obf: bootstrap.bp.g
let method_5308: (arg0: number) => void;
// 855 obf: bootstrap.bp.o
let method_5309: (arg0?: unknown) => void;
// 855 obf: bootstrap.bp.n
let method_5310: (arg0?: unknown) => void;

// Candidate method: _iqz = destroyWorlds
// Candidate method: _irb = destroyWorldMapWorlds
// Candidate method: _irq = createWorldFromWorldArea
// Candidate method: _irw = rebuildRegion
// Candidate method: _isb = setActiveWorldByAreaID
// Candidate method: _isd = setActiveWorldByCoord

// 855 obf: bootstrap.bp.K
const field_6766 = new Float32Array(3);

// 855 obf: bootstrap.bp.O
let field_6767: typeof Js5ResourceProvider;
// 855 obf: bootstrap.bp.P
let field_6768: typeof RT7Core;
// 855 obf: bootstrap.bp.G
let field_6769: typeof ConfigProvider;
// 855 obf: bootstrap.bp.t
let field_6770: typeof AssetBuilder;
// 855 obf: bootstrap.bp.s
let field_6771: AssetBuilder2;
// 855 obf: bootstrap.bp.F
let field_6772: number;
// 855 obf: bootstrap.bp.L
let field_6773: ClientOptions;

// 855 obf: bootstrap.bp.C
let field_6774: unknown = undefined;

// 855 obf: bootstrap.bp.A
let field_6775 = new Array<{
    // 855 obf: bootstrap._jd
    method_93: () => void;

    // 855 obf: bootstrap._vfr
    method_3933: () => unknown;

    // 855 obf: bootstrap._vez
    method_2577: () => unknown;

    // 855 obf: bootstrap._rw
    method_124: () => void;

    // 855 obf: bootstrap._iu
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 855 obf: bootstrap._isf
    method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 855 obf: bootstrap.bp.i
let field_6776 = -1;
// 855 obf: bootstrap.bp.c
let field_6777: number | undefined = undefined;
// 855 obf: bootstrap.bp.I
let field_6778: number | undefined = undefined;
// 855 obf: bootstrap.bp.B
let field_6779: ReturnType<NonNullable<typeof DiskCache>>;

// 855 obf: bootstrap.bp.N
// 855 obf: bootstrap.bp
export class SceneManager {
    private constructor() {}

    // 855 obf: bootstrap.bp._ckn
    static method_1315(): { field_1918: { method_1625: () => unknown } } {
        return field_6773;
    }

    // 855 obf: bootstrap.bp._iqy
    static method_3557(arg0: unknown): void {
        field_6774 = arg0;
    }

    // 855 obf: bootstrap.bp._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: typeof RT7Core,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6767 = arg0;
        field_6768 = arg1;
        field_6769 = arg2;
        field_6770 = arg3;
        field_6771 = arg4;
        field_6772 = arg5;
        field_6773 = arg6;
        (WorldMapAreas.method_1 as ((arg0: typeof field_6767) => void) & typeof WorldMapAreas.method_1)(field_6767);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = new FileSystemFileAPI(field_6767.method_1609() + '-scenecache', GameShell.method_307().method_256());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_6767.method_1609() + '-scenecache', GameShell.method_307().method_256());
        } else {
            throw new Error('1079 ');
        }

        field_6779 = DiskCache(
            var1 as
                | {
                      method_1544: () => void;
                      method_1542: () => unknown;
                      method_1543: () => void;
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
                      method_380: (arg0: () => void, arg1: unknown) => void;
                      method_1545: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 855 obf: bootstrap.bp._iqz
    static method_2373(): void {
        for (let var1 = 0; var1 < field_6775.length; var1++) {
            field_6775[var1].method_93();
        }
        field_6775 = new Array<{
            // 855 obf: bootstrap._jd
            method_93: () => void;

            // 855 obf: bootstrap._vfr
            method_3933: () => unknown;

            // 855 obf: bootstrap._vez
            method_2577: () => unknown;

            // 855 obf: bootstrap._rw
            method_124: () => void;

            // 855 obf: bootstrap._iu
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 855 obf: bootstrap._isf
            method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6776 = -1;
        field_6777 = undefined;
    }

    // 855 obf: bootstrap.bp._irb
    static method_3752: () => void;

    // 855 obf: bootstrap.bp._ird
    static method_3749: () => void;

    // 855 obf: bootstrap.bp._ire
    static method_3750: () => void;

    // 855 obf: bootstrap.bp._irf
    static method_3755: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 855 obf: bootstrap.bp._iro
    static method_3949: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 855 obf: bootstrap.bp._irq
    static method_2374: (
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 855 obf: bootstrap.bp._irw
    static method_3628: (
        arg0: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
        },
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6?: boolean
    ) => boolean;

    // 855 obf: bootstrap.bp._irx
    static method_3751: () => {
        method_93: () => void;
        method_3933: () => unknown;
        method_2577: () => unknown;
        method_124: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 855 obf: bootstrap.bp._iry
    static method_1323: () => {
        // 855 obf: bootstrap._jd
        method_93: () => void;

        // 855 obf: bootstrap._vfr
        method_3933: () => unknown;

        // 855 obf: bootstrap._vez
        method_2577: () => unknown;

        // 855 obf: bootstrap._rw
        method_124: () => void;

        // 855 obf: bootstrap._iu
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 855 obf: bootstrap._isf
        method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 855 obf: bootstrap.bp._irz
    static method_3950: (arg0: number) => void;

    // 855 obf: bootstrap.bp._isb
    static method_3753: (arg0: unknown, arg1?: boolean) => boolean;

    // 855 obf: bootstrap.bp._isd
    static method_3754: (arg0: unknown, arg1?: boolean) => boolean;

    // 855 obf: bootstrap.bp._rw
    static method_124: () => undefined;

    // 855 obf: bootstrap.bp._iu
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 855 obf: bootstrap.bp._isf
    static method_2378: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
        },
        arg3: unknown
    ) => number;

    // 855 obf: bootstrap.bp.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap.x
            x: number;
            // 855 obf: bootstrap._bmz
            field_1636: number;
        }
    ) => number;

    // 855 obf: bootstrap.bp._isg
    static method_2612: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 855 obf: bootstrap.bp._isi
    static method_2610: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 855 obf: bootstrap.bp._isj
    static method_2611: (arg0: number) => void;
}
// 855 obf: bootstrap.bp.J
const method_5311 = SceneManager.method_2373;

// 855 obf: bootstrap.bp._irb
SceneManager.method_3752 = (): void => {
    for (let var1 = 0; var1 < field_6775.length; var1++) {
        if (field_6775[var1].method_3933()) {
            field_6775[var1].method_93();
            field_6775.splice(var1, 1);
            if (field_6776 >= var1) {
                field_6776--;
            }
            if (field_6777 !== undefined && field_6777 >= var1) {
                field_6777--;
            }
            var1--;
        }
    }
};

// 855 obf: bootstrap.bp._ird
SceneManager.method_3749 = (): void => {
    field_6777 = field_6776;
};

// 855 obf: bootstrap.bp._ire
SceneManager.method_3750 = (): void => {
    field_6776 = field_6777!;
    field_6777 = undefined;
};

// 855 obf: bootstrap.bp._irf
SceneManager.method_3755 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3588(arg0);
    if (var1 === undefined) {
        throw new Error('1080 ' + arg0 + '1080 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_5311();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2791();
    }
    const var3 = field_6775.length;
    (field_6775[var3] as
        | {
              // 855 obf: bootstrap._jd
              method_93: () => void;

              // 855 obf: bootstrap._vfr
              method_3933: () => unknown;

              // 855 obf: bootstrap._vez
              method_2577: () => unknown;

              // 855 obf: bootstrap._rw
              method_124: () => void;

              // 855 obf: bootstrap._iu
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 855 obf: bootstrap._isf
              method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_129: field_6768,
        js5ResourceProvider: field_6767,
        field_1634: field_6769,
        field_2016: field_6770,
        field_4037: var1,
        field_3011: var2,
        field_822: arg1,
        field_4038: BuildMode.field_49,
        field_4039: field_6774,
        field_4040: arg3
    });
    method_5303(var3);
    return true;
};

// 855 obf: bootstrap.bp._iro
SceneManager.method_3949 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3587(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('1081 ' + arg0 + '1081 ');
    }
    if (arg2) {
        method_5311();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2791();
    }
    const var3 = field_6775.length;
    (field_6775[var3] as
        | {
              // 855 obf: bootstrap._jd
              method_93: () => void;

              // 855 obf: bootstrap._vfr
              method_3933: () => unknown;

              // 855 obf: bootstrap._vez
              method_2577: () => unknown;

              // 855 obf: bootstrap._rw
              method_124: () => void;

              // 855 obf: bootstrap._iu
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 855 obf: bootstrap._isf
              method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_129: field_6768,
        js5ResourceProvider: field_6767,
        field_1634: field_6769,
        field_2016: field_6770,
        field_3949: field_6771,
        field_4037: var1,
        field_3011: var2,
        field_822: arg1,
        field_4038: BuildMode.field_49,
        field_4039: field_6774,
        field_4040: arg3
    });
    method_5303(var3);
    return true;
};

// 855 obf: bootstrap.bp._irq
SceneManager.method_2374 = (
    arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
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
        WorldMapAreas.method_3586 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_3586
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_3012: arg0.x,
            field_3013: arg0.field_1636,
            field_3014: MapConstants.field_1429 * 2
        });
    }
    if (arg2) {
        method_5311();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2791();
    }
    const var3 = field_6775.length;
    (field_6775[var3] as
        | {
              // 855 obf: bootstrap._jd
              method_93: () => void;

              // 855 obf: bootstrap._vfr
              method_3933: () => unknown;

              // 855 obf: bootstrap._vez
              method_2577: () => unknown;

              // 855 obf: bootstrap._rw
              method_124: () => void;

              // 855 obf: bootstrap._iu
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 855 obf: bootstrap._isf
              method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_129: field_6768,
        js5ResourceProvider: field_6767,
        field_1634: field_6769,
        field_2016: field_6770,
        field_3949: field_6771,
        field_4037: var1,
        field_3011: var2,
        field_822: arg1,
        field_4038: BuildMode.field_49,
        field_4039: field_6774,
        field_4040: arg3
    });
    method_5303(var3);
    return true;
};
// 855 obf: bootstrap.bp.y
const method_5312 = SceneManager.method_2374;

// 855 obf: bootstrap.bp._irw
SceneManager.method_3628 = (
    arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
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
        field_3012: arg0.x + (arg1 * MapConstants.field_1417) / 2,
        field_3013: arg0.field_1636 + (arg2 * MapConstants.field_1417) / 2,
        field_3014: Math.max(arg1, arg2) * MapConstants.field_1417
    });
    if (arg6) {
        method_5311();
    }
    const var2 = field_6775.length;
    (field_6775[var2] as
        | {
              // 855 obf: bootstrap._jd
              method_93: () => void;

              // 855 obf: bootstrap._vfr
              method_3933: () => unknown;

              // 855 obf: bootstrap._vez
              method_2577: () => unknown;

              // 855 obf: bootstrap._rw
              method_124: () => void;

              // 855 obf: bootstrap._iu
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 855 obf: bootstrap._isf
              method_2378: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_129: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1634: unknown;
            field_2016: unknown;
            field_3949: unknown;
            field_4037: WorldMapAreaMetadata;
            field_3011: unknown;
            field_822: unknown;
            field_4038: unknown;
            field_4039: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_129: field_6768,
        js5ResourceProvider: field_6767,
        field_1634: field_6769,
        field_2016: field_6770,
        field_3949: field_6771,
        field_4037: var1,
        field_3011: arg3,
        field_822: arg4,
        field_4038: arg5,
        field_4039: field_6774
    });
    method_5303(var2);
    return true;
};

// 855 obf: bootstrap.bp._irx
SceneManager.method_3751 = () => {
    return field_6775;
};

// 855 obf: bootstrap.bp._iry
SceneManager.method_1323 = () => {
    if (field_6776 === -1) {
        return null;
    } else {
        return field_6775[field_6776];
    }
};

// 855 obf: bootstrap.bp._irz
SceneManager.method_3950 = (arg0: number): void => {
    field_6776 = arg0;
};
// 855 obf: bootstrap.bp.q
method_5303 = SceneManager.method_3950;

// 855 obf: bootstrap.bp._isb
SceneManager.method_3753 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6775.length; var1++) {
        if ((field_6775[var1].method_2577() as { method_2784: () => unknown }).method_2784() === arg0) {
            if (arg1 === false || field_6775[var1].method_3933()) {
                method_5303(var1);
                return true;
            }
        }
    }
    return false;
};

// 855 obf: bootstrap.bp._isd
SceneManager.method_3754 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6775.length; var1++) {
        if ((field_6775[var1].method_2577() as { method_2792: (arg0: unknown) => unknown }).method_2792(arg0)) {
            if (arg1 === false || field_6775[var1].method_3933()) {
                method_5303(var1);
                return true;
            }
        }
    }
    return false;
};

// 855 obf: bootstrap.bp._rw
Object.defineProperty(SceneManager, 'method_124', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_5304();
        if (field_6776 === -1) {
            return;
        }
        field_6775[field_6776].method_124();
    }
});

// 855 obf: bootstrap.bp._iu
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6776 === -1) {
        return 0;
    }
    return field_6775[field_6776].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 855 obf: bootstrap.bp._isf
SceneManager.method_2378 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
    },
    arg3: unknown
): number => {
    if (field_6778 === undefined || (field_6778 as number | typeof arg2) !== arg2) {
        if (field_6776 === -1) {
            method_5312(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_3586 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_3586
            )(arg2);
            if (var1 !== field_6775[field_6776].method_2577()) {
                method_5312(arg2, arg3);
            }
        }
        if (field_6776 === -1) {
            return 0;
        }
        (field_6778 as
            | number
            | {
                  // 855 obf: bootstrap.x
                  x: number;
                  // 855 obf: bootstrap._bmz
                  field_1636: number;
              }
            | undefined) = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 855 obf: bootstrap.bp.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap._bmz
        field_1636: number;
    }
): number => {
    if (field_6776 === -1) {
        return 0;
    }
    field_6766[0] = arg2.x * MapConstants.field_1418;
    field_6766[1] = 0;
    field_6766[2] = arg2.field_1636 * MapConstants.field_1418;
    return field_6775[field_6776].method_2378(arg0, arg1, field_6766);
};
// 855 obf: bootstrap.bp.E
const field_6781 = false;
// 855 obf: bootstrap.bp.u
const field_6782 = false;
// 855 obf: bootstrap.bp.k
const field_6783 = 2;
// 855 obf: bootstrap.bp.D
const field_6784 = [
    Js5Archive.field_399,
    Js5Archive.field_393,
    Js5Archive.field_394,
    Js5Archive.field_409,
    Js5Archive.field_412,
    Js5Archive.field_410
];
// 855 obf: bootstrap.bp.M
const field_6785 = 9 + field_6784.length * 8;
// 855 obf: bootstrap.bp.v
const field_6786 = Packet(field_6785);
// 855 obf: bootstrap.bp.R
let field_6787 = false;
// 855 obf: bootstrap.bp.z
let field_6788: ({ name: number; field_1821: Date; size: number } | undefined)[] | undefined = undefined;
// 855 obf: bootstrap.bp.r
const field_6789 = new LinkedList();
// 855 obf: bootstrap.bp.m
let field_6790 = 0;
// 855 obf: bootstrap.bp.a
let field_6791 = 0;
// 855 obf: bootstrap.bp.e
const field_6792 = 1e3;

// 855 obf: bootstrap.bp.H
method_5304 = () => {
    if (field_6787) {
        const var1 = Date.now();
        if (var1 - field_6791 > field_6792) {
            method_5313();
            field_6791 = var1;
        }
        return;
    }
    if (!field_6779.ready()) {
        return;
    }
    if (field_6788 === undefined) {
        field_6779.method_1545(method_5314, method_5315);
        (field_6788 as
            | ({ name: number; field_1821: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_1821: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 855 obf: bootstrap.bp.x
const method_5313 = (): void => {
    if (field_6790 > Js5Archive.requiredDiskCacheSize) {
        const var1 = field_6789.method_450();
        (field_6789.unlink as ((arg0: typeof var1) => void) & typeof field_6789.unlink)(var1);
        field_6788![(var1 as { name: number }).name] = undefined;
        field_6779.deleteFile((var1 as { name: number }).name);
        field_6790 -= (var1 as { size: number }).size;
    }
};

// 855 obf: bootstrap.bp.Q
const method_5314 = (arg0: ({ name: number; field_1821: Date; size: number } | undefined)[]): void => {
    field_6788 = arg0;
    for (const var1 in field_6788) {
        const var2 = field_6788[var1];
        let var3 = false;
        if (var2!.field_1821 !== undefined) {
            for (let var4 = field_6789.getFirst(); var4 !== null; var4 = field_6789.getNext()) {
                if ((var4 as typeof var4 & { field_1821: unknown }).field_1821 !== undefined && var2!.field_1821.getTime() > (var4 as typeof var4 & { field_1821: { getTime: () => number } }).field_1821.getTime()) {
                    (field_6789.method_447 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6789.method_447)(var2, var4);
                    field_6790 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6789.method_446 as ((arg0: typeof var2) => void) & typeof field_6789.method_446)(var2);
            field_6790 += var2!.size;
        }
    }
    method_5313();
    field_6787 = true;
};

// 855 obf: bootstrap.bp.j
const method_5315 = (): void => {
    field_6787 = true;
};

// 855 obf: bootstrap.bp._isg
SceneManager.method_2612 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6787 || field_6788![arg0] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
        return;
    }
    field_6786.setPos(0);
    field_6786.method_179(field_6783);
    field_6786.method_188(field_6772);
    field_6786.method_188(field_6773.field_1918.method_1625() as number);
    for (let var1 = 0; var1 < field_6784.length; var1++) {
        const var2 = field_6767.method_155(field_6784[var1]);
        if (var2 === null) {
            return;
        }
        field_6786.method_188(var2.method_1589());
        field_6786.method_188(var2.method_1592() as number);
    }
    field_6779.writeFile(arg0, field_6786.getData(), false, undefined, undefined);
    field_6779.writeFile(arg0, arg1, true, method_5306, method_5305);
    field_6788![arg0] = {
        name: arg0,
        field_1821: new Date(),
        size: arg1.byteLength
    };
    field_6790 += arg1.byteLength;
    (field_6789.method_445 as ((arg0: { name: number; field_1821: Date; size: number }) => void) & typeof field_6789.method_445)(
        field_6788![arg0]
    );
    method_5313();
};

// 855 obf: bootstrap.bp.b
method_5305 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bp.h
method_5306 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bp._isi
SceneManager.method_2610 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6787) {
        arg2(arg0);
        return;
    }
    if (field_6788![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6779.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6779.readFile>) &
            typeof field_6779.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_5307(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 855 obf: bootstrap.bp.d
method_5307 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6783) {
        method_5308(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6772) {
        method_5308(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6773.field_1918.method_1625()) {
        method_5308(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6784.length; var5++) {
        const var6 = field_6767.method_155(field_6784[var5]);
        if (var6 === null) {
            method_5308(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1589() || var8 !== var6.method_1592()) {
            method_5308(arg0);
            return undefined;
        }
    }
    return var1;
};

// 855 obf: bootstrap.bp._isj
SceneManager.method_2611 = (arg0: number): void => {
    (field_6789.unlink as typeof field_6789.unlink & Record<string, void>)[`${field_6788![arg0]}`];
    field_6788![arg0] = undefined;
    field_6779.deleteFile(arg0, method_5309, method_5310);
};
// 855 obf: bootstrap.bp.g
method_5308 = SceneManager.method_2611;

// 855 obf: bootstrap.bp.o
method_5309 = (arg0?: unknown): void => {};

// 855 obf: bootstrap.bp.n
method_5310 = (arg0?: unknown): void => {};
