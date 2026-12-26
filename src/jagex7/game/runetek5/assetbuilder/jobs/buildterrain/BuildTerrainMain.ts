import type { Packet } from '../../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_117 } from '../../../../../unidentified/class_117';
import { class_5 } from '../../../../../unidentified/class_5';
import { Js5Archive } from '../../../config/Js5Archive';
import { MapFileType } from '../../../map/MapFileType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 855 obf: bootstrap.bpd
export class BuildTerrainMain extends class_5 {
    // 855 obf: bootstrap.bpd._cui
    squareX: number;
    // 855 obf: bootstrap.bpd._cuj
    squareZ: number;
    // 855 obf: bootstrap.bpd._gby
    requestedLod: unknown;
    // 855 obf: bootstrap.bpd._fce
    compositeMap: { squareList: { squareX: number; squareZ: number }[] };
    // 855 obf: bootstrap.bpd._bnn
    waterPatches: unknown;
    // 855 obf: bootstrap.bpd._bnm
    buildWorld: unknown;
    // 855 obf: bootstrap.bpd._myb
    terrainData: ArrayBuffer[] | null;
    // 855 obf: bootstrap.bpd._myc
    field_2793: unknown;

    // 855 obf: bootstrap.bpd.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: {
            // 855 obf: bootstrap._hfx
            squareList: { squareX: number; squareZ: number }[];
        },
        arg5: unknown,
        arg6: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1318 ');
        }
        super(class_117.field_2069, AssetWorkerMessage.field_2069, arg0);
        this.squareX = arg1;
        this.squareZ = arg2;
        this.requestedLod = arg3;
        this.compositeMap = arg4;
        this.waterPatches = arg5;
        this.buildWorld = arg6;
        this.terrainData = null;
        this.field_2793 = null;
    }

    // 855 obf: bootstrap.bpd._dpb
    method_1804(
        arg0: typeof Js5ResourceProvider,
        arg1?: unknown
    ):
        | {
              field_2092: {
                  squareX: number;
                  squareZ: number;
                  compositeMap: unknown;
                  terrainData: ArrayBuffer[] | null;
                  requestedLod: unknown;
                  waterPatches: unknown;
                  buildWorld: unknown;
              };
              field_2093: ArrayBuffer[] | null;
          }
        | null
        | undefined {
        if (this.compositeMap === undefined) {
            if (this.terrainData === null) {
                const var1 = this.method_2518(arg0, this.squareX, this.squareZ);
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
                    const var5 = this.method_2518(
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
            field_2092: var6,
            field_2093: var7
        };
    }

    // 855 obf: bootstrap.bpd._myd
    method_2518(arg0: typeof Js5ResourceProvider, arg1: number, arg2: number): Packet | null | undefined {
        const var1 = arg1 | (arg2 << 7);
        const var2 = arg0.method_778(Js5Archive.field_393, var1, MapFileType.field_2789);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 === false) {
            return null;
        } else {
            return arg0.getFile(Js5Archive.field_393, var1, MapFileType.field_2789, Js5FetchPriority.COPY);
        }
    }

    // 855 obf: bootstrap.bpd._gce
    method_1805(arg0: unknown): void {
        this.field_2793 = arg0;
    }

    // 855 obf: bootstrap.bpd._dow
    method_1806(): unknown {
        return this.field_2793;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
