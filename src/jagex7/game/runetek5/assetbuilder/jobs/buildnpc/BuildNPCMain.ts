import type { class_65 } from '../../../../../unidentified/class_65';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_117 } from '../../../../../unidentified/class_117';
import { class_5 } from '../../../../../unidentified/class_5';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 855 obf: bootstrap.bfa
export class BuildNPCMain extends class_5 {
    // 855 obf: bootstrap.bfa._ian
    field_3289: {
        method_3185: () => unknown;
        method_1967: () => unknown;
        method_1968: () => unknown;
        method_1970: () => unknown;
        method_1971: () => unknown;
        method_1972: () => Float32Array<ArrayBufferLike> | null;
        method_1973: () => number;
    };
    // 855 obf: bootstrap.bfa._jbg
    field_2166: {
        method_1874: () => unknown;
        method_3190: () => unknown;
        method_3191: () => unknown;
        method_3192: () => unknown;
        method_1967: () => unknown;
        method_1968: () => unknown;
    };
    // 855 obf: bootstrap.bfa._jbi
    modelData: unknown[] | null;
    // 855 obf: bootstrap.bfa._jbj
    field_3477: unknown;

    // 855 obf: bootstrap.bfa.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 855 obf: bootstrap._gfk
            method_1874: () => unknown;

            // 855 obf: bootstrap._kit
            method_3190: () => unknown;

            // 855 obf: bootstrap._kiv
            method_3191: () => unknown;

            // 855 obf: bootstrap._kix
            method_3192: () => unknown;

            // 855 obf: bootstrap._beq
            method_1967: () => unknown;

            // 855 obf: bootstrap._bes
            method_1968: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1095 ');
        }
        super(class_117.field_2068, AssetWorkerMessage.field_2090, arg0);
        this.field_3289 = arg1;
        this.field_2166 = arg2;
        this.modelData = null;
        this.field_3477 = null;
    }

    // 855 obf: bootstrap.bfa._dpb
    method_1804(
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_2092: {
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
              field_2093: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_3289.method_3185();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_2166 !== undefined) {
            if (this.field_2166.method_1874() !== undefined) {
                var1 = this.field_2166.method_1874();
            }
            var2 = this.field_2166.method_3190();
            var3 = this.field_2166.method_3191();
            var4 = this.field_2166.method_3192();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_778(Js5Archive.field_394, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_394, (var1 as number[])[var8], 0, Js5FetchPriority.field_325);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_2166 !== undefined) {
            var10 = this.field_2166.method_1967();
            var11 = this.field_2166.method_1968();
        }
        if (var10 === undefined) {
            var10 = this.field_3289.method_1967();
        }
        if (var11 === undefined) {
            var11 = this.field_3289.method_1968();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_3289.method_1970(),
            recol_d: var10,
            retextureFrom: this.field_3289.method_1971(),
            retextureTo: var11,
            resize: this.field_3289.method_1972(),
            faceAmbient: this.field_3289.method_1973()
        };
        return {
            field_2092: var12,
            field_2093: this.modelData
        };
    }

    // 855 obf: bootstrap.bfa._gce
    method_1805(arg0: unknown): void {
        this.field_3477 = arg0;
    }

    // 855 obf: bootstrap.bfa._dow
    method_1806(): unknown {
        return this.field_3477;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
