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

// 783 obf: bootstrap.ni.M
let method_4926: (arg0: number) => void;
// 783 obf: bootstrap.ni.C
let method_4927: () => void;
// 783 obf: bootstrap.ni.d
let method_4928: (arg0?: unknown) => void;
// 783 obf: bootstrap.ni.h
let method_4929: (arg0?: unknown) => void;
// 783 obf: bootstrap.ni.f
let method_4930: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 783 obf: bootstrap.ni.J
let method_4931: (arg0: number) => void;
// 783 obf: bootstrap.ni.q
let method_4932: (arg0?: unknown) => void;
// 783 obf: bootstrap.ni.o
let method_4933: (arg0?: unknown) => void;

// Candidate method: _iga = destroyWorlds
// Candidate method: _igb = destroyWorldMapWorlds
// Candidate method: _igq = createWorldFromWorldArea
// Candidate method: _ihb = setActiveWorldByAreaID
// Candidate method: _ihc = setActiveWorldByCoord

// 783 obf: bootstrap.ni.G
const field_6194 = new Float32Array(3);

// 783 obf: bootstrap.ni.N
let field_6195: typeof Js5ResourceProvider;
// 783 obf: bootstrap.ni.Q
let field_6196: unknown;
// 783 obf: bootstrap.ni.E
let field_6197: typeof ConfigProvider;
// 783 obf: bootstrap.ni.H
let field_6198: typeof AssetBuilder;
// 783 obf: bootstrap.ni.F
let field_6199: AssetBuilder2;
// 783 obf: bootstrap.ni.B
let field_6200: number;
// 783 obf: bootstrap.ni.I
let field_6201: ClientOptions;

// 783 obf: bootstrap.ni.c
let field_6202: unknown = undefined;

