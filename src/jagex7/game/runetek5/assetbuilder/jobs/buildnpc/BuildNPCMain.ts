import type { class_108 } from '../../../../../unidentified/class_108';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_111 } from '../../../../../unidentified/class_111';
import { class_65 } from '../../../../../unidentified/class_65';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 831 obf: bootstrap.bkz
export class BuildNPCMain extends class_65 {
    // 831 obf: bootstrap.bkz._ich
    field_2293: {
        method_2616: () => unknown;
        method_339: () => unknown;
        method_340: () => unknown;
        method_2617: () => unknown;
        method_1584: () => unknown;
        method_2423: () => Float32Array<ArrayBufferLike> | null;
        method_2618: () => number;
    };
    // 831 obf: bootstrap.bkz._jdm
    field_3071: {
        method_2612: () => unknown;
        method_2613: () => unknown;
        method_2614: () => unknown;
        method_2615: () => unknown;
        method_339: () => unknown;
        method_340: () => unknown;
    };
    // 831 obf: bootstrap.bkz._jdo
    modelData: unknown[] | null;
    // 831 obf: bootstrap.bkz._jdp
    field_3072: unknown;

    // 831 obf: bootstrap.bkz.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 831 obf: bootstrap._ghr
            method_2612: () => unknown;

            // 831 obf: bootstrap._kkr
            method_2613: () => unknown;

            // 831 obf: bootstrap._kks
            method_2614: () => unknown;

            // 831 obf: bootstrap._kkt
            method_2615: () => unknown;

            // 831 obf: bootstrap._bfs
            method_339: () => unknown;

            // 831 obf: bootstrap._bft
            method_340: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('303 ');
        }
        super(class_111.field_2465, AssetWorkerMessage.field_2440, arg0);
        this.field_2293 = arg1;
        this.field_3071 = arg2;
        this.modelData = null;
        this.field_3072 = null;
    }

    // 831 obf: bootstrap.bkz._drz
    method_1963(
        arg0: {
            // 831 obf: bootstrap._uau
            method_834: (arg0: class_108, arg1: number, arg2: number) => boolean;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_2452: {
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
              field_2453: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_2293.method_2616();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_3071 !== undefined) {
            if (this.field_3071.method_2612() !== undefined) {
                var1 = this.field_3071.method_2612();
            }
            var2 = this.field_3071.method_2613();
            var3 = this.field_3071.method_2614();
            var4 = this.field_3071.method_2615();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_834(Js5Archive.field_1063, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_1063, (var1 as number[])[var8], 0, Js5FetchPriority.field_1051);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_3071 !== undefined) {
            var10 = this.field_3071.method_339();
            var11 = this.field_3071.method_340();
        }
        if (var10 === undefined) {
            var10 = this.field_2293.method_339();
        }
        if (var11 === undefined) {
            var11 = this.field_2293.method_340();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_2293.method_2617(),
            recol_d: var10,
            retextureFrom: this.field_2293.method_1584(),
            retextureTo: var11,
            resize: this.field_2293.method_2423(),
            faceAmbient: this.field_2293.method_2618()
        };
        return {
            field_2452: var12,
            field_2453: this.modelData
        };
    }

    // 831 obf: bootstrap.bkz._gem
    method_1972(arg0: unknown): void {
        this.field_3072 = arg0;
    }

    // 831 obf: bootstrap.bkz._drv
    method_1995(): unknown {
        return this.field_3072;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
