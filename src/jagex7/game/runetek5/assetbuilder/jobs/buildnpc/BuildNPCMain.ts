import type { Js5ArchiveSettings } from '../../../../../js5/Js5ArchiveSettings';
import type { NPCType } from '../../../config/npctype/NPCType';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Js5Archive } from '../../../config/Js5Archive';
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

// 858 obf: bootstrap.bfa
export class BuildNPCMain extends AssetJob {
    // 858 obf: bootstrap.bfa._ial
    field_1664: {
        getModels$1: () => unknown;
        getRecolD: () => unknown;
        getRetexD: () => unknown;
        getRecolS: () => unknown;
        getRetexS: () => unknown;
        getResize: () => Float32Array<ArrayBufferLike> | null;
        getAmbient: () => number;
    };
    // 858 obf: bootstrap.bfa._jbg
    field_1852: {
        getModels$0: () => unknown;
        method_1785: () => unknown;
        method_1786: () => unknown;
        method_1787: () => unknown;
        getRecolD: () => unknown;
        getRetexD: () => unknown;
    };
    // 858 obf: bootstrap.bfa._jbi
    modelData: unknown[] | null;
    // 858 obf: bootstrap.bfa._jbk
    field_1853: unknown;

    // 858 obf: bootstrap.bfa.<init>
    constructor(
        arg0: unknown,
        arg1: NPCType,
        arg2: {
            // 858 obf: bootstrap._gem
            getModels$0: () => unknown;

            // 858 obf: bootstrap._kis
            method_1785: () => unknown;

            // 858 obf: bootstrap._kiu
            method_1786: () => unknown;

            // 858 obf: bootstrap._kiv
            method_1787: () => unknown;

            // 858 obf: bootstrap._bfk
            getRecolD: () => unknown;

            // 858 obf: bootstrap._bfm
            getRetexD: () => unknown;
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1168 ');
        }
        super(AssetJobType.BUILD_NPC, AssetWorkerMessage.BUILD_NPC_MODEL, arg0);
        this.field_1664 = arg1;
        this.field_1852 = arg2;
        this.modelData = null;
        this.field_1853 = null;
    }

    // 858 obf: bootstrap.bfa._dpv
    runFirst(
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => { getData: () => unknown };
        },
        arg1?: unknown
    ):
        | {
              field_608: {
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
              field_609: unknown[] | null;
          }
        | null
        | undefined {
        let var1 = this.field_1664.getModels$1();
        let var2: unknown;
        let var3: unknown;
        let var4: unknown;
        if (this.field_1852 !== undefined) {
            if (this.field_1852.getModels$0() !== undefined) {
                var1 = this.field_1852.getModels$0();
            }
            var2 = this.field_1852.method_1785();
            var3 = this.field_1852.method_1786();
            var4 = this.field_1852.method_1787();
        }
        if ((var1 as { length: number }).length < 1) {
            return undefined;
        }
        let var5 = true;
        for (let var6 = 0; var6 < (var1 as { length: number }).length; var6++) {
            if ((var1 as number[])[var6] !== -1) {
                const var7 = arg0.fileReady(Js5Archive.JS5_MODELS, (var1 as number[])[var6], 0);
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
                const var9 = arg0.getFile(Js5Archive.JS5_MODELS, (var1 as number[])[var8], 0, Js5FetchPriority.COPY_FOR_WORKER);
                this.modelData.push(var9.getData());
            }
        }
        let var10: unknown;
        let var11: unknown;
        if (this.field_1852 !== undefined) {
            var10 = this.field_1852.getRecolD();
            var11 = this.field_1852.getRetexD();
        }
        if (var10 === undefined) {
            var10 = this.field_1664.getRecolD();
        }
        if (var11 === undefined) {
            var11 = this.field_1664.getRetexD();
        }
        const var12 = {
            modelData: this.modelData,
            modelScales: var2,
            modelRotations: var3,
            modelTranslations: var4,
            recol_s: this.field_1664.getRecolS(),
            recol_d: var10,
            retextureFrom: this.field_1664.getRetexS(),
            retextureTo: var11,
            resize: this.field_1664.getResize(),
            faceAmbient: this.field_1664.getAmbient()
        };
        return {
            field_608: var12,
            field_609: this.modelData
        };
    }

    // 858 obf: bootstrap.bfa._gbk
    method_613(arg0: unknown): void {
        this.field_1853 = arg0;
    }

    // 858 obf: bootstrap.bfa._dpq
    method_614(): unknown {
        return this.field_1853;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