// 783 obf: bootstrap.ni.x
let field_6203 = new Array<{
    // 783 obf: bootstrap._it
    method_68: () => void;

    // 783 obf: bootstrap._tsr
    method_3646: () => unknown;

    // 783 obf: bootstrap._tsb
    method_3140: () => unknown;

    // 783 obf: bootstrap._rq
    method_698: () => void;

    // 783 obf: bootstrap._io
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 783 obf: bootstrap._ihe
    method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 783 obf: bootstrap.ni.j
let field_6204 = -1;
// 783 obf: bootstrap.ni.e
let field_6205: number | undefined = undefined;
// 783 obf: bootstrap.ni.D
let field_6206:
    | {
          // 783 obf: bootstrap.x
          x: number;
          // 783 obf: bootstrap._bmu
          field_1784: number;
      }
    | undefined = undefined;
// 783 obf: bootstrap.ni.y
let field_6207: ReturnType<NonNullable<typeof DiskCache>>;

// 783 obf: bootstrap.ni.L
// 783 obf: bootstrap.ni
export class SceneManager {
    private constructor() {}

    // 783 obf: bootstrap.ni._cjm
    static method_2116(): { field_1619: { method_1490: () => unknown } } {
        return field_6201;
    }

    // 783 obf: bootstrap.ni._ify
    static method_2670(arg0: unknown): void {
        field_6202 = arg0;
    }

    // 783 obf: bootstrap.ni._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6195 = arg0;
        field_6196 = arg1;
        field_6197 = arg2;
        field_6198 = arg3;
        field_6199 = arg4;
        field_6200 = arg5;
        field_6201 = arg6;
        (WorldMapAreas.method_1 as ((arg0: typeof field_6195) => void) & typeof WorldMapAreas.method_1)(field_6195);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var1 = new FileSystemFileAPI(field_6195.method_579() + '-scenecache', GameShell.method_382().method_346());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new WebSQLFileAPI(field_6195.method_579() + '-scenecache', GameShell.method_382().method_346());
        } else {
            throw new Error('1178 ');
        }

        field_6207 = DiskCache(
            var1 as
                | {
                      method_390: () => void;
                      method_391: () => unknown;
                      method_392: () => void;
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
                      method_388: (arg0: () => void, arg1: unknown) => void;
                      method_389: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 783 obf: bootstrap.ni._iga
    static method_3547(): void {
        for (let var1 = 0; var1 < field_6203.length; var1++) {
            field_6203[var1].method_68();
        }
        field_6203 = new Array<{
            // 783 obf: bootstrap._it
            method_68: () => void;

            // 783 obf: bootstrap._tsr
            method_3646: () => unknown;

            // 783 obf: bootstrap._tsb
            method_3140: () => unknown;

            // 783 obf: bootstrap._rq
            method_698: () => void;

            // 783 obf: bootstrap._io
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 783 obf: bootstrap._ihe
            method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6204 = -1;
        field_6205 = undefined;
    }

    // 783 obf: bootstrap.ni._igb
    static method_3667: () => void;

    // 783 obf: bootstrap.ni._igd
    static method_3668: () => void;

    // 783 obf: bootstrap.ni._igf
    static method_3669: () => void;

    // 783 obf: bootstrap.ni._igh
    static method_3670: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 783 obf: bootstrap.ni._igp
    static method_3671: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 783 obf: bootstrap.ni._igq
    static method_3548: (
        arg0: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 783 obf: bootstrap.ni._igw
    static method_3672: (
        arg0: {
            // 783 obf: bootstrap.x
            x: unknown;
            // 783 obf: bootstrap._bmu
            field_1784: unknown;
        },
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5?: boolean
    ) => boolean;

    // 783 obf: bootstrap.ni._igy
    static method_3673: () => {
        method_68: () => void;
        method_3646: () => unknown;
        method_3140: () => unknown;
        method_698: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 783 obf: bootstrap.ni._igz
    static method_1745: () => {
        // 783 obf: bootstrap._it
        method_68: () => void;

        // 783 obf: bootstrap._tsr
        method_3646: () => unknown;

        // 783 obf: bootstrap._tsb
        method_3140: () => unknown;

        // 783 obf: bootstrap._rq
        method_698: () => void;

        // 783 obf: bootstrap._io
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 783 obf: bootstrap._ihe
        method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 783 obf: bootstrap.ni._iha
    static method_3674: (arg0: number) => void;

    // 783 obf: bootstrap.ni._ihb
    static method_3675: (arg0: unknown, arg1?: boolean) => boolean;

    // 783 obf: bootstrap.ni._ihc
    static method_3676: (arg0: unknown, arg1?: boolean) => boolean;

    // 783 obf: bootstrap.ni._rq
    static method_698: () => undefined;

    // 783 obf: bootstrap.ni._io
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 783 obf: bootstrap.ni._ihe
    static method_644: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
        },
        arg3: unknown
    ) => number;

    // 783 obf: bootstrap.ni.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap.x
            x: number;
            // 783 obf: bootstrap._bmu
            field_1784: number;
        }
    ) => number;

    // 783 obf: bootstrap.ni._ihf
    static method_2211: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 783 obf: bootstrap.ni._ihh
    static method_2209: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 783 obf: bootstrap.ni._ihj
    static method_2210: (arg0: number) => void;
}
// 783 obf: bootstrap.ni.i
const method_4934 = SceneManager.method_3547;

// 783 obf: bootstrap.ni._igb
SceneManager.method_3667 = (): void => {
    for (let var1 = 0; var1 < field_6203.length; var1++) {
        if (field_6203[var1].method_3646()) {
            field_6203[var1].method_68();
            field_6203.splice(var1, 1);
            if (field_6204 >= var1) {
                field_6204--;
            }
            if (field_6205 !== undefined && field_6205 >= var1) {
                field_6205--;
            }
            var1--;
        }
    }
};

// 783 obf: bootstrap.ni._igd
SceneManager.method_3668 = (): void => {
    field_6205 = field_6204;
};

// 783 obf: bootstrap.ni._igf
SceneManager.method_3669 = (): void => {
    field_6204 = field_6205!;
    field_6205 = undefined;
};

// 783 obf: bootstrap.ni._igh
SceneManager.method_3670 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3358(arg0);
    if (var1 === undefined) {
        throw new Error('1179 ' + arg0 + '1179 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_4934();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3258();
    }
    const var3 = field_6203.length;
    (field_6203[var3] as
        | {
              // 783 obf: bootstrap._it
              method_68: () => void;

              // 783 obf: bootstrap._tsr
              method_3646: () => unknown;

              // 783 obf: bootstrap._tsb
              method_3140: () => unknown;

              // 783 obf: bootstrap._rq
              method_698: () => void;

              // 783 obf: bootstrap._io
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 783 obf: bootstrap._ihe
              method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_159: field_6196,
        js5ResourceProvider: field_6195,
        field_2052: field_6197,
        field_2517: field_6198,
        field_3758: var1,
        field_3518: var2,
        field_1184: arg1,
        field_3759: BuildMode.field_1038,
        field_3760: field_6202,
        field_3764: arg3
    });
    method_4926(var3);
    return true;
};

// 783 obf: bootstrap.ni._igp
SceneManager.method_3671 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_3357(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('1180 ' + arg0 + '1180 ');
    }
    if (arg2) {
        method_4934();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3258();
    }
    const var3 = field_6203.length;
    (field_6203[var3] as
        | {
              // 783 obf: bootstrap._it
              method_68: () => void;

              // 783 obf: bootstrap._tsr
              method_3646: () => unknown;

              // 783 obf: bootstrap._tsb
              method_3140: () => unknown;

              // 783 obf: bootstrap._rq
              method_698: () => void;

              // 783 obf: bootstrap._io
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 783 obf: bootstrap._ihe
              method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_159: field_6196,
        js5ResourceProvider: field_6195,
        field_2052: field_6197,
        field_2517: field_6198,
        field_3663: field_6199,
        field_3758: var1,
        field_3518: var2,
        field_1184: arg1,
        field_3759: BuildMode.field_1038,
        field_3760: field_6202,
        field_3764: arg3
    });
    method_4926(var3);
    return true;
};

// 783 obf: bootstrap.ni._igq
SceneManager.method_3548 = (
    arg0: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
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
        WorldMapAreas.method_3356 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_3356
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_3519: arg0.x,
            field_3520: arg0.field_1784,
            field_3521: MapConstants.field_1597 * 2
        });
    }
    if (arg2) {
        method_4934();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_3258();
    }
    const var3 = field_6203.length;
    (field_6203[var3] as
        | {
              // 783 obf: bootstrap._it
              method_68: () => void;

              // 783 obf: bootstrap._tsr
              method_3646: () => unknown;

              // 783 obf: bootstrap._tsb
              method_3140: () => unknown;

              // 783 obf: bootstrap._rq
              method_698: () => void;

              // 783 obf: bootstrap._io
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 783 obf: bootstrap._ihe
              method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_159: field_6196,
        js5ResourceProvider: field_6195,
        field_2052: field_6197,
        field_2517: field_6198,
        field_3663: field_6199,
        field_3758: var1,
        field_3518: var2,
        field_1184: arg1,
        field_3759: BuildMode.field_1038,
        field_3760: field_6202,
        field_3764: arg3
    });
    method_4926(var3);
    return true;
};
// 783 obf: bootstrap.ni.a
const method_4935 = SceneManager.method_3548;

