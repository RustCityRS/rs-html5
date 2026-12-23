// 858 bootstrap.xe (module 723)
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import type { LocType } from '../../../config/loctype/LocType';
import type { LocTypeCustomisation } from '../../../config/loctype/LocTypeCustomisation';
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import type { Packet } from '../../../../../bytepacking/Packet';
import { AssetJob2 } from '../../AssetJob2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { Js5Archive } from '../../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { BuildModelWorker } from './BuildModelWorker';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { Model } from '../../../../../graphics/runetek5/model/Model';

export interface BuiltModel {
    renderModel: ModelRT7;
    member2603?: Model;
}

export class BuildModelMain extends AssetJob2<BuiltModel> {
    readonly config: LocType;
    readonly shape: number;
    readonly angle: number;
    readonly mirror: boolean;
    readonly customisation?: LocTypeCustomisation;
    readonly keepSourceModel: boolean;

    modelData: ArrayBuffer[] | null = null;

    constructor(
        priority: number,
        config: LocType,
        shape: number,
        angle: number,
        mirror: boolean,
        customisation: LocTypeCustomisation | undefined,
        keepSourceModel: boolean
    ) {
        super(WorkerJobType2.BUILD_MODEL, AssetWorkerMessage2.BUILD_MODEL, priority);
        this.config = config;
        this.shape = shape;
        this.angle = angle;
        this.mirror = mirror;
        this.customisation = customisation;
        this.keepSourceModel = keepSourceModel;
    }

    runFirst(resourceProvider: typeof Js5ResourceProvider, _configs?: typeof ConfigProvider) {
        if (this.modelData === null) {
            let j = -1;
            const modelShapes = this.config.getModelShapes();
            for (let g = 0; g < modelShapes.length; g++) {
                if (modelShapes[g] === this.shape) {
                    j = g;
                    break;
                }
            }
            if (j === -1) {
                return undefined;
            }
            const h = this.config.getModels();
            let d: number[] | Int32Array | undefined;
            if (this.customisation !== undefined) {
                d = this.customisation.getModels();
            }
            if (d === undefined) {
                d = h[j];
            }
            let k = true;
            for (let i = 0; i < d.length; i++) {
                if (d[i] !== -1) {
                    const n = resourceProvider.fileReady(Js5Archive.JS5_MODELS, d[i], 0);
                    if (n === undefined) {
                        return undefined;
                    }
                    if (n === false) {
                        k = false;
                    }
                }
            }
            if (!k) {
                return null;
            }
            this.modelData = new Array();
            for (let i = 0; i < d.length; i++) {
                if (d[i] !== -1) {
                    const file = resourceProvider.getFile(Js5Archive.JS5_MODELS, d[i], 0, Js5FetchPriority.COPY);
                    if (file !== null) {
                        this.modelData.push(file.getData());
                    }
                }
            }
            if (this.modelData.length < 1) {
                return undefined;
            }
        }
        return true;
    }

    serializeForTransfer(packet: Packet | AssetTransferBuffer) {
        let recolD: number[] | Uint32Array | undefined | null, retexD: number[] | Int32Array | undefined | null;
        if (this.customisation !== undefined) {
            recolD = this.customisation.getRecolD();
            retexD = this.customisation.getRetexD();
        }
        if (recolD === undefined) {
            recolD = this.config.getRecolD();
        }
        if (retexD === undefined) {
            retexD = this.config.getRetexD();
        }
        packet.p1(this.keepSourceModel ? 1 : 0);
        packet.p1(this.config.getMirror() || this.mirror ? 1 : 0);
        const recolS = this.config.getRecolS();
        if (recolS !== null) {
            packet.p1(recolS.length);
            for (let b = 0; b < recolS.length; b++) {
                packet.p2(recolS[b]);
            }
        } else {
            packet.p1(0);
        }
        if (recolD !== null) {
            packet.p1(recolD.length);
            for (let b = 0; b < recolD.length; b++) {
                packet.p2(recolD[b]);
            }
        } else {
            packet.p1(0);
        }
        const retexS = this.config.getRetexS();
        if (retexS !== null) {
            packet.p1(retexS.length);
            for (let b = 0; b < retexS.length; b++) {
                packet.p2(retexS[b]);
            }
        } else {
            packet.p1(0);
        }
        if (retexD !== null) {
            packet.p1(retexD.length);
            for (let b = 0; b < retexD.length; b++) {
                packet.p2(retexD[b]);
            }
        } else {
            packet.p1(0);
        }
        const resize = this.config.getResize();
        if (resize !== null) {
            packet.p1(1);
            if ((this.angle & 1) === 0) {
                packet.p2(resize[0]);
                packet.p2(resize[1]);
                packet.p2(resize[2]);
            } else {
                packet.p2(resize[2]);
                packet.p2(resize[1]);
                packet.p2(resize[0]);
            }
        } else {
            packet.p1(0);
        }
        packet.p2(this.config.getAmbient());
        packet.p1(this.modelData.length);
        for (let b = 0; b < this.modelData.length; b++) {
            packet.p4(this.modelData[b].byteLength);
            packet.pArrayBuffer(this.modelData[b], 0, this.modelData[b].byteLength);
        }
    }

    member4214(b: Packet) {
        this.serializeForTransfer(b);
        b.setPos(0);
        return new BuildModelWorker(b);
    }

    member4215(packet: Packet | AssetTransferBuffer): BuiltModel {
        const d: BuiltModel = {
            renderModel: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, packet)
        };
        const b = packet.g1() === 1;
        if (b) {
            d.member2603 = new Model(undefined, undefined, undefined, packet);
        }
        return d;
    }
}
