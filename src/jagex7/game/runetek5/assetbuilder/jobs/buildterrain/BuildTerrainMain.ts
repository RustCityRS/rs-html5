import type { Packet } from '../../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_111 } from '../../../../../unidentified/class_111';
import { class_65 } from '../../../../../unidentified/class_65';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 831 obf: bootstrap.og
export class BuildTerrainMain extends class_65 {
    // 831 obf: bootstrap.og._cux
    squareX: number;
    // 831 obf: bootstrap.og._cuy
    squareZ: number;
    // 831 obf: bootstrap.og._geg
    requestedLod: unknown;
    // 831 obf: bootstrap.og._fgd
    compositeMap: { squareList: { squareX: number; squareZ: number }[] };
    // 831 obf: bootstrap.og._bop
    waterPatches: unknown;
    // 831 obf: bootstrap.og._boo
    buildWorld: unknown;
    // 831 obf: bootstrap.og._mzo
    terrainData: ArrayBuffer[] | null;
    // 831 obf: bootstrap.og._mzq
    field_3436: unknown;

    // 831 obf: bootstrap.og.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 831 obf: bootstrap._hhg
            squareList: { squareX: number; squareZ: number }[];
        },
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('526 ');
        }
        super(class_111.field_2437, AssetWorkerMessage.field_2437, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.compositeMap = arg4;
        this.waterPatches = arg5;
        this.buildWorld = arg6;
        this.terrainData = null;
        this.field_3436 = null;
    }

    // 831 obf: bootstrap.og._drz
    method_1963(
        arg0: typeof Js5ResourceProvider,
        arg1?: unknown
    ):
        | {
              field_2452: {
                  squareX: number;
                  squareZ: number;
                  compositeMap: unknown;
                  terrainData: ArrayBuffer[] | null;
                  requestedLod: unknown;
                  waterPatches: unknown;
                  buildWorld: unknown;
              };
              field_2453: ArrayBuffer[] | null;
          }
        | null
        | undefined {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const var1 = this.method_2812(arg0, this.squareX, this.squareZ);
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
                    const var5 = this.method_2812(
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
            field_2452: var6,
            field_2453: var7
        };
    }

    // 831 obf: bootstrap.og._mzs
    method_2812(arg0: typeof Js5ResourceProvider, arg1: number, arg2: number): Packet | null | undefined {
        const var1 = arg1 | (arg2 << 7);
        const var2 = arg0.method_834(Js5Archive.field_1062, var1, MapFileType.field_3430);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 === false) {
            return null;
        } else {
            return arg0.getFile(Js5Archive.field_1062, var1, MapFileType.field_3430, Js5FetchPriority.COPY);
        }
    }

    // 831 obf: bootstrap.og._gem
    method_1972(arg0: unknown): void {
        this.field_3436 = arg0;
    }

    // 831 obf: bootstrap.og._drv
    method_1995(): unknown {
        return this.field_3436;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
