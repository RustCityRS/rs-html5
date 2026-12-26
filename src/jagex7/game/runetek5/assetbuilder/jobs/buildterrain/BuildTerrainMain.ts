import type { Packet } from '../../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_129 } from '../../../../../unidentified/class_129';
import { class_158 } from '../../../../../unidentified/class_158';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 780 obf: bootstrap.bqx
export class BuildTerrainMain extends class_129 {
    // 780 obf: bootstrap.bqx._csz
    squareX: number;
    // 780 obf: bootstrap.bqx._ctb
    squareZ: number;
    // 780 obf: bootstrap.bqx._fxw
    requestedLod: unknown;
    // 780 obf: bootstrap.bqx._fah
    compositeMap: { squareList: { squareX: number; squareZ: number }[] };
    // 780 obf: bootstrap.bqx._bns
    waterPatches: unknown;
    // 780 obf: bootstrap.bqx._bnr
    buildWorld: unknown;
    // 780 obf: bootstrap.bqx._mjq
    terrainData: ArrayBuffer[] | null;
    // 780 obf: bootstrap.bqx._mjr
    field_3513: unknown;

    // 780 obf: bootstrap.bqx.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 780 obf: bootstrap._gzj
            squareList: { squareX: number; squareZ: number }[];
        },
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1139 ');
        }
        super(class_158.field_2198, AssetWorkerMessage.field_2198, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.compositeMap = arg4;
        this.waterPatches = arg5;
        this.buildWorld = arg6;
        this.terrainData = null;
        this.field_3513 = null;
    }

    // 780 obf: bootstrap.bqx._dpz
    method_1773(
        arg0: typeof Js5ResourceProvider,
        arg1?: unknown
    ):
        | {
              field_2203: {
                  squareX: number;
                  squareZ: number;
                  compositeMap: unknown;
                  terrainData: ArrayBuffer[] | null;
                  requestedLod: unknown;
                  waterPatches: unknown;
                  buildWorld: unknown;
              };
              field_2204: ArrayBuffer[] | null;
          }
        | null
        | undefined {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const var1 = this.method_3175(arg0, this.squareX, this.squareZ);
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
                    const var5 = this.method_3175(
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
            field_2203: var6,
            field_2204: var7
        };
    }

    // 780 obf: bootstrap.bqx._mjt
    method_3175(arg0: typeof Js5ResourceProvider, arg1: number, arg2: number): Packet | null | undefined {
        const var1 = arg1 | (arg2 << 7);
        const var2 = arg0.method_539(Js5Archive.field_875, var1, MapFileType.field_3463);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 === false) {
            return null;
        } else {
            return arg0.getFile(Js5Archive.field_875, var1, MapFileType.field_3463, Js5FetchPriority.COPY);
        }
    }

    // 780 obf: bootstrap.bqx._fyc
    method_1782(arg0: unknown): void {
        this.field_3513 = arg0;
    }

    // 780 obf: bootstrap.bqx._dpu
    method_1792(): unknown {
        return this.field_3513;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
