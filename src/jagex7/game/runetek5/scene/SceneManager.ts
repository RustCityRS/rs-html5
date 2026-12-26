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
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { DiskCache } from '../../../js5/caching/DiskCache';
import { class_144 } from '../../../unidentified/class_144';
import { Js5Archive } from '../config/Js5Archive';
import { BuildMode } from './BuildMode';
import { World } from './World';
import { WorldMapAreaMetadata } from './worldmap/WorldMapAreaMetadata';
import { WorldMapAreas } from './worldmap/WorldMapAreas';

// 789 obf: bootstrap.dr.g
let method_5272: (arg0: number) => void;
// 789 obf: bootstrap.dr.G
let method_5273: () => void;
// 789 obf: bootstrap.dr.c
let method_5274: (arg0?: unknown) => void;
// 789 obf: bootstrap.dr.h
let method_5275: (arg0?: unknown) => void;
// 789 obf: bootstrap.dr.e
let method_5276: (arg0: number, arg1: ArrayBuffer) => Packet | undefined;
// 789 obf: bootstrap.dr.b
let method_5277: (arg0: number) => void;
// 789 obf: bootstrap.dr.o
let method_5278: (arg0?: unknown) => void;
// 789 obf: bootstrap.dr.n
let method_5279: (arg0?: unknown) => void;

// Candidate method: _iib = destroyWorlds
// Candidate method: _iic = destroyWorldMapWorlds
// Candidate method: _iir = createWorldFromWorldArea
// Candidate method: _ije = setActiveWorldByAreaID
// Candidate method: _ijf = setActiveWorldByCoord

// 789 obf: bootstrap.dr.J
const field_6846 = new Float32Array(3);

// 789 obf: bootstrap.dr.N
let field_6847: typeof Js5ResourceProvider;
// 789 obf: bootstrap.dr.O
let field_6848: unknown;
// 789 obf: bootstrap.dr.I
let field_6849: typeof ConfigProvider;
// 789 obf: bootstrap.dr.y
let field_6850: typeof AssetBuilder;
// 789 obf: bootstrap.dr.x
let field_6851: AssetBuilder2;
// 789 obf: bootstrap.dr.F
let field_6852: number;
// 789 obf: bootstrap.dr.K
let field_6853: ClientOptions;

// 789 obf: bootstrap.dr.s
let field_6854: unknown = undefined;

// 789 obf: bootstrap.dr.A
let field_6855 = new Array<{
    // 789 obf: bootstrap._jc
    method_135: () => void;

    // 789 obf: bootstrap._udn
    method_3698: () => unknown;

    // 789 obf: bootstrap._ucw
    method_1903: () => unknown;

    // 789 obf: bootstrap._rm
    method_142: () => void;

    // 789 obf: bootstrap._it
    mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 789 obf: bootstrap._ijg
    method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
}>(0);
// 789 obf: bootstrap.dr.i
let field_6856 = -1;
// 789 obf: bootstrap.dr.d
let field_6857: number | undefined = undefined;
// 789 obf: bootstrap.dr.H
let field_6858: number | undefined = undefined;
// 789 obf: bootstrap.dr.B
let field_6859: ReturnType<NonNullable<typeof DiskCache>>;

// 789 obf: bootstrap.dr.M
// 789 obf: bootstrap.dr
export class SceneManager {
    private constructor() {}

    // 789 obf: bootstrap.dr._cki
    static method_2233(): { field_1126: { method_1047: () => unknown } } {
        return field_6853;
    }

    // 789 obf: bootstrap.dr._ihz
    static method_2816(arg0: unknown): void {
        field_6854 = arg0;
    }

