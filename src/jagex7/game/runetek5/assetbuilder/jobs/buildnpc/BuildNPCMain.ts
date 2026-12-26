import type { class_25 } from '../../../../../unidentified/class_25';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_100 } from '../../../../../unidentified/class_100';
import { class_167 } from '../../../../../unidentified/class_167';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 789 obf: bootstrap.bkk
export class BuildNPCMain extends class_100 {
    // 789 obf: bootstrap.bkk._hsk
    field_1745: {
        method_3393: () => unknown;
        method_1589: () => unknown;
        method_1590: () => unknown;
        method_2693: () => unknown;
        method_1592: () => unknown;
        method_1897: () => Float32Array<ArrayBufferLike> | null;
        method_2694: () => number;
    };
    // 789 obf: bootstrap.bkk._ism
    field_3116: {
        method_2286: () => unknown;
        method_3390: () => unknown;
        method_3391: () => unknown;
        method_3392: () => unknown;
        method_1589: () => unknown;
        method_1590: () => unknown;
    };
    // 789 obf: bootstrap.bkk._iso
    modelData: unknown[] | null;
    // 789 obf: bootstrap.bkk._isq
    field_3737: unknown;

    // 789 obf: bootstrap.bkk.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 789 obf: bootstrap._gea
            method_2286: () => unknown;

            // 789 obf: bootstrap._kaa
            method_3390: () => unknown;

            // 789 obf: bootstrap._kac
            method_3391: () => unknown;

            // 789 obf: bootstrap._kad
            method_3392: () => unknown;

            // 789 obf: bootstrap._beh
            method_1589: () => unknown;

            // 789 obf: bootstrap._bej
            method_1590: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('732 ');
        }
        super(class_167.field_3097, AssetWorkerMessage.field_3096, arg0);
        this.field_1745 = arg1;
        this.field_3116 = arg2;
        this.modelData = null;
        this.field_3737 = null;
    }

    // 789 obf: bootstrap.bkk._dqi
    method_2677(
        arg0: {
            // 789 obf: bootstrap._tck
            method_858: (arg0: class_25, arg1: number, arg2: number) => boolean;

            // 789 obf: bootstrap.getFile
            getFile: (arg0: class_25, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_3287: {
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
              field_3288: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_1745.method_3393();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_3116 !== undefined) {
            if (this.field_3116.method_2286() !== undefined) {
                var1 = this.field_3116.method_2286();
            }
            var2 = this.field_3116.method_3390();
            var3 = this.field_3116.method_3391();
            var4 = this.field_3116.method_3392();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_858(Js5Archive.field_277, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_277, (var1 as number[])[var8], 0, Js5FetchPriority.field_211);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_3116 !== undefined) {
            var10 = this.field_3116.method_1589();
            var11 = this.field_3116.method_1590();
        }
        if (var10 === undefined) {
            var10 = this.field_1745.method_1589();
        }
        if (var11 === undefined) {
            var11 = this.field_1745.method_1590();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_1745.method_2693(),
            recol_d: var10,
            retextureFrom: this.field_1745.method_1592(),
            retextureTo: var11,
            resize: this.field_1745.method_1897(),
            faceAmbient: this.field_1745.method_2694()
        };
        return {
            field_3287: var12,
            field_3288: this.modelData
        };
    }

    // 789 obf: bootstrap.bkk._gbd
    method_2898(arg0: unknown): void {
        this.field_3737 = arg0;
    }

    // 789 obf: bootstrap.bkk._dqd
    method_2674(): unknown {
        return this.field_3737;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
