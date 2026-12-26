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

// 831 obf: bootstrap.sr.E
let method_4892: (arg0: number) => void;
// 831 obf: bootstrap.sr.F
let method_4893: () => void;
// 831 obf: bootstrap.sr.b
let method_4894: (arg0?: unknown) => void;
// 831 obf: bootstrap.sr.i
let method_4895: (arg0?: unknown) => void;
// 831 obf: bootstrap.sr.g
let method_4896: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 831 obf: bootstrap.sr.z
let method_4897: (arg0: number) => void;
// 831 obf: bootstrap.sr.q
let method_4898: (arg0?: unknown) => void;
// 831 obf: bootstrap.sr.o
let method_4899: (arg0?: unknown) => void;

// Candidate method: _itb = destroyWorlds
// Candidate method: _itc = destroyWorldMapWorlds
// Candidate method: _itr = createWorldFromWorldArea
// Candidate method: _iud = setActiveWorldByAreaID
// Candidate method: _iue = setActiveWorldByCoord

// 831 obf: bootstrap.sr.H
const field_6327 = new Float32Array(3);

// 831 obf: bootstrap.sr.N
let field_6328: typeof Js5ResourceProvider;
// 831 obf: bootstrap.sr.Q
let field_6329: typeof RT7Core;
// 831 obf: bootstrap.sr.D
let field_6330: typeof ConfigProvider;
// 831 obf: bootstrap.sr.e
let field_6331: typeof AssetBuilder;
// 831 obf: bootstrap.sr.d
let field_6332: AssetBuilder2;
// 831 obf: bootstrap.sr.C
let field_6333: number;
// 831 obf: bootstrap.sr.I
let field_6334: ClientOptions;

// 831 obf: bootstrap.sr.M
let field_6335: unknown = undefined;

