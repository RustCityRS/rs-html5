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

// 822 obf: bootstrap.bcz.z
let method_5401: (arg0: number) => void;
// 822 obf: bootstrap.bcz.F
let method_5402: () => void;
// 822 obf: bootstrap.bcz.b
let method_5403: (arg0?: unknown) => void;
// 822 obf: bootstrap.bcz.g
let method_5404: (arg0?: unknown) => void;
// 822 obf: bootstrap.bcz.d
let method_5405: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 822 obf: bootstrap.bcz.q
let method_5406: (arg0: number) => void;
// 822 obf: bootstrap.bcz.n
let method_5407: (arg0?: unknown) => void;
// 822 obf: bootstrap.bcz.m
let method_5408: (arg0?: unknown) => void;

// Candidate method: _inf = destroyWorlds
// Candidate method: _inh = destroyWorldMapWorlds
// Candidate method: _inx = createWorldFromWorldArea
// Candidate method: _iol = setActiveWorldByAreaID
// Candidate method: _iom = setActiveWorldByCoord

// 822 obf: bootstrap.bcz.I
const field_7045 = new Float32Array(3);

// 822 obf: bootstrap.bcz.O
let field_7046: typeof Js5ResourceProvider;
// 822 obf: bootstrap.bcz.P
let field_7047: typeof RT7Core;
// 822 obf: bootstrap.bcz.C
let field_7048: typeof ConfigProvider;
// 822 obf: bootstrap.bcz.r
let field_7049: typeof AssetBuilder;
// 822 obf: bootstrap.bcz.o
let field_7050: AssetBuilder2;
// 822 obf: bootstrap.bcz.E
let field_7051: number;
// 822 obf: bootstrap.bcz.J
let field_7052: ClientOptions;

// 822 obf: bootstrap.bcz.K
let field_7053: unknown = undefined;

