// 858 bootstrap.vt (module 679)
interface LocOverrides {
    models?: number[];
    recolourDest?: number[];
    retextureDest?: number[];
}

let nextCustomisationKey = 1;

export class LocTypeCustomisation {
    private readonly models: number[];
    private readonly recolourDest: number[];
    private readonly retextureDest: number[];

    private readonly customisationKey: number;

    constructor({ models, recolourDest, retextureDest }: LocOverrides) {
        this.models = models;
        this.recolourDest = recolourDest;
        this.retextureDest = retextureDest;
        this.customisationKey = nextCustomisationKey++;
        if (models === undefined && recolourDest === undefined && retextureDest === undefined) {
            throw new Error('1061 ');
        }
    }

    getCustomisationKey(): number {
        return this.customisationKey;
    }

    getModels(): number[] | undefined {
        return this.models;
    }

    getRecolD(): number[] | undefined {
        return this.recolourDest;
    }

    getRetexD(): number[] | undefined {
        return this.retextureDest;
    }
}