// 831 obf: bootstrap.sr.x
let field_6336 = new Array<{
    // 831 obf: bootstrap._je
    method_420: () => void;

    // 831 obf: bootstrap._vdh
    method_3482: () => unknown;

    // 831 obf: bootstrap._vcs
    method_2429: () => unknown;

    // 831 obf: bootstrap._sg
    method_434: () => void;

    // 831 obf: bootstrap._iv
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 831 obf: bootstrap._iuf
    method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 831 obf: bootstrap.sr.j
let field_6337 = -1;
// 831 obf: bootstrap.sr.c
let field_6338: number | undefined = undefined;
// 831 obf: bootstrap.sr.G
let field_6339:
    | {
          // 831 obf: bootstrap.x
          x: number;
          // 831 obf: bootstrap._bob
          field_1989: number;
      }
    | undefined = undefined;
// 831 obf: bootstrap.sr.y
let field_6340: ReturnType<NonNullable<typeof DiskCache>>;

// 831 obf: bootstrap.sr.L
// 831 obf: bootstrap.sr
export class SceneManager {
    private constructor() {}

    // 831 obf: bootstrap.sr._clk
    static method_2743(): { field_1894: { method_335: () => unknown } } {
        return field_6334;
    }

    // 831 obf: bootstrap.sr._isz
    static method_3504(arg0: unknown): void {
        field_6335 = arg0;
    }

    // 831 obf: bootstrap.sr._bg
    static method_21(
        arg0: typeof Js5ResourceProvider,
        arg1: typeof RT7Core,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6328 = arg0;
        field_6329 = arg1;
        field_6330 = arg2;
        field_6331 = arg3;
        field_6332 = arg4;
        field_6333 = arg5;
        field_6334 = arg6;
        (WorldMapAreas.method_21 as ((arg0: typeof field_6328) => void) & typeof WorldMapAreas.method_21)(field_6328);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemSupported: () => unknown }).isFileSystemSupported()) {
            var1 = new FileSystemFileAPI(field_6328.method_1439() + '-scenecache', GameShell.method_138().method_70());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_6328.method_1439() + '-scenecache', GameShell.method_138().method_70());
        } else {
            throw new Error('287 ');
        }

        field_6340 = DiskCache(
            var1 as
                | {
                      method_1146: () => void;
                      method_1147: () => unknown;
                      method_1148: () => void;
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
                      method_154: (arg0: () => void, arg1: unknown) => void;
                      method_1145: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 831 obf: bootstrap.sr._itb
    static method_3064(): void {
        for (let var1 = 0; var1 < field_6336.length; var1++) {
            field_6336[var1].method_420();
        }
        field_6336 = new Array<{
            // 831 obf: bootstrap._je
            method_420: () => void;

            // 831 obf: bootstrap._vdh
            method_3482: () => unknown;

            // 831 obf: bootstrap._vcs
            method_2429: () => unknown;

            // 831 obf: bootstrap._sg
            method_434: () => void;

            // 831 obf: bootstrap._iv
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 831 obf: bootstrap._iuf
            method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6337 = -1;
        field_6338 = undefined;
    }

    // 831 obf: bootstrap.sr._itc
    static method_3505: () => void;

    // 831 obf: bootstrap.sr._ite
    static method_3506: () => void;

    // 831 obf: bootstrap.sr._itf
    static method_3507: () => void;

    // 831 obf: bootstrap.sr._ith
    static method_3508: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 831 obf: bootstrap.sr._itq
    static method_3509: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 831 obf: bootstrap.sr._itr
    static method_3065: (
        arg0: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 831 obf: bootstrap.sr._itx
    static method_3510: (
        arg0: {
            // 831 obf: bootstrap.x
            x: unknown;
            // 831 obf: bootstrap._bob
            field_1989: unknown;
        },
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5?: boolean
    ) => boolean;

    // 831 obf: bootstrap.sr._itz
    static method_3511: () => {
        method_420: () => void;
        method_3482: () => unknown;
        method_2429: () => unknown;
        method_434: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 831 obf: bootstrap.sr._iua
    static method_1811: () => {
        // 831 obf: bootstrap._je
        method_420: () => void;

        // 831 obf: bootstrap._vdh
        method_3482: () => unknown;

        // 831 obf: bootstrap._vcs
        method_2429: () => unknown;

        // 831 obf: bootstrap._sg
        method_434: () => void;

        // 831 obf: bootstrap._iv
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 831 obf: bootstrap._iuf
        method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 831 obf: bootstrap.sr._iub
    static method_3512: (arg0: number) => void;

    // 831 obf: bootstrap.sr._iud
    static method_3513: (arg0: unknown, arg1?: boolean) => boolean;

    // 831 obf: bootstrap.sr._iue
    static method_3514: (arg0: unknown, arg1?: boolean) => boolean;

    // 831 obf: bootstrap.sr._sg
    static method_434: () => undefined;

    // 831 obf: bootstrap.sr._iv
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 831 obf: bootstrap.sr._iuf
    static method_140: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
        },
        arg3: unknown
    ) => number;

    // 831 obf: bootstrap.sr.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap.x
            x: number;
            // 831 obf: bootstrap._bob
            field_1989: number;
        }
    ) => number;

    // 831 obf: bootstrap.sr._iuh
    static method_3418: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 831 obf: bootstrap.sr._iul
    static method_3416: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 831 obf: bootstrap.sr._ium
    static method_3417: (arg0: number) => void;
}
// 831 obf: bootstrap.sr.R
const method_4900 = SceneManager.method_3064;

// 831 obf: bootstrap.sr._itc
SceneManager.method_3505 = (): void => {
    for (let var1 = 0; var1 < field_6336.length; var1++) {
        if (field_6336[var1].method_3482()) {
            field_6336[var1].method_420();
            field_6336.splice(var1, 1);
            if (field_6337 >= var1) {
                field_6337--;
            }
            if (field_6338 !== undefined && field_6338 >= var1) {
                field_6338--;
            }
            var1--;
        }
    }
};

// 831 obf: bootstrap.sr._ite
SceneManager.method_3506 = (): void => {
    field_6338 = field_6337;
};

// 831 obf: bootstrap.sr._itf
SceneManager.method_3507 = (): void => {
    field_6337 = field_6338!;
    field_6338 = undefined;
};

// 831 obf: bootstrap.sr._ith
SceneManager.method_3508 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3224(arg0);
    if (var1 === undefined) {
        throw new Error('288 ' + arg0 + '288 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_4900();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3218();
    }
    const var3 = field_6336.length;
    (field_6336[var3] as
        | {
              // 831 obf: bootstrap._je
              method_420: () => void;

              // 831 obf: bootstrap._vdh
              method_3482: () => unknown;

              // 831 obf: bootstrap._vcs
              method_2429: () => unknown;

              // 831 obf: bootstrap._sg
              method_434: () => void;

              // 831 obf: bootstrap._iv
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 831 obf: bootstrap._iuf
              method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_936: field_6329,
        js5ResourceProvider: field_6328,
        field_1946: field_6330,
        field_1973: field_6331,
        field_3835: var1,
        field_3614: var2,
        field_1108: arg1,
        field_3836: BuildMode.field_1234,
        field_3838: field_6335,
        field_3839: arg3
    });
    method_4892(var3);
    return true;
};

// 831 obf: bootstrap.sr._itq
SceneManager.method_3509 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3223(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('289 ' + arg0 + '289 ');
    }
    if (arg2) {
        method_4900();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3218();
    }
    const var3 = field_6336.length;
    (field_6336[var3] as
        | {
              // 831 obf: bootstrap._je
              method_420: () => void;

              // 831 obf: bootstrap._vdh
              method_3482: () => unknown;

              // 831 obf: bootstrap._vcs
              method_2429: () => unknown;

              // 831 obf: bootstrap._sg
              method_434: () => void;

              // 831 obf: bootstrap._iv
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 831 obf: bootstrap._iuf
              method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_936: field_6329,
        js5ResourceProvider: field_6328,
        field_1946: field_6330,
        field_1973: field_6331,
        field_3837: field_6332,
        field_3835: var1,
        field_3614: var2,
        field_1108: arg1,
        field_3836: BuildMode.field_1234,
        field_3838: field_6335,
        field_3839: arg3
    });
    method_4892(var3);
    return true;
};

