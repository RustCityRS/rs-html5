// 858 bootstrap.bfa (module 527)
import type { SerializedModel as SerializedMesh } from '../../../../../graphics/runetek5/model/Model';
import type { SerializedModel as SerializedRenderModel } from '../../../../../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';

import type { NPCType } from '../../../config/npctype/NPCType';
import type { NPCTypeCustomisation } from '../../../config/npctype/NPCTypeCustomisation';
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { Js5Archive } from '../../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';

export interface BuildNPCRequest {
    member2597: ArrayBuffer[];
    member8479?: number[];
    member8480?: number[][];
    member8481?: number[][];
    recol_s: number[] | null;
    recol_d: number[] | null;
    member2601: number[] | null;
    member2602: number[] | null;
    resize: Float32Array | null;
    member2165: number;
}
export interface BuiltNPC {
    member680: SerializedRenderModel;
    member2603?: SerializedMesh;
}

export class BuildNPCMain extends AssetJob {
    readonly npcType: NPCType;
    readonly customisation?: NPCTypeCustomisation;

    modelData: ArrayBuffer[] | null = null;
    builtNPC: BuiltNPC | null = null;

    constructor(priority: number, npcType: NPCType, customisation?: NPCTypeCustomisation) {
        super(AssetJobType.BUILD_NPC, AssetWorkerMessage.BUILD_NPC_MODEL, priority);
        this.npcType = npcType;
        this.customisation = customisation;
    }

    runFirst(resourceProvider: typeof Js5ResourceProvider, _configs?: object) {
        let c = this.npcType.getModels();
        let h: number[] | undefined;
        let g: number[][] | undefined;
        let e: number[][] | undefined;
        if (this.customisation !== undefined) {
            if (this.customisation.getModels() !== undefined) {
                c = this.customisation.getModels();
            }
            h = this.customisation.getModelScales();
            g = this.customisation.getModelRotations();
            e = this.customisation.getModelTranslations();
        }
        if (c.length < 1) {
            return undefined;
        }
        let m = true;
        for (let k = 0; k < c.length; k++) {
            if (c[k] !== -1) {
                const o = resourceProvider.fileReady(Js5Archive.JS5_MODELS, c[k], 0);
                if (o === undefined) {
                    return undefined;
                }
                if (o === false) {
                    m = false;
                }
            }
        }
        if (!m) {
            return null;
        }
        this.modelData = new Array();
        for (let k = 0; k < c.length; k++) {
            if (c[k] !== -1) {
                const file = resourceProvider.getFile(Js5Archive.JS5_MODELS, c[k], 0, Js5FetchPriority.COPY_FOR_WORKER);
                this.modelData.push(file.getData());
            }
        }
        let recolD: number[] | undefined | null, retexD: number[] | undefined | null;
        if (this.customisation !== undefined) {
            recolD = this.customisation.getRecolD();
            retexD = this.customisation.getRetexD();
        }
        if (recolD === undefined) {
            recolD = this.npcType.getRecolD();
        }
        if (retexD === undefined) {
            retexD = this.npcType.getRetexD();
        }
        const d: BuildNPCRequest = {
            member2597: this.modelData,
            member8479: h,
            member8480: g,
            member8481: e,
            recol_s: this.npcType.getRecolS(),
            recol_d: recolD,
            member2601: this.npcType.getRetexS(),
            member2602: retexD,
            resize: this.npcType.getResize(),
            member2165: this.npcType.getAmbient()
        };
        return {
            request: d,
            requestTransfers: this.modelData
        };
    }

    acceptResult(b: BuiltNPC) {
        this.builtNPC = b;
    }

    getResult() {
        return this.builtNPC;
    }
}
