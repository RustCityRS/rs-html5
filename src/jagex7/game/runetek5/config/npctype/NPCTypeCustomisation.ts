// 858 bootstrap.bcz (module 460)
import type { NPCType } from './NPCType';

interface NPCTypeCustomisationOptions {
    key?: number;
    models?: number[];
    modelScales?: number[];
    modelRotations?: number[][];
    modelTranslations?: number[][];
    recolourDest?: number[];
    retextureDest?: number[];
    npcType?: NPCType;
    body?: boolean;
}

export class NPCTypeCustomisation {
    private static bodyKey = 1;
    private static headKey = 1;

    static nextBodyKey(): number {
        return this.bodyKey++;
    }

    static nextHeadKey(): number {
        return this.headKey++;
    }

    private key: number | undefined;

    private readonly models: number[] | undefined;
    private readonly modelScales: number[] | undefined;
    private readonly modelRotations: number[][] | undefined;
    private readonly modelTranslations: number[][] | undefined;
    private readonly recolourDest: number[] | undefined;
    private readonly retextureDest: number[] | undefined;

    constructor(options: NPCTypeCustomisationOptions) {
        this.key = options.key;
        if (this.key !== undefined) {
            ({
                models: this.models,
                modelScales: this.modelScales,
                modelRotations: this.modelRotations,
                modelTranslations: this.modelTranslations,
                recolourDest: this.recolourDest,
                retextureDest: this.retextureDest
            } = options);
        } else if (options.npcType !== undefined && options.body !== undefined) {
            // Interface scripts mutate these arrays. Keep the cached NPC definition intact.
            const npc = options.npcType;
            this.models = (options.body ? npc.getModels() : npc.getHeadModels()).slice();
            this.recolourDest = npc.getRecolD()?.slice();
            this.retextureDest = npc.getRetexD()?.slice();
        } else {
            throw new Error('1213 ');
        }
    }

    getKey() {
        return this.key;
    }

    setKey(value: number) {
        this.key = value;
    }

    getModels() {
        return this.models;
    }

    getModelScales() {
        return this.modelScales;
    }

    getModelRotations() {
        return this.modelRotations;
    }

    getModelTranslations() {
        return this.modelTranslations;
    }

    getRecolD() {
        return this.recolourDest;
    }

    getRetexD() {
        return this.retextureDest;
    }
}