    // 789 obf: bootstrap.dr._bi
    static method_27(
        arg0: typeof Js5ResourceProvider,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: typeof AssetBuilder,
        arg4: AssetBuilder2,
        arg5: number,
        arg6: ClientOptions
    ): void {
        field_6847 = arg0;
        field_6848 = arg1;
        field_6849 = arg2;
        field_6850 = arg3;
        field_6851 = arg4;
        field_6852 = arg5;
        field_6853 = arg6;
        (WorldMapAreas.method_27 as ((arg0: typeof field_6847) => void) & typeof WorldMapAreas.method_27)(field_6847);
        let var1: unknown;
        if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isFileSystemQuotaSupported: () => unknown }).isFileSystemQuotaSupported()) {
            var1 = new FileSystemFileAPI(field_6847.method_1179() + '-scenecache', GameShell.method_962().method_834());
        } else if ((WebGLSupportQuery as typeof WebGLSupportQuery & { isWebSQLSupported: () => unknown }).isWebSQLSupported()) {
            var1 = new class_144(field_6847.method_1179() + '-scenecache', GameShell.method_962().method_834());
        } else {
            throw new Error('716 ');
        }

        field_6859 = DiskCache(
            var1 as
                | {
                      method_1125: () => void;
                      method_1126: () => unknown;
                      method_1127: () => void;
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
                      method_444: (arg0: () => void, arg1: unknown) => void;
                      method_1124: (arg0: unknown, arg1: unknown) => void;
                  }
                | undefined
        );
    }

    // 789 obf: bootstrap.dr._iib
    static method_3037(): void {
        for (let var1 = 0; var1 < field_6855.length; var1++) {
            field_6855[var1].method_135();
        }
        field_6855 = new Array<{
            // 789 obf: bootstrap._jc
            method_135: () => void;

            // 789 obf: bootstrap._udn
            method_3698: () => unknown;

            // 789 obf: bootstrap._ucw
            method_1903: () => unknown;

            // 789 obf: bootstrap._rm
            method_142: () => void;

            // 789 obf: bootstrap._it
            mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

            // 789 obf: bootstrap._ijg
            method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
        }>(0);
        field_6856 = -1;
        field_6857 = undefined;
    }

    // 789 obf: bootstrap.dr._iic
    static method_1992: () => void;

    // 789 obf: bootstrap.dr._iid
    static method_1989: () => void;

    // 789 obf: bootstrap.dr._iif
    static method_1990: () => void;

    // 789 obf: bootstrap.dr._iig
    static method_1995: (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 789 obf: bootstrap.dr._iiq
    static method_3970: (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean) => boolean;

    // 789 obf: bootstrap.dr._iir
    static method_1996: (
        arg0: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
        },
        arg1: unknown,
        arg2?: boolean,
        arg3?: boolean
    ) => boolean;

    // 789 obf: bootstrap.dr._iix
    static method_3939: (
        arg0: {
            // 789 obf: bootstrap.x
            x: unknown;
            // 789 obf: bootstrap._bmw
            field_118: unknown;
        },
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5?: boolean
    ) => boolean;

    // 789 obf: bootstrap.dr._iiz
    static method_1991: () => {
        method_135: () => void;
        method_3698: () => unknown;
        method_1903: () => unknown;
        method_142: () => void;
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;
        method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    }[];

    // 789 obf: bootstrap.dr._ijb
    static method_1785: () => {
        // 789 obf: bootstrap._jc
        method_135: () => void;

        // 789 obf: bootstrap._udn
        method_3698: () => unknown;

        // 789 obf: bootstrap._ucw
        method_1903: () => unknown;

        // 789 obf: bootstrap._rm
        method_142: () => void;

        // 789 obf: bootstrap._it
        mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

        // 789 obf: bootstrap._ijg
        method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
    } | null;

    // 789 obf: bootstrap.dr._ijd
    static method_3971: (arg0: number) => void;

    // 789 obf: bootstrap.dr._ije
    static method_1993: (arg0: unknown, arg1?: boolean) => boolean;

    // 789 obf: bootstrap.dr._ijf
    static method_1994: (arg0: unknown, arg1?: boolean) => boolean;

    // 789 obf: bootstrap.dr._rm
    static method_142: () => undefined;

    // 789 obf: bootstrap.dr._it
    static mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

    // 789 obf: bootstrap.dr._ijg
    static method_1944: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
        },
        arg3: unknown
    ) => number;

    // 789 obf: bootstrap.dr.load
    static load: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap.x
            x: number;
            // 789 obf: bootstrap._bmw
            field_118: number;
        }
    ) => number;

    // 789 obf: bootstrap.dr._ijh
    static method_3312: (arg0: number, arg1: ArrayBuffer) => undefined;

    // 789 obf: bootstrap.dr._ijk
    static method_3310: (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => undefined;

    // 789 obf: bootstrap.dr._ijm
    static method_3311: (arg0: number) => void;
}
// 789 obf: bootstrap.dr.E
const method_5280 = SceneManager.method_3037;