// 822 obf: bootstrap.bcz.y
let field_7054 = new Array<{
    // 822 obf: bootstrap._jk
    method_150: () => void;

    // 822 obf: bootstrap._usy
    method_3994: () => unknown;

    // 822 obf: bootstrap._usj
    method_3303: () => unknown;

    // 822 obf: bootstrap._rt
    method_196: () => void;

    // 822 obf: bootstrap._jf
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 822 obf: bootstrap._ion
    method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 822 obf: bootstrap.bcz.h
let field_7055 = -1;
// 822 obf: bootstrap.bcz.c
let field_7056: number | undefined = undefined;
// 822 obf: bootstrap.bcz.G
let field_7057: number | undefined = undefined;
// 822 obf: bootstrap.bcz.A
let field_7058: ReturnType<NonNullable<typeof DiskCache>>;

// 822 obf: bootstrap.bcz.M
// 822 obf: bootstrap.bcz
export class SceneManager {
    private constructor() {}

    // 822 obf: bootstrap.bcz._ckr
    static method_2034(): { field_1042: { method_1027: () => unknown } } {
        return field_7052;
    }

    // 822 obf: bootstrap.bcz._ind
    static method_3024(arg0: unknown): void {
        field_7053 = arg0;
    }

    // 822 obf: bootstrap.bcz._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: typeof RT7Core,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_7046 = arg0;
        field_7047 = arg1;
        field_7048 = arg2;
        field_7049 = arg3;
        field_7050 = arg4;
        field_7051 = arg5;
        field_7052 = arg6;
        (WorldMapAreas.method_1 as ((arg0: typeof field_7046) => void) & typeof WorldMapAreas.method_1)(field_7046);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = new FileSystemFileAPI(field_7046.method_1459() + '-scenecache', GameShell.method_1013().method_968());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_7046.method_1459() + '-scenecache', GameShell.method_1013().method_968());
        } else {
            throw new Error('1024 ');
        }

        field_7058 = DiskCache(
            var1 as
                | {
                      method_37: () => void;
                      method_35: () => unknown;
                      method_36: () => void;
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
                      method_33: (arg0: () => void, arg1: unknown) => void;
                      method_38: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 822 obf: bootstrap.bcz._inf
    static method_3281(): void {
        for (let var1 = 0; var1 < field_7054.length; var1++) {
            field_7054[var1].method_150();
        }
        field_7054 = new Array<{
            // 822 obf: bootstrap._jk
            method_150: () => void;

            // 822 obf: bootstrap._usy
            method_3994: () => unknown;

            // 822 obf: bootstrap._usj
            method_3303: () => unknown;

            // 822 obf: bootstrap._rt
            method_196: () => void;

            // 822 obf: bootstrap._jf
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 822 obf: bootstrap._ion
            method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_7055 = -1;
        field_7056 = undefined;
    }

    // 822 obf: bootstrap.bcz._inh
    static method_3933: () => void;

    // 822 obf: bootstrap.bcz._ini
    static method_3930: () => void;

    // 822 obf: bootstrap.bcz._inj
    static method_3931: () => void;

    // 822 obf: bootstrap.bcz._ink
    static method_3936: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 822 obf: bootstrap.bcz._inr
    static method_4039: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 822 obf: bootstrap.bcz._inx
    static method_3282: (
        arg0: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 822 obf: bootstrap.bcz._ioe
    static method_3377: (
        arg0: {
            // 822 obf: bootstrap.x
            x: unknown;
            // 822 obf: bootstrap._bnc
            field_1519: unknown;
        },
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5?: boolean
    ) => boolean;

    // 822 obf: bootstrap.bcz._iog
    static method_3932: () => {
        method_150: () => void;
        method_3994: () => unknown;
        method_3303: () => unknown;
        method_196: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 822 obf: bootstrap.bcz._ioi
    static method_1810: () => {
        // 822 obf: bootstrap._jk
        method_150: () => void;

        // 822 obf: bootstrap._usy
        method_3994: () => unknown;

        // 822 obf: bootstrap._usj
        method_3303: () => unknown;

        // 822 obf: bootstrap._rt
        method_196: () => void;

        // 822 obf: bootstrap._jf
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 822 obf: bootstrap._ion
        method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 822 obf: bootstrap.bcz._iok
    static method_4040: (arg0: number) => void;

    // 822 obf: bootstrap.bcz._iol
    static method_3934: (arg0: unknown, arg1?: boolean) => boolean;

    // 822 obf: bootstrap.bcz._iom
    static method_3935: (arg0: unknown, arg1?: boolean) => boolean;

    // 822 obf: bootstrap.bcz._rt
    static method_196: () => undefined;

    // 822 obf: bootstrap.bcz._jf
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 822 obf: bootstrap.bcz._ion
    static method_2182: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
        },
        arg3: unknown
    ) => number;

    // 822 obf: bootstrap.bcz.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap.x
            x: number;
            // 822 obf: bootstrap._bnc
            field_1519: number;
        }
    ) => number;

    // 822 obf: bootstrap.bcz._ior
    static method_2125: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 822 obf: bootstrap.bcz._iou
    static method_2123: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 822 obf: bootstrap.bcz._iov
    static method_2124: (arg0: number) => void;
}
// 822 obf: bootstrap.bcz.N
const method_5409 = SceneManager.method_3281;

// 822 obf: bootstrap.bcz._inh
SceneManager.method_3933 = (): void => {
    for (let var1 = 0; var1 < field_7054.length; var1++) {
        if (field_7054[var1].method_3994()) {
            field_7054[var1].method_150();
            field_7054.splice(var1, 1);
            if (field_7055 >= var1) {
                field_7055--;
            }
            if (field_7056 !== undefined && field_7056 >= var1) {
                field_7056--;
            }
            var1--;
        }
    }
};

// 822 obf: bootstrap.bcz._ini
SceneManager.method_3930 = (): void => {
    field_7056 = field_7055;
};

// 822 obf: bootstrap.bcz._inj
SceneManager.method_3931 = (): void => {
    field_7055 = field_7056!;
    field_7056 = undefined;
};

// 822 obf: bootstrap.bcz._ink
SceneManager.method_3936 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_2312(arg0);
    if (var1 === undefined) {
        throw new Error('1025 ' + arg0 + '1025 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_5409();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2304();
    }
    const var3 = field_7054.length;
    (field_7054[var3] as
        | {
              // 822 obf: bootstrap._jk
              method_150: () => void;

              // 822 obf: bootstrap._usy
              method_3994: () => unknown;

              // 822 obf: bootstrap._usj
              method_3303: () => unknown;

              // 822 obf: bootstrap._rt
              method_196: () => void;

              // 822 obf: bootstrap._jf
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 822 obf: bootstrap._ion
              method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_236: field_7047,
        js5ResourceProvider: field_7046,
        field_1488: field_7048,
        field_1503: field_7049,
        field_4164: var1,
        field_2799: var2,
        field_551: arg1,
        field_4165: BuildMode.field_52,
        field_4166: field_7053,
        field_4250: arg3
    });
    method_5401(var3);
    return true;
};

// 822 obf: bootstrap.bcz._inr
SceneManager.method_4039 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_2311(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('1026 ' + arg0 + '1026 ');
    }
    if (arg2) {
        method_5409();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2304();
    }
    const var3 = field_7054.length;
    (field_7054[var3] as
        | {
              // 822 obf: bootstrap._jk
              method_150: () => void;

              // 822 obf: bootstrap._usy
              method_3994: () => unknown;

              // 822 obf: bootstrap._usj
              method_3303: () => unknown;

              // 822 obf: bootstrap._rt
              method_196: () => void;

              // 822 obf: bootstrap._jf
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 822 obf: bootstrap._ion
              method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_236: field_7047,
        js5ResourceProvider: field_7046,
        field_1488: field_7048,
        field_1503: field_7049,
        field_3827: field_7050,
        field_4164: var1,
        field_2799: var2,
        field_551: arg1,
        field_4165: BuildMode.field_52,
        field_4166: field_7053,
        field_4250: arg3
    });
    method_5401(var3);
    return true;
};

