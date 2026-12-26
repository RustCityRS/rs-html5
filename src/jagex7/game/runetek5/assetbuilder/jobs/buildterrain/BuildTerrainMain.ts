import type { Packet } from '../../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_115 } from '../../../../../unidentified/class_115';
import { class_37 } from '../../../../../unidentified/class_37';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 822 obf: bootstrap.oy
export class BuildTerrainMain extends class_115 {
    // 822 obf: bootstrap.oy._cuk
    squareX: number;
    // 822 obf: bootstrap.oy._cul
    squareZ: number;
    // 822 obf: bootstrap.oy._gdi
    requestedLod: unknown;
    // 822 obf: bootstrap.oy._ffu
    compositeMap: { squareList: { squareX: number; squareZ: number }[] };
    // 822 obf: bootstrap.oy._bnn
    waterPatches: unknown;
    // 822 obf: bootstrap.oy._bnm
    buildWorld: unknown;
    // 822 obf: bootstrap.oy._msx
    terrainData: ArrayBuffer[] | null;
    // 822 obf: bootstrap.oy._msy
    field_3671: unknown;

    // 822 obf: bootstrap.oy.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 822 obf: bootstrap._hfe
            squareList: { squareX: number; squareZ: number }[];
        },
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1263 ');
        }
        super(class_37.field_1867, AssetWorkerMessage.field_1867, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.compositeMap = arg4;
        this.waterPatches = arg5;
        this.buildWorld = arg6;
        this.terrainData = null;
        this.field_3671 = null;
    }

    // 822 obf: bootstrap.oy._dry
    method_1989(
        arg0: typeof Js5ResourceProvider,
        arg1?: unknown
    ):
        | {
              field_2042: {
                  squareX: number;
                  squareZ: number;
                  compositeMap: unknown;
                  terrainData: ArrayBuffer[] | null;
                  requestedLod: unknown;
                  waterPatches: unknown;
                  buildWorld: unknown;
              };
              field_2043: ArrayBuffer[] | null;
          }
        | null
        | undefined {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const var1 = this.method_3575(arg0, this.squareX, this.squareZ);
                if (var1 === null) {
                    return null;
                } else if (var1 === undefined) {
                    return undefined;
                } else {
                    this.terrainData = [var1.getData()];
                }
            }
        } else {
            if (this.compositeMap.squareList.length < 1) {
                return undefined;
            }
            if (this.terrainData === null) {
                const var2 = new Array<ArrayBuffer>(this.compositeMap.squareList.length);
                let var3 = true;
                for (let var4 = 0; var4 < this.compositeMap.squareList.length; var4++) {
                    const var5 = this.method_3575(
                        arg0,
                        this.compositeMap.squareList[var4].squareX,
                        this.compositeMap.squareList[var4].squareZ
                    );
                    if (var5 === null) {
                        var3 = false;
                    } else if (var5 !== undefined) {
                        var2[var4] = var5.getData();
                    } else {
                        var2[var4] = new ArrayBuffer(0);
                    }
                }
                if (var3) {
                    this.terrainData = var2;
                } else {
                    return null;
                }
            }
        }
        const var6 = {
            squareX: this.squareX,
            squareZ: this.squareZ,
            compositeMap: this.compositeMap,
            terrainData: this.terrainData,
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            buildWorld: this.buildWorld
        };
        const var7 = this.terrainData;
        return {
            field_2042: var6,
            field_2043: var7
        };
    }

    // 822 obf: bootstrap.oy._mta
    method_3575(arg0: typeof Js5ResourceProvider, arg1: number, arg2: number): Packet | null | undefined {
        const var1 = arg1 | (arg2 << 7);
        const var2 = arg0.method_581(Js5Archive.field_567, var1, MapFileType.field_2689);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 === false) {
            return null;
        } else {
            return arg0.getFile(Js5Archive.field_567, var1, MapFileType.field_2689, Js5FetchPriority.COPY);
        }
    }

    // 822 obf: bootstrap.oy._gdn
    method_1990(arg0: unknown): void {
        this.field_3671 = arg0;
    }

    // 822 obf: bootstrap.oy._drt
    method_1991(): unknown {
        return this.field_3671;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
