// 858 bootstrap.bfh (module 714)
import type { EffectAnimTypeList } from './EffectAnimTypeList';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Packet } from '../../../../bytepacking/Packet';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { EffectAnimConstants } from './EffectAnimConstants';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

export class EffectAnimType {
    private readonly list: EffectAnimTypeList;
    private readonly id: number;

    private modelId: number | undefined;
    private seq = -1;
    private recolourSource?: Float32Array;
    private recolourDestination?: Float32Array;
    private retextureSource?: Float32Array;
    private retextureDestination?: Float32Array;
    private scaleXZ = 1;
    private scaleY = 1;
    private loop = false;
    private hillChange = HillChange.member1852;
    private shadow = true;

    constructor(id: number, list: EffectAnimTypeList) {
        this.id = id;
        this.list = list;
    }

    getID() {
        return this.id;
    }

    getSeq() {
        return this.seq;
    }

    member8347() {
        return this.loop;
    }

    member8349() {
        return this.hillChange === HillChange.ROTATE$1;
    }

    castsShadow() {
        return this.shadow;
    }

    decode(packet: Packet) {
        while (true) {
            const A = packet.g1();
            if (A === undefined) {
                throw new Error('1441 ');
            }
            if (A === 0) {
                break;
            }
            this.decodeOpcode(packet, A);
        }
    }

    getModelRT7(renderer: typeof RT7Core): ModelRT7 | null {
        let C = this.list.getModelRT7Cache().find(this.modelId);
        if (C === null) {
            const B = this.getModel();
            if (B === null) {
                return null;
            }
            C = new ModelRT7(B, undefined, renderer);
            this.list.getModelRT7Cache().put(C, 1, this.modelId);
        }
        return C;
    }

    getModel() {
        let model = this.list.getModelCache().find(this.modelId);
        if (model === null) {
            if (!this.list.getResourceProvider().fileReady(Js5Archive.JS5_MODELS, this.modelId, 0)) {
                return null;
            }
            model = new Model(this.list.getResourceProvider().getFile(Js5Archive.JS5_MODELS, this.modelId, 0, Js5FetchPriority.SHARED));
            if (model.getModelVersion() < 13) {
                model.scaleByPowerOfTwo(2);
            }
            if (this.recolourSource !== undefined) {
                model.recolourAll(this.recolourSource, this.recolourDestination);
            }
            if (this.retextureSource !== undefined) {
                model.retextureAll(this.retextureSource, this.retextureDestination);
            }
            if (this.scaleXZ !== 1 || this.scaleY !== 1) {
                model.scale(this.scaleXZ, this.scaleY, this.scaleXZ);
            }
            this.list.getModelCache().put(model, 1, this.modelId);
        }
        return model;
    }

    private decodeOpcode(packet: Packet, B: number) {
        if (B === 1) {
            this.modelId = packet.gSmart2or4null();
        } else if (B === 2) {
            this.seq = packet.gSmart2or4null();
        } else if (B === 4) {
            this.scaleXZ = packet.g2() / EffectAnimConstants.member7149;
        } else if (B === 5) {
            this.scaleY = packet.g2() / EffectAnimConstants.member7149;
        } else if (B === 6) {
            packet.g2();
        } else if (B === 7) {
            packet.g1();
        } else if (B === 8) {
            packet.g1();
        } else if (B === 9) {
            this.hillChange = HillChange.ROTATE$1;
        } else if (B === 10) {
            this.loop = true;
        } else if (B === 15) {
            this.hillChange = HillChange.ROTATE$1;
            packet.g2();
        } else if (B === 16) {
            this.hillChange = HillChange.ROTATE$1;
            packet.g4();
        } else if (B === 40) {
            const C = packet.g1();
            this.recolourSource = new Float32Array(C);
            this.recolourDestination = new Float32Array(C);
            for (let A = 0; A < C; A++) {
                this.recolourSource[A] = packet.g2();
                this.recolourDestination[A] = packet.g2();
            }
        } else if (B === 41) {
            const D = packet.g1();
            this.retextureSource = new Float32Array(D);
            this.retextureDestination = new Float32Array(D);
            for (let A = 0; A < D; A++) {
                this.retextureSource[A] = packet.g2();
                this.retextureDestination[A] = packet.g2();
            }
        } else if (B === 44) {
            packet.g2();
        } else if (B === 45) {
            packet.g2();
        } else if (B === 46) {
            this.shadow = false;
        }
    }
}
