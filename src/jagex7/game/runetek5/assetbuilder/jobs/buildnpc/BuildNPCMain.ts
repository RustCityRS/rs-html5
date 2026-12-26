import type { class_86 } from '../../../../../unidentified/class_86';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_115 } from '../../../../../unidentified/class_115';
import { class_37 } from '../../../../../unidentified/class_37';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 822 obf: bootstrap.no
export class BuildNPCMain extends class_115 {
    // 822 obf: bootstrap.no._hwv
    field_1691: {
        method_2408: () => unknown;
        method_1833: () => unknown;
        method_1109: () => unknown;
        method_2409: () => unknown;
        method_1108: () => unknown;
        method_2410: () => Float32Array<ArrayBufferLike> | null;
        method_2411: () => number;
    };
    // 822 obf: bootstrap.no._ixp
    field_2929: {
        method_2010: () => unknown;
        method_2405: () => unknown;
        method_2406: () => unknown;
        method_2407: () => unknown;
        method_1833: () => unknown;
        method_1109: () => unknown;
    };
    // 822 obf: bootstrap.no._ixq
    modelData: unknown[] | null;
    // 822 obf: bootstrap.no._ixs
    field_2930: unknown;

    // 822 obf: bootstrap.no.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 822 obf: bootstrap._ggq
            method_2010: () => unknown;

            // 822 obf: bootstrap._kep
            method_2405: () => unknown;

            // 822 obf: bootstrap._ker
            method_2406: () => unknown;

            // 822 obf: bootstrap._kes
            method_2407: () => unknown;

            // 822 obf: bootstrap._bfa
            method_1833: () => unknown;

            // 822 obf: bootstrap._bfc
            method_1109: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1040 ');
        }
        super(class_37.field_1866, AssetWorkerMessage.field_2038, arg0);
        this.field_1691 = arg1;
        this.field_2929 = arg2;
        this.modelData = null;
        this.field_2930 = null;
    }

    // 822 obf: bootstrap.no._dry
    method_1989(
        arg0: {
            // 822 obf: bootstrap._tqo
            method_581: (arg0: class_86, arg1: number, arg2: number) => boolean;

            // 822 obf: bootstrap.getFile
            getFile: (arg0: class_86, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_2042: {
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
              field_2043: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_1691.method_2408();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_2929 !== undefined) {
            if (this.field_2929.method_2010() !== undefined) {
                var1 = this.field_2929.method_2010();
            }
            var2 = this.field_2929.method_2405();
            var3 = this.field_2929.method_2406();
            var4 = this.field_2929.method_2407();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_581(Js5Archive.field_568, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_568, (var1 as number[])[var8], 0, Js5FetchPriority.field_192);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_2929 !== undefined) {
            var10 = this.field_2929.method_1833();
            var11 = this.field_2929.method_1109();
        }
        if (var10 === undefined) {
            var10 = this.field_1691.method_1833();
        }
        if (var11 === undefined) {
            var11 = this.field_1691.method_1109();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_1691.method_2409(),
            recol_d: var10,
            retextureFrom: this.field_1691.method_1108(),
            retextureTo: var11,
            resize: this.field_1691.method_2410(),
            faceAmbient: this.field_1691.method_2411()
        };
        return {
            field_2042: var12,
            field_2043: this.modelData
        };
    }

    // 822 obf: bootstrap.no._gdn
    method_1990(arg0: unknown): void {
        this.field_2930 = arg0;
    }

    // 822 obf: bootstrap.no._drt
    method_1991(): unknown {
        return this.field_2930;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