// 783 obf: bootstrap.ni._igw
SceneManager.method_3672 = (
    arg0: {
        // 783 obf: bootstrap.x
        x: unknown;
        // 783 obf: bootstrap._bmu
        field_1784: unknown;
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
        WorldMapAreaMetadata as (new (arg0: { field_3519: unknown; field_3520: unknown; field_3521: number }) => WorldMapAreaMetadata) &
            typeof WorldMapAreaMetadata
    )({
        field_3519: arg0.x,
        field_3520: arg0.field_1784,
        field_3521: arg1 * MapConstants.field_1585
    });
    if (arg5) {
        method_4934();
    }
    const var2 = field_6203.length;
    (field_6203[var2] as
        | {
              // 783 obf: bootstrap._it
              method_68: () => void;

              // 783 obf: bootstrap._tsr
              method_3646: () => unknown;

              // 783 obf: bootstrap._tsb
              method_3140: () => unknown;

              // 783 obf: bootstrap._rq
              method_698: () => void;

              // 783 obf: bootstrap._io
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 783 obf: bootstrap._ihe
              method_644: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_159: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_2052: unknown;
            field_2517: unknown;
            field_3663: unknown;
            field_3758: WorldMapAreaMetadata;
            field_3518: unknown;
            field_1184: unknown;
            field_3759: unknown;
            field_3760: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_159: field_6196,
        js5ResourceProvider: field_6195,
        field_2052: field_6197,
        field_2517: field_6198,
        field_3663: field_6199,
        field_3758: var1,
        field_3518: arg2,
        field_1184: arg3,
        field_3759: arg4,
        field_3760: field_6202
    });
    method_4926(var2);
    return true;
};

