// 858 f.dnl (module 196)
import type { WorkerResources, TerrainMaterial } from '../../AssetWorkerMessage';
import { Packet } from '../../../../../bytepacking/Packet';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import type { BuildNPCRequest } from './BuildNPCMain';

export class BuildNPCWorker {
    readonly name: string;

    private readonly models: ArrayBuffer[];
    private readonly scales: number[];
    private readonly rotations: number[][];
    private readonly translations: number[][];
    private readonly recolourFrom: number[];
    private readonly recolourTo: number[];
    private readonly retextureFrom: number[];
    private readonly retextureTo: number[];
    private readonly resize: Float32Array<ArrayBufferLike>;
    private readonly ambient: number;

    private model: Model | ModelRaw | null;
    private k: boolean;
    private textureAtlasesInfo: TextureAtlasesInfo | null;

    constructor({ request }: { request: BuildNPCRequest }) {
        const {
            member2597: models,
            member8479: scales,
            member8480: rotations,
            member8481: translations,
            recol_s: recolourFrom,
            recol_d: recolourTo,
            member2601: retextureFrom,
            member2602: retextureTo,
            resize,
            member2165: ambient
        } = request;
        this.models = models;
        this.scales = scales;
        this.rotations = rotations;
        this.translations = translations;
        this.recolourFrom = recolourFrom;
        this.recolourTo = recolourTo;
        this.retextureFrom = retextureFrom;
        this.retextureTo = retextureTo;
        this.resize = resize;
        this.ambient = ambient;
        this.model = null;
        this.k = false;
        this.textureAtlasesInfo = null;
        if (this.models === undefined) {
            throw new Error('1842 ');
        }
        this.name = '';
    }

    receiveConfigList(v: WorkerResources, x: number, u: TerrainMaterial[]) {}

    receiveTextureAtlases(u: TextureAtlasesInfo, v?: number) {
        this.textureAtlasesInfo = u;
        this.k = false;
    }

    service(F: WorkerResources, D: number) {
        let v: Model | ModelRaw;
        let G: ModelRT7;

        if (this.model === null) {
            const z: (Model | ModelRaw)[] = [];
            for (let B = 0; B < this.models.length; B++) {
                const packet = new Packet(undefined, this.models[B]);
                const u = packet.g1();
                packet.setPos(0);

                if (u === HillChange.member1859) {
                    v = new Model(packet);
                    if (v.getModelVersion() < 13) {
                        v.scaleByPowerOfTwo(2);
                    }
                    if (this.scales !== undefined && this.scales[B] !== undefined && this.scales[B] !== 0) {
                        v.scale(this.scales[B], this.scales[B], this.scales[B]);
                    }
                    if (this.rotations !== undefined && this.rotations[B] !== undefined) {
                        v.rotate(this.rotations[B]);
                    }
                    if (this.translations !== undefined && this.translations[B] !== undefined) {
                        v.translate(this.translations[B]);
                    }
                } else if (u === HillChange.member1860) {
                    v = new ModelRaw({
                        data: packet
                    });
                } else {
                    throw new Error('1843 ' + u);
                }
                z.push(v);
            }
            if (z.length === 1) {
                this.model = z[0];
            } else if (z.every((part): part is Model => part instanceof Model)) {
                this.model = new Model(undefined, z);
            } else {
                this.model = new ModelRaw({
                    member1876: z
                });
            }
            if (this.model instanceof Model && this.recolourFrom !== undefined && this.recolourFrom !== null) {
                this.model.recolourAll(this.recolourFrom, this.recolourTo);
            }
            if (this.model instanceof Model && this.retextureFrom !== undefined && this.retextureFrom !== null) {
                this.model.retextureAll(this.retextureFrom, this.retextureTo);
            }
            if (this.model instanceof Model && this.resize !== undefined && this.resize !== null) {
                this.model.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.model instanceof Model && this.ambient !== undefined) {
                this.model.applyAmbient(this.ambient);
            }
        }
        if (this.textureAtlasesInfo === null) {
            const E = this.model.member1885(BillboardManager);
            if (E.length > 0) {
                if (!this.k) {
                    F.requestMaterials(E, D);
                    this.k = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = new TextureAtlasesInfo({
                    empty: true
                });
            }
        }
        if (this.model.getHillChangeMode() === HillChange.member1859) {
            G = new ModelRT7(this.model, undefined, undefined, this.textureAtlasesInfo);
        } else {
            G = new ModelRT7(undefined, this.model, undefined, this.textureAtlasesInfo);
        }
        const x: ArrayBuffer[] = [];
        const y = {
            member680: G.serialize(false, x),
            member2603: this.model instanceof Model ? this.model.serialize(false, x) : undefined
        };
        return {
            result: y,
            resultTransfers: x
        };
    }
}