// 789 obf: bootstrap.dr._iic
SceneManager.method_1992 = (): void => {
    for (let var1 = 0; var1 < field_6855.length; var1++) {
        if (field_6855[var1].method_3698()) {
            field_6855[var1].method_135();
            field_6855.splice(var1, 1);
            if (field_6856 >= var1) {
                field_6856--;
            }
            if (field_6857 !== undefined && field_6857 >= var1) {
                field_6857--;
            }
            var1--;
        }
    }
};

// 789 obf: bootstrap.dr._iid
SceneManager.method_1989 = (): void => {
    field_6857 = field_6856;
};

// 789 obf: bootstrap.dr._iif
SceneManager.method_1990 = (): void => {
    field_6856 = field_6857!;
    field_6857 = undefined;
};

// 789 obf: bootstrap.dr._iig
SceneManager.method_1995 = (arg0: unknown, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_1966(arg0);
    if (var1 === undefined) {
        throw new Error('717 ' + arg0 + '717 ');
    }
    if (var1 === null) {
        return false;
    }
    if (arg2) {
        method_5280();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1860();
    }
    const var3 = field_6855.length;
    (field_6855[var3] as
        | {
              // 789 obf: bootstrap._jc
              method_135: () => void;

              // 789 obf: bootstrap._udn
              method_3698: () => unknown;

              // 789 obf: bootstrap._ucw
              method_1903: () => unknown;

              // 789 obf: bootstrap._rm
              method_142: () => void;

              // 789 obf: bootstrap._it
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 789 obf: bootstrap._ijg
              method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_259: field_6848,
        js5ResourceProvider: field_6847,
        field_1523: field_6849,
        field_1585: field_6850,
        field_3959: var1,
        field_1838: var2,
        field_742: arg1,
        field_3960: BuildMode.field_189,
        field_3962: field_6854,
        field_4229: arg3
    });
    method_5272(var3);
    return true;
};

// 789 obf: bootstrap.dr._iiq
SceneManager.method_3970 = (arg0: string, arg1: unknown, arg2?: boolean, arg3?: boolean): boolean => {
    if (arg2 === undefined) {
        arg2 = true;
    }
    if (arg3 === undefined) {
        arg3 = false;
    }
    const var1 = WorldMapAreas.method_1965(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        throw new Error('718 ' + arg0 + '718 ');
    }
    if (arg2) {
        method_5280();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1860();
    }
    const var3 = field_6855.length;
    (field_6855[var3] as
        | {
              // 789 obf: bootstrap._jc
              method_135: () => void;

              // 789 obf: bootstrap._udn
              method_3698: () => unknown;

              // 789 obf: bootstrap._ucw
              method_1903: () => unknown;

              // 789 obf: bootstrap._rm
              method_142: () => void;

              // 789 obf: bootstrap._it
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 789 obf: bootstrap._ijg
              method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_259: field_6848,
        js5ResourceProvider: field_6847,
        field_1523: field_6849,
        field_1585: field_6850,
        field_3961: field_6851,
        field_3959: var1,
        field_1838: var2,
        field_742: arg1,
        field_3960: BuildMode.field_189,
        field_3962: field_6854,
        field_4229: arg3
    });
    method_5272(var3);
    return true;
};