// 783 obf: bootstrap.ni._igy
SceneManager.method_3673 = () => {
    return field_6203;
};

// 783 obf: bootstrap.ni._igz
SceneManager.method_1745 = () => {
    if (field_6204 === -1) {
        return null;
    } else {
        return field_6203[field_6204];
    }
};

// 783 obf: bootstrap.ni._iha
SceneManager.method_3674 = (arg0: number): void => {
    field_6204 = arg0;
};
// 783 obf: bootstrap.ni.M
method_4926 = SceneManager.method_3674;

// 783 obf: bootstrap.ni._ihb
SceneManager.method_3675 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6203.length; var1++) {
        if ((field_6203[var1].method_3140() as { method_3251: () => unknown }).method_3251() === arg0) {
            if (arg1 === false || field_6203[var1].method_3646()) {
                method_4926(var1);
                return true;
            }
        }
    }
    return false;
};

// 783 obf: bootstrap.ni._ihc
SceneManager.method_3676 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6203.length; var1++) {
        if ((field_6203[var1].method_3140() as { method_3259: (arg0: unknown) => unknown }).method_3259(arg0)) {
            if (arg1 === false || field_6203[var1].method_3646()) {
                method_4926(var1);
                return true;
            }
        }
    }
    return false;
};

// 783 obf: bootstrap.ni._rq
Object.defineProperty(SceneManager, 'method_698', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_4927();
        if (field_6204 === -1) {
            return;
        }
        field_6203[field_6204].method_698();
    }
});

// 783 obf: bootstrap.ni._io
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6204 === -1) {
        return 0;
    }
    return field_6203[field_6204].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 783 obf: bootstrap.ni._ihe
SceneManager.method_644 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
    },
    arg3: unknown
): number => {
    if (field_6206 === undefined || field_6206 !== arg2) {
        if (field_6204 === -1) {
            method_4935(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_3356 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_3356
            )(arg2);
            if (var1 !== field_6203[field_6204].method_3140()) {
                method_4935(arg2, arg3);
            }
        }
        if (field_6204 === -1) {
            return 0;
        }
        field_6206 = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 783 obf: bootstrap.ni.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap.x
        x: number;
        // 783 obf: bootstrap._bmu
        field_1784: number;
    }
): number => {
    if (field_6204 === -1) {
        return 0;
    }
    field_6194[0] = arg2.x * MapConstants.field_1586;
    field_6194[1] = 0;
    field_6194[2] = arg2.field_1784 * MapConstants.field_1586;
    return field_6203[field_6204].method_644(arg0, arg1, field_6194);
};
// 783 obf: bootstrap.ni.A
const field_6209 = false;
// 783 obf: bootstrap.ni.s
const field_6210 = false;
// 783 obf: bootstrap.ni.m
const field_6211 = 2;
// 783 obf: bootstrap.ni.z
const field_6212 = [
    Js5Archive.field_1002,
    Js5Archive.field_995,
    Js5Archive.field_996,
    Js5Archive.field_1012,
    Js5Archive.field_1015,
    Js5Archive.field_1013
];
// 783 obf: bootstrap.ni.K
const field_6213 = 9 + field_6212.length * 8;
// 783 obf: bootstrap.ni.t
const field_6214 = new Packet(field_6213);
// 783 obf: bootstrap.ni.P
let field_6215 = false;
// 783 obf: bootstrap.ni.v
let field_6216: ({ name: number; field_632: Date; size: number } | undefined)[] | undefined = undefined;
// 783 obf: bootstrap.ni.r
const field_6217 = new LinkedList();
// 783 obf: bootstrap.ni.n
let field_6218 = 0;
// 783 obf: bootstrap.ni.b
let field_6219 = 0;
// 783 obf: bootstrap.ni.g
const field_6220 = 1e3;

