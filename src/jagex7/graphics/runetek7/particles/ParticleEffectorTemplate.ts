// 858 f.deg, g.ezh, bootstrap.bhs (module 184)
export interface EffectorData {
    myID: number;
    member1947: number[];
    member1950: number;
}

export class ParticleEffectorTemplate {
    private readonly b: number;
    private readonly d: number[];
    private readonly c: number;

    constructor(options: Partial<EffectorData> & { member680?: EffectorData }) {
        if (options.myID !== undefined && options.member1947 !== undefined && options.member1950 !== undefined) {
            this.b = options.myID;
            this.d = options.member1947;
            this.c = options.member1950;
        } else if (options.member680 !== undefined) {
            this.b = options.member680.myID;
            this.d = options.member680.member1947;
            this.c = options.member680.member1950;
        } else {
            throw new Error('1664 ');
        }
    }

    getID() {
        return this.b;
    }

    member1953() {
        return this.d;
    }

    member1954() {
        return this.c;
    }

    serialize() {
        return {
            myID: this.b,
            member1947: this.d,
            member1950: this.c
        };
    }
}