// 789 obf: bootstrap.dr._iir
SceneManager.method_1996 = (
    arg0: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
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
        WorldMapAreas.method_1964 as ((arg0_2: typeof arg0) => WorldMapAreaMetadata | null | undefined) & typeof WorldMapAreas.method_1964
    )(arg0);
    if (var1 === null) {
        return false;
    }
    if (var1 === undefined) {
        var1 = new WorldMapAreaMetadata({
            field_1839: arg0.x,
            field_1840: arg0.field_118,
            field_1841: MapConstants.field_112 * 2
        });
    }
    if (arg2) {
        method_5280();
    }
    let var2 = undefined;
    if (arg3) {
        var2 = var1.method_1860();
    }
    const var3 = field_6855.length;
    (field_6855[var3] as
        | {
              // 789 obf: bootstrap._jc
              method_135: () => void;

              // 789 obf: bootstrap._udn
              method_3698: () => unknown;

              // 789 obf: bootstrap._ucw
              method_1903: () => unknown;

              // 789 obf: bootstrap._rm
              method_142: () => void;

              // 789 obf: bootstrap._it
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 789 obf: bootstrap._ijg
              method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (World as ((arg0: unknown) => World) & typeof World)({
        sceneManager: SceneManager,
        field_259: field_6848,
        js5ResourceProvider: field_6847,
        field_1523: field_6849,
        field_1585: field_6850,
        field_3961: field_6851,
        field_3959: var1,
        field_1838: var2,
        field_742: arg1,
        field_3960: BuildMode.field_189,
        field_3962: field_6854,
        field_4229: arg3
    });
    method_5272(var3);
    return true;
};
// 789 obf: bootstrap.dr.q
const method_5281 = SceneManager.method_1996;

// 789 obf: bootstrap.dr._iix
SceneManager.method_3939 = (
    arg0: {
        // 789 obf: bootstrap.x
        x: unknown;
        // 789 obf: bootstrap._bmw
        field_118: unknown;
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
        WorldMapAreaMetadata as (new (arg0: { field_1839: unknown; field_1840: unknown; field_1841: number }) => WorldMapAreaMetadata) &
            typeof WorldMapAreaMetadata
    )({
        field_1839: arg0.x,
        field_1840: arg0.field_118,
        field_1841: arg1 * MapConstants.field_100
    });
    if (arg5) {
        method_5280();
    }
    const var2 = field_6855.length;
    (field_6855[var2] as
        | {
              // 789 obf: bootstrap._jc
              method_135: () => void;

              // 789 obf: bootstrap._udn
              method_3698: () => unknown;

              // 789 obf: bootstrap._ucw
              method_1903: () => unknown;

              // 789 obf: bootstrap._rm
              method_142: () => void;

              // 789 obf: bootstrap._it
              mainDraw: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown, arg6: unknown) => number;

              // 789 obf: bootstrap._ijg
              method_1944: (arg0: unknown, arg1: unknown, arg2: Float32Array) => number;
          }
        | World) = (
        World as ((arg0: {
            sceneManager: typeof SceneManager;
            field_259: unknown;
            js5ResourceProvider: typeof Js5ResourceProvider;
            field_1523: unknown;
            field_1585: unknown;
            field_3961: unknown;
            field_3959: WorldMapAreaMetadata;
            field_1838: unknown;
            field_742: unknown;
            field_3960: unknown;
            field_3962: unknown;
        }) => World) &
            typeof World
    )({
        sceneManager: SceneManager,
        field_259: field_6848,
        js5ResourceProvider: field_6847,
        field_1523: field_6849,
        field_1585: field_6850,
        field_3961: field_6851,
        field_3959: var1,
        field_1838: arg2,
        field_742: arg3,
        field_3960: arg4,
        field_3962: field_6854
    });
    method_5272(var2);
    return true;
};

// 789 obf: bootstrap.dr._iiz
SceneManager.method_1991 = () => {
    return field_6855;
};

// 789 obf: bootstrap.dr._ijb
SceneManager.method_1785 = () => {
    if (field_6856 === -1) {
        return null;
    } else {
        return field_6855[field_6856];
    }
};

// 789 obf: bootstrap.dr._ijd
SceneManager.method_3971 = (arg0: number): void => {
    field_6856 = arg0;
};
// 789 obf: bootstrap.dr.g
method_5272 = SceneManager.method_3971;

// 789 obf: bootstrap.dr._ije
SceneManager.method_1993 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6855.length; var1++) {
        if ((field_6855[var1].method_1903() as { method_1851: () => unknown }).method_1851() === arg0) {
            if (arg1 === false || field_6855[var1].method_3698()) {
                method_5272(var1);
                return true;
            }
        }
    }
    return false;
};

// 789 obf: bootstrap.dr._ijf
SceneManager.method_1994 = (arg0: unknown, arg1?: boolean): boolean => {
    if (arg1 === undefined) {
        arg1 = false;
    }
    for (let var1 = 0; var1 < field_6855.length; var1++) {
        if ((field_6855[var1].method_1903() as { method_1861: (arg0: unknown) => unknown }).method_1861(arg0)) {
            if (arg1 === false || field_6855[var1].method_3698()) {
                method_5272(var1);
                return true;
            }
        }
    }
    return false;
};

// 789 obf: bootstrap.dr._rm
Object.defineProperty(SceneManager, 'method_142', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        method_5273();
        if (field_6856 === -1) {
            return;
        }
        field_6855[field_6856].method_142();
    }
});