// 831 obf: bootstrap.sr._itr
SceneManager.method_3065 = (
    arg0: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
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
        WorldMapAreas.method_3222 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_3222
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_3615: arg0.x,
            field_3616: arg0.field_1989,
            field_3617: MapConstants.field_923 * 2
        });
    }
    if (arg2) {
        method_4900();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3218();
    }
    const var3 = field_6336.length;
    (field_6336[var3] as
        | {
              // 831 obf: bootstrap._je
              method_420: () => void;

              // 831 obf: bootstrap._vdh
              method_3482: () => unknown;

              // 831 obf: bootstrap._vcs
              method_2429: () => unknown;

              // 831 obf: bootstrap._sg
              method_434: () => void;

              // 831 obf: bootstrap._iv
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 831 obf: bootstrap._iuf
              method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_936: field_6329,
        js5ResourceProvider: field_6328,
        field_1946: field_6330,
        field_1973: field_6331,
        field_3837: field_6332,
        field_3835: var1,
        field_3614: var2,
        field_1108: arg1,
        field_3836: BuildMode.field_1234,
        field_3838: field_6335,
        field_3839: arg3
    });
    method_4892(var3);
    return true;
};
// 831 obf: bootstrap.sr.J
const method_4901 = SceneManager.method_3065;

// 831 obf: bootstrap.sr._itx
SceneManager.method_3510 = (
    arg0: {
        // 831 obf: bootstrap.x
        x: unknown;
        // 831 obf: bootstrap._bob
        field_1989: unknown;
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
        WorldMapAreaMetadata as (new (arg0: { field_3615: unknown; field_3616: unknown; field_3617: number }) => WorldMapAreaMetadata) &
            typeof WorldMapAreaMetadata
    )({
        field_3615: arg0.x,
        field_3616: arg0.field_1989,
        field_3617: arg1 * MapConstants.field_911
    });
    if (arg5) {
        method_4900();
    }
    const var2 = field_6336.length;
    (field_6336[var2] as
        | {
              // 831 obf: bootstrap._je
              method_420: () => void;

              // 831 obf: bootstrap._vdh
              method_3482: () => unknown;

              // 831 obf: bootstrap._vcs
              method_2429: () => unknown;

              // 831 obf: bootstrap._sg
              method_434: () => void;

              // 831 obf: bootstrap._iv
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 831 obf: bootstrap._iuf
              method_140: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_936: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1946: unknown;
            field_1973: unknown;
            field_3837: unknown;
            field_3835: WorldMapAreaMetadata;
            field_3614: unknown;
            field_1108: unknown;
            field_3836: unknown;
            field_3838: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_936: field_6329,
        js5ResourceProvider: field_6328,
        field_1946: field_6330,
        field_1973: field_6331,
        field_3837: field_6332,
        field_3835: var1,
        field_3614: arg2,
        field_1108: arg3,
        field_3836: arg4,
        field_3838: field_6335
    });
    method_4892(var2);
    return true;
};

