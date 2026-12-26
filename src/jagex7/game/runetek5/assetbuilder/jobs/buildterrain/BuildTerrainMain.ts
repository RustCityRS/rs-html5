import type { Packet } from '../../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_100 } from '../../../../../unidentified/class_100';
import { class_167 } from '../../../../../unidentified/class_167';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 789 obf: bootstrap.fy
export class BuildTerrainMain extends class_100 {
    // 789 obf: bootstrap.fy._ctn
    squareX: number;
    // 789 obf: bootstrap.fy._ctp
    squareZ: number;
    // 789 obf: bootstrap.fy._gaw
    requestedLod: unknown;
    // 789 obf: bootstrap.fy._fcg
    compositeMap: { squareList: { squareX: number; squareZ: number }[] };
    // 789 obf: bootstrap.fy._bnh
    waterPatches: unknown;
    // 789 obf: bootstrap.fy._bng
    buildWorld: unknown;
    // 789 obf: bootstrap.fy._mob
    terrainData: ArrayBuffer[] | null;
    // 789 obf: bootstrap.fy._moc
    field_3289: unknown;

    // 789 obf: bootstrap.fy.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 789 obf: bootstrap._hbl
            squareList: { squareX: number; squareZ: number }[];
        },
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('954 ');
        }
        super(class_167.field_3093, AssetWorkerMessage.field_3093, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.compositeMap = arg4;
        this.waterPatches = arg5;
        this.buildWorld = arg6;
        this.terrainData = null;
        this.field_3289 = null;
    }

    // 789 obf: bootstrap.fy._dqi
    method_2677(
        arg0: typeof Js5ResourceProvider,
        arg1?: unknown
    ):
        | {
              field_3287: {
                  squareX: number;
                  squareZ: number;
                  compositeMap: unknown;
                  terrainData: ArrayBuffer[] | null;
                  requestedLod: unknown;
                  waterPatches: unknown;
                  buildWorld: unknown;
              };
              field_3288: ArrayBuffer[] | null;
          }
        | null
        | undefined {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const var1 = this.method_2897(arg0, this.squareX, this.squareZ);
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
                    const var5 = this.method_2897(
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
            field_3287: var6,
            field_3288: var7
        };
    }

    // 789 obf: bootstrap.fy._moe
    method_2897(arg0: typeof Js5ResourceProvider, arg1: number, arg2: number): Packet | null | undefined {
        const var1 = arg1 | (arg2 << 7);
        const var2 = arg0.method_858(Js5Archive.field_276, var1, MapFileType.field_3276);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 === false) {
            return null;
        } else {
            return arg0.getFile(Js5Archive.field_276, var1, MapFileType.field_3276, Js5FetchPriority.COPY);
        }
    }

    // 789 obf: bootstrap.fy._gbd
    method_2898(arg0: unknown): void {
        this.field_3289 = arg0;
    }

    // 789 obf: bootstrap.fy._dqd
    method_2674(): unknown {
        return this.field_3289;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