// 789 obf: bootstrap.dr._it
SceneManager.mainDraw = (
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown,
    arg6: unknown
): number => {
    if (field_6856 === -1) {
        return 0;
    }
    return field_6855[field_6856].mainDraw(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
};

// 789 obf: bootstrap.dr._ijg
SceneManager.method_1944 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
    },
    arg3: unknown
): number => {
    if (field_6858 === undefined || (field_6858 as number | typeof arg2) !== arg2) {
        if (field_6856 === -1) {
            method_5281(arg2, arg3);
        } else {
            const var1 = (
                WorldMapAreas.method_1964 as ((arg0: typeof arg2) => WorldMapAreaMetadata | null | undefined) &
                    typeof WorldMapAreas.method_1964
            )(arg2);
            if (var1 !== field_6855[field_6856].method_1903()) {
                method_5281(arg2, arg3);
            }
        }
        if (field_6856 === -1) {
            return 0;
        }
        (field_6858 as
            | number
            | {
                  // 789 obf: bootstrap.x
                  x: number;
                  // 789 obf: bootstrap._bmw
                  field_118: number;
              }
            | undefined) = arg2;
    }
    return SceneManager.load(arg0, arg1, arg2);
};

// 789 obf: bootstrap.dr.load
SceneManager.load = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap.x
        x: number;
        // 789 obf: bootstrap._bmw
        field_118: number;
    }
): number => {
    if (field_6856 === -1) {
        return 0;
    }
    field_6846[0] = arg2.x * MapConstants.field_101;
    field_6846[1] = 0;
    field_6846[2] = arg2.field_118 * MapConstants.field_101;
    return field_6855[field_6856].method_1944(arg0, arg1, field_6846);
};
// 789 obf: bootstrap.dr.D
const field_6861 = false;
// 789 obf: bootstrap.dr.t
const field_6862 = false;
// 789 obf: bootstrap.dr.k
const field_6863 = 2;
// 789 obf: bootstrap.dr.C
const field_6864 = [
    Js5Archive.field_283,
    Js5Archive.field_276,
    Js5Archive.field_277,
    Js5Archive.field_293,
    Js5Archive.field_296,
    Js5Archive.field_294
];
// 789 obf: bootstrap.dr.L
const field_6865 = 9 + field_6864.length * 8;
// 789 obf: bootstrap.dr.u
const field_6866 = new Packet(field_6865);
// 789 obf: bootstrap.dr.Q
let field_6867 = false;
// 789 obf: bootstrap.dr.z
let field_6868: ({ name: number; field_1224: Date; size: number } | undefined)[] | undefined = undefined;
// 789 obf: bootstrap.dr.r
const field_6869 = new LinkedList();
// 789 obf: bootstrap.dr.m
let field_6870 = 0;
// 789 obf: bootstrap.dr.a
let field_6871 = 0;
// 789 obf: bootstrap.dr.f
const field_6872 = 1e3;

// 789 obf: bootstrap.dr.G
method_5273 = () => {
    if (field_6867) {
        const var1 = Date.now();
        if (var1 - field_6871 > field_6872) {
            method_5282();
            field_6871 = var1;
        }
        return;
    }
    if (!field_6859.ready()) {
        return;
    }
    if (field_6868 === undefined) {
        field_6859.method_1124(method_5283, method_5284);
        (field_6868 as
            | ({ name: number; field_1224: Date; size: number } | undefined)[]
            | Record<number, { name: number; field_1224: Date; size: number } | undefined>
            | undefined) = {};
    }
};

// 789 obf: bootstrap.dr.v
const method_5282 = (): void => {
    if (field_6870 > Js5Archive.field_272) {
        const var1 = field_6869.method_583();
        (field_6869.unlink as ((arg0: typeof var1) => void) & typeof field_6869.unlink)(var1);
        field_6868![(var1 as { name: number }).name] = undefined;
        field_6859.deleteFile((var1 as { name: number }).name);
        field_6870 -= (var1 as { size: number }).size;
    }
};

// 789 obf: bootstrap.dr.P
const method_5283 = (arg0: ({ name: number; field_1224: Date; size: number } | undefined)[]): void => {
    field_6868 = arg0;
    for (const var1 in field_6868) {
        const var2 = field_6868[var1];
        let var3 = false;
        if (var2!.field_1224 !== undefined) {
            for (let var4 = field_6869.method_150(); var4 !== null; var4 = field_6869.method_151()) {
                if ((var4 as typeof var4 & { field_1224: unknown }).field_1224 !== undefined && var2!.field_1224.getTime() > (var4 as typeof var4 & { field_1224: { getTime: () => number } }).field_1224.getTime()) {
                    (field_6869.method_581 as ((arg0: typeof var2, arg1: typeof var4) => void) & typeof field_6869.method_581)(var2, var4);
                    field_6870 += var2!.size;
                    var3 = true;
                    break;
                }
            }
        }
        if (!var3) {
            (field_6869.method_580 as ((arg0: typeof var2) => void) & typeof field_6869.method_580)(var2);
            field_6870 += var2!.size;
        }
    }
    method_5282();
    field_6867 = true;
};

