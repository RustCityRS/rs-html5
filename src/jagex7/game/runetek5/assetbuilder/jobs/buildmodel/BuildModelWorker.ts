// 858 g.fns, bootstrap.bsv (module 205)
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import { Packet } from '../../../../../bytepacking/Packet';
import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRaw } from '../../../../../graphics/runetek7/model/ModelRaw';
import { BillboardManager } from '../../../../../graphics/runetek7/model/billboards/BillboardManager';
import { TextureAtlasesInfo } from '../../../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { ModelRT7, type MeshSource } from '../../../../../graphics/runetek7/model/ModelRT7';

interface AtlasProvider {
    member2605(materialIds: ArrayLike<number>, jobId?: number): TextureAtlasesInfo | void;
}

function readMappings(packet: Packet | AssetTransferBuffer): Uint32Array | undefined {
    const count = packet.g1();
    if (!count) {
        return undefined;
    }
    const mappings = new Uint32Array(count);
    for (let i = 0; i < count; i++) {
        mappings[i] = packet.g2();
    }
    return mappings;
}

// The first part selects the mesh format for the entire location.
function isLegacyModelSet(parts: MeshSource[]): parts is Model[] {
    return parts[0].getHillChangeMode() === HillChange.member1859;
}

export class BuildModelWorker {
    member2603: MeshSource | null = null;
    member2604: boolean = false;
    textureAtlasesInfo: TextureAtlasesInfo | null | undefined = null;
    renderModel: ModelRT7 | null = null;
    keepSourceModel: boolean;
    mirror: boolean;
    recol_s?: Uint32Array;
    recol_d?: Uint32Array;
    member2601?: Uint32Array;
    member2602?: Uint32Array;
    resize?: Float32Array;
    member2165: number;
    modelData: ArrayBuffer[];
    name: string;

    constructor(packet: Packet | AssetTransferBuffer) {
        this.member2494(packet);
    }

    member2494(packet: Packet | AssetTransferBuffer) {
        this.keepSourceModel = packet.g1() === 1;
        this.mirror = packet.g1() === 1;
        const recolourSource = readMappings(packet);
        if (recolourSource) {
            this.recol_s = recolourSource;
        }
        const recolourDest = readMappings(packet);
        if (recolourDest) {
            this.recol_d = recolourDest;
        }
        const retextureSource = readMappings(packet);
        if (retextureSource) {
            this.member2601 = retextureSource;
        }
        const retextureDest = readMappings(packet);
        if (retextureDest) {
            this.member2602 = retextureDest;
        }
        if (packet.g1() === 1) {
            this.resize = new Float32Array(3);
            this.resize[0] = packet.g2s();
            this.resize[1] = packet.g2s();
            this.resize[2] = packet.g2s();
        }
        this.member2165 = packet.g2s();
        this.modelData = new Array(packet.g1());
        for (let i = 0; i < this.modelData.length; i++) {
            const size = packet.g4();
            const data = new ArrayBuffer(size);
            packet.gArrayBuffer(data, 0, size);
            this.modelData[i] = data;
        }
        this.name = '';
    }

    member2541(_type: number, _data: object, _id: number) {}

    member2542(textureAtlasesInfo: TextureAtlasesInfo, _id?: number) {
        this.textureAtlasesInfo = textureAtlasesInfo;
        this.member2604 = false;
    }

    private decodeMesh(): MeshSource {
        const parts: MeshSource[] = [];
        for (const data of this.modelData) {
            const packet = new Packet(undefined, data);
            const format = packet.g1();
            packet.setPos(0);
            if (format === HillChange.member1859) {
                const model = new Model(packet);
                if (model.getModelVersion() < 13) {
                    model.scaleByPowerOfTwo(2);
                }
                parts.push(model);
            } else if (format === HillChange.member1860) {
                parts.push(new ModelRaw({ data: packet }));
            } else {
                throw new Error('1409 ' + format + '1409 ' + this.modelData.length);
            }
        }
        if (parts.length === 1) {
            return parts[0];
        }
        if (isLegacyModelSet(parts)) {
            return new Model(undefined, parts);
        }
        return new ModelRaw({ member1876: parts });
    }

    service(provider: AtlasProvider, jobId?: number): true | null {
        if (this.member2603 === null) {
            this.member2603 = this.decodeMesh();
            // Only the legacy Model format exposes mutable geometry operations.
            if (this.member2603 instanceof Model) {
                if (this.mirror) {
                    this.member2603.mirrorZ();
                }
                if (this.recol_s !== undefined && this.recol_d !== undefined) {
                    this.member2603.recolourAll(this.recol_s, this.recol_d);
                }
                if (this.member2601 !== undefined && this.member2602 !== undefined) {
                    this.member2603.retextureAll(this.member2601, this.member2602);
                }
                if (this.member2165 !== undefined) {
                    this.member2603.applyAmbient(this.member2165);
                }
                if (this.resize !== undefined) {
                    this.member2603.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
                }
            }
        }
        if (this.textureAtlasesInfo === null) {
            const materialIds = this.member2603.member1885(BillboardManager);
            if (materialIds.length > 0) {
                if (!this.member2604) {
                    const info = provider.member2605(materialIds, jobId);
                    this.textureAtlasesInfo = info || undefined;
                    this.member2604 = true;
                }
                return null;
            } else {
                this.textureAtlasesInfo = new TextureAtlasesInfo({
                    empty: true
                });
            }
        }
        if (this.member2603.getHillChangeMode() === HillChange.member1859) {
            this.renderModel = new ModelRT7(this.member2603, undefined, undefined, this.textureAtlasesInfo);
        } else {
            this.renderModel = new ModelRT7(undefined, this.member2603, undefined, this.textureAtlasesInfo);
        }
        return true;
    }

    serializeForTransfer(packet: Packet | AssetTransferBuffer) {
        this.renderModel.serializeToPacket(packet);
        if (this.keepSourceModel && this.member2603 instanceof Model) {
            packet.p1(1);
            this.member2603.serializeToPacket(packet);
        } else {
            packet.p1(0);
        }
    }

    tidyup() {
        this.renderModel.destroy();
    }
}