// 822 obf: bootstrap.bcz._inx
SceneManager.method_3282 = (
    arg0: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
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
        WorldMapAreas.method_2310 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_2310
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_2800: arg0.x,
            field_2801: arg0.field_1519,
            field_2802: MapConstants.field_1144 * 2
        });
    }
    if (arg2) {
        method_5409();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_2304();
    }
    const var3 = field_7054.length;
    (field_7054[var3] as
        | {
              // 822 obf: bootstrap._jk
              method_150: () => void;

              // 822 obf: bootstrap._usy
              method_3994: () => unknown;

              // 822 obf: bootstrap._usj
              method_3303: () => unknown;

              // 822 obf: bootstrap._rt
              method_196: () => void;

              // 822 obf: bootstrap._jf
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 822 obf: bootstrap._ion
              method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_236: field_7047,
        js5ResourceProvider: field_7046,
        field_1488: field_7048,
        field_1503: field_7049,
        field_3827: field_7050,
        field_4164: var1,
        field_2799: var2,
        field_551: arg1,
        field_4165: BuildMode.field_52,
        field_4166: field_7053,
        field_4250: arg3
    });
    method_5401(var3);
    return true;
};
// 822 obf: bootstrap.bcz.H
const method_5410 = SceneManager.method_3282;

// 822 obf: bootstrap.bcz._ioe
SceneManager.method_3377 = (
    arg0: {
        // 822 obf: bootstrap.x
        x: unknown;
        // 822 obf: bootstrap._bnc
        field_1519: unknown;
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
        WorldMapAreaMetadata as (new (arg0: { field_2800: unknown; field_2801: unknown; field_2802: number }) => WorldMapAreaMetadata) &
            typeof WorldMapAreaMetadata
    )({
        field_2800: arg0.x,
        field_2801: arg0.field_1519,
        field_2802: arg1 * MapConstants.field_1132
    });
    if (arg5) {
        method_5409();
    }
    const var2 = field_7054.length;
    (field_7054[var2] as
        | {
              // 822 obf: bootstrap._jk
              method_150: () => void;

              // 822 obf: bootstrap._usy
              method_3994: () => unknown;

              // 822 obf: bootstrap._usj
              method_3303: () => unknown;

              // 822 obf: bootstrap._rt
              method_196: () => void;

              // 822 obf: bootstrap._jf
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 822 obf: bootstrap._ion
              method_2182: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_236: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1488: unknown;
            field_1503: unknown;
            field_3827: unknown;
            field_4164: WorldMapAreaMetadata;
            field_2799: unknown;
            field_551: unknown;
            field_4165: unknown;
            field_4166: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_236: field_7047,
        js5ResourceProvider: field_7046,
        field_1488: field_7048,
        field_1503: field_7049,
        field_3827: field_7050,
        field_4164: var1,
        field_2799: arg2,
        field_551: arg3,
        field_4165: arg4,
        field_4166: field_7053
    });
    method_5401(var2);
    return true;
};

// 822 obf: bootstrap.bcz._iog
SceneManager.method_3932 = () => {
    return field_7054;
};