// 831 obf: bootstrap.sr._itz
SceneManager.method_3511 = () => {
    return field_6336;
};

// 831 obf: bootstrap.sr._iua
SceneManager.method_1811 = () => {
    if (field_6337 === -1) {
        return null;
    } else {
        return field_6336[field_6337];
    }
};

// 831 obf: bootstrap.sr._iub
SceneManager.method_3512 = (arg0: number): void => {
    field_6337 = arg0;
};
// 831 obf: bootstrap.sr.E
method_4892 = SceneManager.method_3512;

// 831 obf: bootstrap.sr._iud
SceneManager.method_3513 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6336.length; var1++) {
        if ((field_6336[var1].method_2429() as { method_3210: () => unknown }).method_3210() === arg0) {
            if (arg1 === false || field_6336[var1].method_3482()) {
                method_4892(var1);
                return true;
            }
        }
    }
    return false;
};

// 831 obf: bootstrap.sr._iue
SceneManager.method_3514 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6336.length; var1++) {
        if ((field_6336[var1].method_2429() as { method_3219: (arg0: unknown) => unknown }).method_3219(arg0)) {
            if (arg1 === false || field_6336[var1].method_3482()) {
                method_4892(var1);
                return true;
            }
        }
    }
    return false;
};

// 831 obf: bootstrap.sr._sg
Object.defineProperty(SceneManager, 'method_434', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_4893();
        if (field_6337 === -1) {
            return;
        }
        field_6336[field_6337].method_434();
    }
});

// 831 obf: bootstrap.sr._iv
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6337 === -1) {
        return 0;
    }
    return field_6336[field_6337].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 831 obf: bootstrap.sr._iuf
SceneManager.method_140 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
    },
    arg3: unknown
): number => {
    if (field_6339 === undefined || field_6339 !== arg2) {
        if (field_6337 === -1) {
            method_4901(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_3222 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_3222
            )(arg2);
            if (var1 !== field_6336[field_6337].method_2429()) {
                method_4901(arg2, arg3);
            }
        }
        if (field_6337 === -1) {
            return 0;
        }
        field_6339 = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 831 obf: bootstrap.sr.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap.x
        x: number;
        // 831 obf: bootstrap._bob
        field_1989: number;
    }
): number => {
    if (field_6337 === -1) {
        return 0;
    }
    field_6327[0] = arg2.x * MapConstants.field_912;
    field_6327[1] = 0;
    field_6327[2] = arg2.field_1989 * MapConstants.field_912;
    return field_6336[field_6337].method_140(arg0, arg1, field_6327);
};
// 831 obf: bootstrap.sr.B
const field_6342 = false;
// 831 obf: bootstrap.sr.s
const field_6343 = false;
// 831 obf: bootstrap.sr.m
const field_6344 = 2;
// 831 obf: bootstrap.sr.A
const field_6345 = [
    Js5Archive.field_1069,
    Js5Archive.field_1062,
    Js5Archive.field_1063,
    Js5Archive.field_1079,
    Js5Archive.field_1082,
    Js5Archive.field_1080
];
// 831 obf: bootstrap.sr.K
const field_6346 = 9 + field_6345.length * 8;
// 831 obf: bootstrap.sr.t
const field_6347 = new Packet(field_6346);
// 831 obf: bootstrap.sr.P
let field_6348 = false;
// 831 obf: bootstrap.sr.v
let field_6349: ({ name: number; field_1646: Date; size: number } | undefined)[] | undefined = undefined;
// 831 obf: bootstrap.sr.r
const field_6350 = new LinkedList();
// 831 obf: bootstrap.sr.n
let field_6351 = 0;
// 831 obf: bootstrap.sr.a
let field_6352 = 0;
// 831 obf: bootstrap.sr.h
const field_6353 = 1e3;

