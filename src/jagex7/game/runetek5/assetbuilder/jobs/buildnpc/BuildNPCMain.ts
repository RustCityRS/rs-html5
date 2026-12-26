import type { class_139 } from '../../../../../unidentified/class_139';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_129 } from '../../../../../unidentified/class_129';
import { class_158 } from '../../../../../unidentified/class_158';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 780 obf: bootstrap.bca
export class BuildNPCMain extends class_129 {
    // 780 obf: bootstrap.bca._hqn
    field_2333: {
        method_1843: () => unknown;
        method_1491: () => unknown;
        method_1492: () => unknown;
        method_1844: () => unknown;
        method_1845: () => unknown;
        method_1846: () => Float32Array<ArrayBufferLike> | null;
        method_1847: () => number;
    };
    // 780 obf: bootstrap.bca._iql
    field_2334: {
        method_1490: () => unknown;
        method_1840: () => unknown;
        method_1841: () => unknown;
        method_1842: () => unknown;
        method_1491: () => unknown;
        method_1492: () => unknown;
    };
    // 780 obf: bootstrap.bca._iqm
    modelData: unknown[] | null;
    // 780 obf: bootstrap.bca._iqo
    field_2335: unknown;

    // 780 obf: bootstrap.bca.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 780 obf: bootstrap._gaq
            method_1490: () => unknown;

            // 780 obf: bootstrap._jwy
            method_1840: () => unknown;

            // 780 obf: bootstrap._jxa
            method_1841: () => unknown;

            // 780 obf: bootstrap._jxb
            method_1842: () => unknown;

            // 780 obf: bootstrap._bev
            method_1491: () => unknown;

            // 780 obf: bootstrap._bex
            method_1492: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('918 ');
        }
        super(class_158.field_2289, AssetWorkerMessage.field_2201, arg0);
        this.field_2333 = arg1;
        this.field_2334 = arg2;
        this.modelData = null;
        this.field_2335 = null;
    }

    // 780 obf: bootstrap.bca._dpz
    method_1773(
        arg0: {
            // 780 obf: bootstrap._srg
            method_539: (arg0: class_139, arg1: number, arg2: number) => boolean;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_2203: {
                  modelData: unknown[] | null;
                  modelScales: unknown;
                  modelRotations: unknown;
                  modelTranslations: unknown;
                  recol_s: unknown;
                  recol_d: unknown;
                  retextureFrom: unknown;
                  retextureTo: unknown;
                  resize: unknown;
                  faceAmbient: unknown;
              };
              field_2204: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_2333.method_1843();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_2334 !== undefined) {
            if (this.field_2334.method_1490() !== undefined) {
                var1 = this.field_2334.method_1490();
            }
            var2 = this.field_2334.method_1840();
            var3 = this.field_2334.method_1841();
            var4 = this.field_2334.method_1842();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_539(Js5Archive.field_876, (var1 as number[])[var6], 0);
                if (var7 === undefined) {
                    return undefined;
                }
                if (var7 === false) {
                    var5 = false;
                }
            }
        }
        if (!var5) {
            return null;
        }
        this.modelData = new Array<unknown>();
        for (let var8 = 0; var8 < (var1 as { length: number }).length; var8++) {
            if ((var1 as number[])[var8] !== -1) {
                const var9 = arg0.getFile(Js5Archive.field_876, (var1 as number[])[var8], 0, Js5FetchPriority.field_575);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_2334 !== undefined) {
            var10 = this.field_2334.method_1491();
            var11 = this.field_2334.method_1492();
        }
        if (var10 === undefined) {
            var10 = this.field_2333.method_1491();
        }
        if (var11 === undefined) {
            var11 = this.field_2333.method_1492();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_2333.method_1844(),
            recol_d: var10,
            retextureFrom: this.field_2333.method_1845(),
            retextureTo: var11,
            resize: this.field_2333.method_1846(),
            faceAmbient: this.field_2333.method_1847()
        };
        return {
            field_2203: var12,
            field_2204: this.modelData
        };
    }

    // 780 obf: bootstrap.bca._fyc
    method_1782(arg0: unknown): void {
        this.field_2335 = arg0;
    }

    // 780 obf: bootstrap.bca._dpu
    method_1792(): unknown {
        return this.field_2335;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