// 783 obf: bootstrap.ni.C
method_4927 = () => {
    if (field_6215) {
        const var1 = Date.now();
        if (var1 - field_6219 > field_6220) {
            method_4936();
            field_6219 = var1;
        }
        return;
    }
    if (!field_6207.ready()) {
        return;
    }
    if (field_6216 === undefined) {
        field_6207.method_389(method_4937, method_4938);
        (field_6216 as
            | ({ name: number; field_632: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_632: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 783 obf: bootstrap.ni.u
const method_4936 = (): void => {
    if (field_6218 > Js5Archive.field_991) {
        const var1 = field_6217.method_430();
        (field_6217.unlink as ((arg0: typeof var1) => void) & typeof field_6217.unlink)(var1);
        field_6216![(var1 as { name: number }).name] = undefined;
        field_6207.deleteFile((var1 as { name: number }).name);
        field_6218 -= (var1 as { size: number }).size;
    }
};

// 783 obf: bootstrap.ni.O
const method_4937 = (arg0: ({ name: number; field_632: Date; size: number } | undefined)[]): void => {
    field_6216 = arg0;
    for (const var1 in field_6216) {
        const var2 = field_6216[var1];
        let var3 = false;
        if (var2!.field_632 !== undefined) {
            for (let var4 = field_6217.method_386(); var4 !== null; var4 = field_6217.method_387()) {
                if ((var4 as typeof var4 & { field_632: unknown }).field_632 !== undefined && var2!.field_632.getTime() > (var4 as typeof var4 & { field_632: { getTime: () => number } }).field_632.getTime()) {
                    (field_6217.method_427 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6217.method_427)(var2, var4);
                    field_6218 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6217.method_426 as ((arg0: typeof var2) => void) & typeof field_6217.method_426)(var2);
            field_6218 += var2!.size;
        }
    }
    method_4936();
    field_6215 = true;
};

// 783 obf: bootstrap.ni.k
const method_4938 = (): void => {
    field_6215 = true;
};

// 783 obf: bootstrap.ni._ihf
SceneManager.method_2211 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6215 || field_6216![arg0] !== undefined || Js5Archive.field_991 === 0) {
        return;
    }
    field_6214.setPos(0);
    field_6214.method_454(field_6211);
    field_6214.method_458(field_6200);
    field_6214.method_458(field_6201.field_1619.method_1490() as number);
    for (let var1 = 0; var1 < field_6212.length; var1++) {
        const var2 = field_6195.method_309(field_6212[var1]);
        if (var2 === null) {
            return;
        }
        field_6214.method_458(var2.method_569());
        field_6214.method_458(var2.method_570() as number);
    }
    field_6207.writeFile(arg0, field_6214.getData(), false, undefined, undefined);
    field_6207.writeFile(arg0, arg1, true, method_4929, method_4928);
    field_6216![arg0] = {
        name: arg0,
        field_632: new Date(),
        size: arg1.byteLength
    };
    field_6218 += arg1.byteLength;
    (field_6217.method_425 as ((arg0: { name: number; field_632: Date; size: number }) => void) & typeof field_6217.method_425)(
        field_6216![arg0]
    );
    method_4936();
};

// 783 obf: bootstrap.ni.d
method_4928 = (arg0?: unknown): void => {};

// 783 obf: bootstrap.ni.h
method_4929 = (arg0?: unknown): void => {};

// 783 obf: bootstrap.ni._ihh
SceneManager.method_2209 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6215) {
        arg2(arg0);
        return;
    }
    if (field_6216![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6207.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6207.readFile>) &
            typeof field_6207.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_4930(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 783 obf: bootstrap.ni.f
method_4930 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6211) {
        method_4931(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6200) {
        method_4931(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6201.field_1619.method_1490()) {
        method_4931(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6212.length; var5++) {
        const var6 = field_6195.method_309(field_6212[var5]);
        if (var6 === null) {
            method_4931(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_569() || var8 !== var6.method_570()) {
            method_4931(arg0);
            return undefined;
        }
    }
    return var1;
};

// 783 obf: bootstrap.ni._ihj
SceneManager.method_2210 = (arg0: number): void => {
    (field_6217.unlink as typeof field_6217.unlink & Record<string, void>)[`${field_6216![arg0]}`];
    field_6216![arg0] = undefined;
    field_6207.deleteFile(arg0, method_4932, method_4933);
};
// 783 obf: bootstrap.ni.J
method_4931 = SceneManager.method_2210;

// 783 obf: bootstrap.ni.q
method_4932 = (arg0?: unknown): void => {};

// 783 obf: bootstrap.ni.o
method_4933 = (arg0?: unknown): void => {};
