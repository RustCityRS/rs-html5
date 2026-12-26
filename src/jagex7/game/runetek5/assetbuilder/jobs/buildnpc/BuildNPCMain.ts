import type { class_45 } from '../../../../../unidentified/class_45';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { class_82 } from '../../../../../unidentified/class_82';
import { class_40 } from '../../../../../unidentified/class_40';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 854 obf: bootstrap.bbp
export class BuildNPCMain extends class_82 {
    // 854 obf: bootstrap.bbp._ial
    field_2009: {
        method_2010: () => unknown;
        method_2008: () => unknown;
        method_2009: () => unknown;
        method_2011: () => unknown;
        method_2012: () => unknown;
        method_2013: () => Float32Array<ArrayBufferLike> | null;
        method_2014: () => number;
    };
    // 854 obf: bootstrap.bbp._jbi
    field_2010: {
        method_1680: () => unknown;
        method_2005: () => unknown;
        method_2006: () => unknown;
        method_2007: () => unknown;
        method_2008: () => unknown;
        method_2009: () => unknown;
    };
    // 854 obf: bootstrap.bbp._jbj
    modelData: unknown[] | null;
    // 854 obf: bootstrap.bbp._jbk
    field_2011: unknown;

    // 854 obf: bootstrap.bbp.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 854 obf: bootstrap._gfr
            method_1680: () => unknown;

            // 854 obf: bootstrap._kie
            method_2005: () => unknown;

            // 854 obf: bootstrap._kif
            method_2006: () => unknown;

            // 854 obf: bootstrap._kig
            method_2007: () => unknown;

            // 854 obf: bootstrap._beu
            method_2008: () => unknown;

            // 854 obf: bootstrap._bev
            method_2009: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1304 ');
        }
        super(class_40.field_1028, AssetWorkerMessage.field_1025, arg0);
        this.field_2009 = arg1;
        this.field_2010 = arg2;
        this.modelData = null;
        this.field_2011 = null;
    }

    // 854 obf: bootstrap.bbp._dpx
    method_985(
        arg0: {
            // 854 obf: bootstrap._ucq
            method_589: (arg0: class_45, arg1: number, arg2: number) => boolean;

            // 854 obf: bootstrap.getFile
            getFile: (arg0: class_45, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_1038: {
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
              field_1039: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_2009.method_2010();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_2010 !== undefined) {
            if (this.field_2010.method_1680() !== undefined) {
                var1 = this.field_2010.method_1680();
            }
            var2 = this.field_2010.method_2005();
            var3 = this.field_2010.method_2006();
            var4 = this.field_2010.method_2007();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.method_589(Js5Archive.field_655, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.field_655, (var1 as number[])[var8], 0, Js5FetchPriority.field_464);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_2010 !== undefined) {
            var10 = this.field_2010.method_2008();
            var11 = this.field_2010.method_2009();
        }
        if (var10 === undefined) {
            var10 = this.field_2009.method_2008();
        }
        if (var11 === undefined) {
            var11 = this.field_2009.method_2009();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_2009.method_2011(),
            recol_d: var10,
            retextureFrom: this.field_2009.method_2012(),
            retextureTo: var11,
            resize: this.field_2009.method_2013(),
            faceAmbient: this.field_2009.method_2014()
        };
        return {
            field_1038: var12,
            field_1039: this.modelData
        };
    }

    // 854 obf: bootstrap.bbp._gce
    method_987(arg0: unknown): void {
        this.field_2011 = arg0;
    }

    // 854 obf: bootstrap.bbp._dpr
    method_988(): unknown {
        return this.field_2011;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