// 822 obf: bootstrap.bcz._ioi
SceneManager.method_1810 = () => {
    if (field_7055 === -1) {
        return null;
    } else {
        return field_7054[field_7055];
    }
};

// 822 obf: bootstrap.bcz._iok
SceneManager.method_4040 = (arg0: number): void => {
    field_7055 = arg0;
};
// 822 obf: bootstrap.bcz.z
method_5401 = SceneManager.method_4040;

// 822 obf: bootstrap.bcz._iol
SceneManager.method_3934 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_7054.length; var1++) {
        if ((field_7054[var1].method_3303() as { method_2295: () => unknown }).method_2295() === arg0) {
            if (arg1 === false || field_7054[var1].method_3994()) {
                method_5401(var1);
                return true;
            }
        }
    }
    return false;
};

// 822 obf: bootstrap.bcz._iom
SceneManager.method_3935 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_7054.length; var1++) {
        if ((field_7054[var1].method_3303() as { method_2305: (arg0: unknown) => unknown }).method_2305(arg0)) {
            if (arg1 === false || field_7054[var1].method_3994()) {
                method_5401(var1);
                return true;
            }
        }
    }
    return false;
};

// 822 obf: bootstrap.bcz._rt
Object.defineProperty(SceneManager, 'method_196', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_5402();
        if (field_7055 === -1) {
            return;
        }
        field_7054[field_7055].method_196();
    }
});

// 822 obf: bootstrap.bcz._jf
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_7055 === -1) {
        return 0;
    }
    return field_7054[field_7055].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 822 obf: bootstrap.bcz._ion
SceneManager.method_2182 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
    },
    arg3: unknown
): number => {
    if (field_7057 === undefined || (field_7057 as number | typeof arg2) !== arg2) {
        if (field_7055 === -1) {
            method_5410(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_2310 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_2310
            )(arg2);
            if (var1 !== field_7054[field_7055].method_3303()) {
                method_5410(arg2, arg3);
            }
        }
        if (field_7055 === -1) {
            return 0;
        }
        (field_7057 as
            | number
            | {
                  // 822 obf: bootstrap.x
                  x: number;
                  // 822 obf: bootstrap._bnc
                  field_1519: number;
              }
            | undefined) = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 822 obf: bootstrap.bcz.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap.x
        x: number;
        // 822 obf: bootstrap._bnc
        field_1519: number;
    }
): number => {
    if (field_7055 === -1) {
        return 0;
    }
    field_7045[0] = arg2.x * MapConstants.field_1133;
    field_7045[1] = 0;
    field_7045[2] = arg2.field_1519 * MapConstants.field_1133;
    return field_7054[field_7055].method_2182(arg0, arg1, field_7045);
};
// 822 obf: bootstrap.bcz.D
const field_7060 = false;
// 822 obf: bootstrap.bcz.t
const field_7061 = false;
// 822 obf: bootstrap.bcz.j
const field_7062 = 2;
// 822 obf: bootstrap.bcz.B
const field_7063 = [
    Js5Archive.field_574,
    Js5Archive.field_567,
    Js5Archive.field_568,
    Js5Archive.field_584,
    Js5Archive.field_587,
    Js5Archive.field_585
];
// 822 obf: bootstrap.bcz.L
const field_7064 = 9 + field_7063.length * 8;
// 822 obf: bootstrap.bcz.u
const field_7065 = new Packet(field_7064);
// 822 obf: bootstrap.bcz.R
let field_7066 = false;
// 822 obf: bootstrap.bcz.x
let field_7067: ({ name: number; field_1423: Date; size: number } | undefined)[] | undefined = undefined;
// 822 obf: bootstrap.bcz.s
const field_7068 = new LinkedList();
// 822 obf: bootstrap.bcz.k
let field_7069 = 0;
// 822 obf: bootstrap.bcz.a
let field_7070 = 0;
// 822 obf: bootstrap.bcz.e
const field_7071 = 1e3;

