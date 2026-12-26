import type { class_136 } from '../../../../../unidentified/class_136';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_146 } from '../../../../../unidentified/class_146';
import { class_54 } from '../../../../../unidentified/class_54';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 783 obf: bootstrap.pd
export class BuildNPCMain extends class_54 {
    // 783 obf: bootstrap.pd._hpw
    field_1766: {
        method_1788: () => unknown;
        method_1783: () => unknown;
        method_1784: () => unknown;
        method_1789: () => unknown;
        method_1790: () => unknown;
        method_1791: () => Float32Array<ArrayBufferLike> | null;
        method_1792: () => number;
    };
    // 783 obf: bootstrap.pd._iqf
    field_1767: {
        method_1779: () => unknown;
        method_1780: () => unknown;
        method_1781: () => unknown;
        method_1782: () => unknown;
        method_1783: () => unknown;
        method_1784: () => unknown;
    };
    // 783 obf: bootstrap.pd._iqg
    modelData: unknown[] | null;
    // 783 obf: bootstrap.pd._iqh
    field_1768: unknown;

    // 783 obf: bootstrap.pd.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 783 obf: bootstrap._gak
            method_1779: () => unknown;

            // 783 obf: bootstrap._jxn
            method_1780: () => unknown;

            // 783 obf: bootstrap._jxo
            method_1781: () => unknown;

            // 783 obf: bootstrap._jxp
            method_1782: () => unknown;

            // 783 obf: bootstrap._bem
            method_1783: () => unknown;

            // 783 obf: bootstrap._beo
            method_1784: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1194 ');
        }
        super(class_146.field_1735, AssetWorkerMessage.field_1760, arg0);
        this.field_1766 = arg1;
        this.field_1767 = arg2;
        this.modelData = null;
        this.field_1768 = null;
    }

    // 783 obf: bootstrap.pd._dpg
    method_1785(
        arg0: {
            // 783 obf: bootstrap._ssf
            method_582: (arg0: class_136, arg1: number, arg2: number) => boolean;

            // 783 obf: bootstrap.getFile
            getFile: (arg0: class_136, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_1764: {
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
              field_1765: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_1766.method_1788();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_1767 !== undefined) {
            if (this.field_1767.method_1779() !== undefined) {
                var1 = this.field_1767.method_1779();
            }
            var2 = this.field_1767.method_1780();
            var3 = this.field_1767.method_1781();
            var4 = this.field_1767.method_1782();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_582(Js5Archive.field_996, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_996, (var1 as number[])[var8], 0, Js5FetchPriority.field_394);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_1767 !== undefined) {
            var10 = this.field_1767.method_1783();
            var11 = this.field_1767.method_1784();
        }
        if (var10 === undefined) {
            var10 = this.field_1766.method_1783();
        }
        if (var11 === undefined) {
            var11 = this.field_1766.method_1784();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_1766.method_1789(),
            recol_d: var10,
            retextureFrom: this.field_1766.method_1790(),
            retextureTo: var11,
            resize: this.field_1766.method_1791(),
            faceAmbient: this.field_1766.method_1792()
        };
        return {
            field_1764: var12,
            field_1765: this.modelData
        };
    }

    // 783 obf: bootstrap.pd._fxx
    method_1786(arg0: unknown): void {
        this.field_1768 = arg0;
    }

    // 783 obf: bootstrap.pd._dpa
    method_1787(): unknown {
        return this.field_1768;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