// 831 obf: bootstrap.sr.F
method_4893 = () => {
    if (field_6348) {
        const var1 = Date.now();
        if (var1 - field_6352 > field_6353) {
            method_4902();
            field_6352 = var1;
        }
        return;
    }
    if (!field_6340.ready()) {
        return;
    }
    if (field_6349 === undefined) {
        field_6340.method_1145(method_4903, method_4904);
        (field_6349 as
            | ({ name: number; field_1646: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_1646: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 831 obf: bootstrap.sr.u
const method_4902 = (): void => {
    if (field_6351 > Js5Archive.requiredDiskCacheSize) {
        const var1 = field_6350.method_156();
        (field_6350.unlink as ((arg0: typeof var1) => void) & typeof field_6350.unlink)(var1);
        field_6349![(var1 as { name: number }).name] = undefined;
        field_6340.deleteFile((var1 as { name: number }).name);
        field_6351 -= (var1 as { size: number }).size;
    }
};

// 831 obf: bootstrap.sr.O
const method_4903 = (arg0: ({ name: number; field_1646: Date; size: number } | undefined)[]): void => {
    field_6349 = arg0;
    for (const var1 in field_6349) {
        const var2 = field_6349[var1];
        let var3 = false;
        if (var2!.field_1646 !== undefined) {
            for (let var4 = field_6350.getFirst(); var4 !== null; var4 = field_6350.getNext()) {
                if ((var4 as typeof var4 & { field_1646: unknown }).field_1646 !== undefined && var2!.field_1646.getTime() > (var4 as typeof var4 & { field_1646: { getTime: () => number } }).field_1646.getTime()) {
                    (field_6350.method_152 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6350.method_152)(var2, var4);
                    field_6351 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6350.method_151 as ((arg0: typeof var2) => void) & typeof field_6350.method_151)(var2);
            field_6351 += var2!.size;
        }
    }
    method_4902();
    field_6348 = true;
};

// 831 obf: bootstrap.sr.k
const method_4904 = (): void => {
    field_6348 = true;
};

// 831 obf: bootstrap.sr._iuh
SceneManager.method_3418 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6348 || field_6349![arg0] !== undefined || Js5Archive.requiredDiskCacheSize === 0) {
        return;
    }
    field_6347.setPos(0);
    field_6347.method_210(field_6344);
    field_6347.method_214(field_6333);
    field_6347.method_214(field_6334.field_1894.method_335() as number);
    for (let var1 = 0; var1 < field_6345.length; var1++) {
        const var2 = field_6328.method_669(field_6345[var1]);
        if (var2 === null) {
            return;
        }
        field_6347.method_214(var2.method_1249());
        field_6347.method_214(var2.method_1250() as number);
    }
    field_6340.writeFile(arg0, field_6347.getData(), false, undefined, undefined);
    field_6340.writeFile(arg0, arg1, true, method_4895, method_4894);
    field_6349![arg0] = {
        name: arg0,
        field_1646: new Date(),
        size: arg1.byteLength
    };
    field_6351 += arg1.byteLength;
    (field_6350.method_150 as ((arg0: { name: number; field_1646: Date; size: number }) => void) & typeof field_6350.method_150)(
        field_6349![arg0]
    );
    method_4902();
};

// 831 obf: bootstrap.sr.b
method_4894 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.sr.i
method_4895 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.sr._iul
SceneManager.method_3416 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6348) {
        arg2(arg0);
        return;
    }
    if (field_6349![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6340.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6340.readFile>) &
            typeof field_6340.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_4896(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 831 obf: bootstrap.sr.g
method_4896 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6344) {
        method_4897(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6333) {
        method_4897(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6334.field_1894.method_335()) {
        method_4897(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6345.length; var5++) {
        const var6 = field_6328.method_669(field_6345[var5]);
        if (var6 === null) {
            method_4897(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1249() || var8 !== var6.method_1250()) {
            method_4897(arg0);
            return undefined;
        }
    }
    return var1;
};

// 831 obf: bootstrap.sr._ium
SceneManager.method_3417 = (arg0: number): void => {
    (field_6350.unlink as typeof field_6350.unlink & Record<string, void>)[`${field_6349![arg0]}`];
    field_6349![arg0] = undefined;
    field_6340.deleteFile(arg0, method_4898, method_4899);
};
// 831 obf: bootstrap.sr.z
method_4897 = SceneManager.method_3417;

// 831 obf: bootstrap.sr.q
method_4898 = (arg0?: unknown): void => {};

// 831 obf: bootstrap.sr.o
method_4899 = (arg0?: unknown): void => {};