// 822 obf: bootstrap.bcz.F
method_5402 = () => {
    if (field_7066) {
        const var1 = Date.now();
        if (var1 - field_7070 > field_7071) {
            method_5411();
            field_7070 = var1;
        }
        return;
    }
    if (!field_7058.ready()) {
        return;
    }
    if (field_7067 === undefined) {
        field_7058.method_38(method_5412, method_5413);
        (field_7067 as
            | ({ name: number; field_1423: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_1423: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 822 obf: bootstrap.bcz.v
const method_5411 = (): void => {
    if (field_7069 > Js5Archive.requiredDiskCacheSize) {
        const var1 = field_7068.method_482();
        (field_7068.unlink as ((arg0: typeof var1) => void) & typeof field_7068.unlink)(var1);
        field_7067![(var1 as { name: number }).name] = undefined;
        field_7058.deleteFile((var1 as { name: number }).name);
        field_7069 -= (var1 as { size: number }).size;
    }
};

// 822 obf: bootstrap.bcz.Q
const method_5412 = (arg0: ({ name: number; field_1423: Date; size: number } | undefined)[]): void => {
    field_7067 = arg0;
    for (const var1 in field_7067) {
        const var2 = field_7067[var1];
        let var3 = false;
        if (var2!.field_1423 !== undefined) {
            for (let var4 = field_7068.method_474(); var4 !== null; var4 = field_7068.method_475()) {
                if ((var4 as typeof var4 & { field_1423: unknown }).field_1423 !== undefined && var2!.field_1423.getTime() > (var4 as typeof var4 & { field_1423: { getTime: () => number } }).field_1423.getTime()) {
                    (field_7068.method_479 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_7068.method_479)(var2, var4);
                    field_7069 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_7068.method_478 as ((arg0: typeof var2) => void) & typeof field_7068.method_478)(var2);
            field_7069 += var2!.size;
        }
    }
    method_5411();
    field_7066 = true;
};

// 822 obf: bootstrap.bcz.i
const method_5413 = (): void => {
    field_7066 = true;
};

// 822 obf: bootstrap.bcz._ior
SceneManager.method_2125 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_7066 || field_7067![arg0] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
        return;
    }
    field_7065.setPos(0);
    field_7065.method_119(field_7062);
    field_7065.method_120(field_7051);
    field_7065.method_120(field_7052.field_1042.method_1027() as number);
    for (let var1 = 0; var1 < field_7063.length; var1++) {
        const var2 = field_7046.method_146(field_7063[var1]);
        if (var2 === null) {
            return;
        }
        field_7065.method_120(var2.method_1442());
        field_7065.method_120(var2.method_1444() as number);
    }
    field_7058.writeFile(arg0, field_7065.getData(), false, undefined, undefined);
    field_7058.writeFile(arg0, arg1, true, method_5404, method_5403);
    field_7067![arg0] = {
        name: arg0,
        field_1423: new Date(),
        size: arg1.byteLength
    };
    field_7069 += arg1.byteLength;
    (field_7068.method_477 as ((arg0: { name: number; field_1423: Date; size: number }) => void) & typeof field_7068.method_477)(
        field_7067![arg0]
    );
    method_5411();
};

// 822 obf: bootstrap.bcz.b
method_5403 = (arg0?: unknown): void => {};

// 822 obf: bootstrap.bcz.g
method_5404 = (arg0?: unknown): void => {};

// 822 obf: bootstrap.bcz._iou
SceneManager.method_2123 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_7066) {
        arg2(arg0);
        return;
    }
    if (field_7067![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_7058.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_7058.readFile>) &
            typeof field_7058.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_5405(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 822 obf: bootstrap.bcz.d
method_5405 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_7062) {
        method_5406(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_7051) {
        method_5406(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_7052.field_1042.method_1027()) {
        method_5406(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_7063.length; var5++) {
        const var6 = field_7046.method_146(field_7063[var5]);
        if (var6 === null) {
            method_5406(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1442() || var8 !== var6.method_1444()) {
            method_5406(arg0);
            return undefined;
        }
    }
    return var1;
};

// 822 obf: bootstrap.bcz._iov
SceneManager.method_2124 = (arg0: number): void => {
    (field_7068.unlink as typeof field_7068.unlink & Record<string, void>)[`${field_7067![arg0]}`];
    field_7067![arg0] = undefined;
    field_7058.deleteFile(arg0, method_5407, method_5408);
};
// 822 obf: bootstrap.bcz.q
method_5406 = SceneManager.method_2124;

// 822 obf: bootstrap.bcz.n
method_5407 = (arg0?: unknown): void => {};

// 822 obf: bootstrap.bcz.m
method_5408 = (arg0?: unknown): void => {};