// 789 obf: bootstrap.dr.j
const method_5284 = (): void => {
    field_6867 = true;
};

// 789 obf: bootstrap.dr._ijh
SceneManager.method_3312 = (arg0: number, arg1: ArrayBuffer) => {
    if (!field_6867 || field_6868![arg0] !== undefined || Js5Archive.field_272 === 0) {
        return;
    }
    field_6866.setPos(0);
    field_6866.method_187(field_6863);
    field_6866.method_196(field_6852);
    field_6866.method_196(field_6853.field_1126.method_1047() as number);
    for (let var1 = 0; var1 < field_6864.length; var1++) {
        const var2 = field_6847.method_131(field_6864[var1]);
        if (var2 === null) {
            return;
        }
        field_6866.method_196(var2.method_1161());
        field_6866.method_196(var2.method_1163() as number);
    }
    field_6859.writeFile(arg0, field_6866.getData(), false, undefined, undefined);
    field_6859.writeFile(arg0, arg1, true, method_5275, method_5274);
    field_6868![arg0] = {
        name: arg0,
        field_1224: new Date(),
        size: arg1.byteLength
    };
    field_6870 += arg1.byteLength;
    (field_6869.method_579 as ((arg0: { name: number; field_1224: Date; size: number }) => void) & typeof field_6869.method_579)(
        field_6868![arg0]
    );
    method_5282();
};

// 789 obf: bootstrap.dr.c
method_5274 = (arg0?: unknown): void => {};

// 789 obf: bootstrap.dr.h
method_5275 = (arg0?: unknown): void => {};

// 789 obf: bootstrap.dr._ijk
SceneManager.method_3310 = (arg0: number, arg1: (arg0: number, arg1: Packet | undefined) => void, arg2: (arg0: number) => void) => {
    if (!field_6867) {
        arg2(arg0);
        return;
    }
    if (field_6868![arg0] === undefined) {
        arg2(arg0);
        return;
    }
    (
        field_6859.readFile as ((
            arg0: number,
            arg1: (arg0: number, arg1: ArrayBuffer) => void,
            arg2_2: typeof arg2
        ) => ReturnType<typeof field_6859.readFile>) &
            typeof field_6859.readFile
    )(
        arg0,
        (arg0: number, arg1_2: ArrayBuffer): void => {
            const var1 = method_5276(arg0, arg1_2);
            if (var1 === undefined) {
                arg2(arg0);
            } else {
                arg1(arg0, var1);
            }
        },
        arg2
    );
};

// 789 obf: bootstrap.dr.e
method_5276 = (arg0: number, arg1: ArrayBuffer) => {
    const var1 = new Packet(undefined, arg1);
    const var2 = var1.g1();
    if (var2 !== field_6863) {
        method_5277(arg0);
        return undefined;
    }
    const var3 = var1.g4();
    if (var3 !== field_6852) {
        method_5277(arg0);
        return undefined;
    }
    const var4 = var1.g4();
    if (var4 !== field_6853.field_1126.method_1047()) {
        method_5277(arg0);
        return undefined;
    }
    for (let var5 = 0; var5 < field_6864.length; var5++) {
        const var6 = field_6847.method_131(field_6864[var5]);
        if (var6 === null) {
            method_5277(arg0);
            return undefined;
        }
        const var7 = var1.g4();
        const var8 = var1.g4s();
        if (var7 !== var6.method_1161() || var8 !== var6.method_1163()) {
            method_5277(arg0);
            return undefined;
        }
    }
    return var1;
};

// 789 obf: bootstrap.dr._ijm
SceneManager.method_3311 = (arg0: number): void => {
    (field_6869.unlink as typeof field_6869.unlink & Record<string, void>)[`${field_6868![arg0]}`];
    field_6868![arg0] = undefined;
    field_6859.deleteFile(arg0, method_5278, method_5279);
};
// 789 obf: bootstrap.dr.b
method_5277 = SceneManager.method_3311;

// 789 obf: bootstrap.dr.o
method_5278 = (arg0?: unknown): void => {};

// 789 obf: bootstrap.dr.n
method_5279 = (arg0?: unknown): void => {};
