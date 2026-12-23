// 858 bootstrap.bax (module 464)
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import type { ConfigTypeList } from '../ConfigTypeList';
import { readIndices } from '../ConfigDecode';
import { Js5Archive } from '../Js5Archive';

export class IDKType {
    static readonly maleKitParts = [0, 1, 2, 3, 4, 5, 6, 14];
    static readonly femaleKitParts = [7, 8, 9, 10, 11, 12, 13, 15];

    private readonly myID: number;
    private readonly myList: ConfigTypeList<IDKType>;

    private models: number[] | null = null;

    private readonly headModels: number[] = [-1, -1, -1, -1, -1];

    private recolourFrom: number[] | null = null;
    private recolourTo: number[] | null = null;
    private recolourIndexMap: number[] | null = null;
    private retextureFrom: number[] | null = null;
    private retextureTo: number[] | null = null;
    private retextureIndexMap: number[] | null = null;

    constructor(id: number, list: ConfigTypeList<IDKType>) {
        this.myID = id;
        this.myList = list;
    }

    getRetexS() {
        return this.retextureFrom;
    }

    getRetexD() {
        return this.retextureTo;
    }

    isBodyModelReady() {
        return this.modelsReady(this.models);
    }

    getBodyModel() {
        return this.buildModel(this.models);
    }

    isHeadModelReady() {
        return this.modelsReady(this.headModels);
    }

    getHeadModel() {
        return this.buildModel(this.headModels);
    }

    serialize() {
        return {
            myID: this.myID,
            models: this.models,
            headModels: this.headModels,
            recol_s: this.recolourFrom,
            recol_d: this.recolourTo,
            recolindex: this.recolourIndexMap,
            retex_s: this.retextureFrom,
            retex_d: this.retextureTo,
            retexindex: this.retextureIndexMap
        };
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1215 ');
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            packet.g1(); // Legacy body part.
        } else if (opcode === 2) {
            const count = packet.g1();
            this.models = new Array<number>(count);
            for (let i = 0; i < count; i++) {
                this.models[i] = packet.gSmart2or4null();
            }
        } else if (opcode === 40) {
            const count = packet.g1();
            this.recolourFrom = new Array<number>(count);
            this.recolourTo = new Array<number>(count);
            for (let i = 0; i < count; i++) {
                this.recolourFrom[i] = packet.g2();
                this.recolourTo[i] = packet.g2();
            }
        } else if (opcode === 41) {
            const count = packet.g1();
            this.retextureFrom = new Array<number>(count);
            this.retextureTo = new Array<number>(count);
            for (let i = 0; i < count; i++) {
                this.retextureFrom[i] = packet.g2s();
                this.retextureTo[i] = packet.g2s();
            }
        } else if (opcode === 44) {
            this.recolourIndexMap = readIndices(packet.g2());
        } else if (opcode === 45) {
            this.retextureIndexMap = readIndices(packet.g2());
        } else if (opcode >= 60 && opcode < 65) {
            this.headModels[opcode - 60] = packet.gSmart2or4null();
        }
    }

    private modelsReady(ids: number[] | null): boolean {
        if (ids === null) {
            return true;
        }
        const resources = this.myList.getResourceProvider();
        let ready = true;
        // Request every part on the first pass so pending downloads can run together.
        for (const id of ids) {
            if (ids === this.headModels && id === -1) {
                continue;
            }
            if (resources.getFile(Js5Archive.JS5_MODELS, id, 0, Js5FetchPriority.SHARED) === null) {
                ready = false;
            }
        }
        return ready;
    }

    private buildModel(ids: number[] | null): Model | null {
        if (ids === null) {
            return null;
        }
        const resources = this.myList.getResourceProvider();
        const parts: Model[] = [];
        for (const id of ids) {
            if (ids === this.headModels && id === -1) {
                continue;
            }
            const data = resources.getFile(Js5Archive.JS5_MODELS, id, 0, Js5FetchPriority.SHARED);
            if (data === null) {
                return null;
            }
            parts.push(new Model(data));
        }

        for (const part of parts) {
            if (part.getModelVersion() < 13) {
                part.scaleByPowerOfTwo(2);
            }
        }
        const model = parts.length === 1 ? parts[0] : new Model(undefined, parts);
        if (this.recolourFrom !== null) {
            model.recolourAll(this.recolourFrom, this.recolourTo);
        }
        if (this.retextureFrom !== null) {
            model.retextureAll(this.retextureFrom, this.retextureTo);
        }
        return model;
    }
}
