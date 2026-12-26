// 854 obf: g.flq
export class BillboardType {
    // 854 obf: g.flq._hh
    readonly myID: unknown;
    // 854 obf: g.flq._hgg
    readonly textureID: number;
    // 854 obf: g.flq._nqc
    readonly field_8957: number;
    // 854 obf: g.flq._nqd
    readonly field_8958: number;
    // 854 obf: g.flq._dbe
    readonly blendMode: number;
    // 854 obf: g.flq._nqf
    readonly field_8959: number;
    // 854 obf: g.flq._nqg
    readonly field_8960: boolean;
    // 854 obf: g.flq._ijs
    readonly field_8763: boolean;

    // 854 obf: g.flq.<init>
    constructor(arg0: {
        // 854 obf: g._hh
        myID?: number;
        // 854 obf: g._hgg
        textureID?: number;
        // 854 obf: g._nqc
        field_8957?: number;
        // 854 obf: g._nqd
        field_8958?: number;
        // 854 obf: g._dbe
        blendMode?: number;
        // 854 obf: g._nqf
        field_8959?: number;
        // 854 obf: g._nqg
        field_8960?: boolean;
        // 854 obf: g._ijs
        field_8763?: boolean;
        // 854 obf: g._hqh
        field_8524?: {
            myID: unknown;
            textureID: number;
            field_8957: number;
            field_8958: number;
            blendMode: number;
            field_8959: number;
            field_8960: boolean;
            field_8763: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8957 === undefined || arg0.field_8958 === undefined || arg0.blendMode === undefined || arg0.field_8959 === undefined || arg0.field_8960 === undefined || arg0.field_8763 === undefined) {
            if (arg0.field_8524 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8524.myID;
                this.textureID = arg0.field_8524.textureID;
                this.field_8957 = arg0.field_8524.field_8957;
                this.field_8958 = arg0.field_8524.field_8958;
                this.blendMode = arg0.field_8524.blendMode;
                this.field_8959 = arg0.field_8524.field_8959;
                this.field_8960 = arg0.field_8524.field_8960;
                this.field_8763 = arg0.field_8524.field_8763;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8957 = arg0.field_8957;
            this.field_8958 = arg0.field_8958;
            this.blendMode = arg0.blendMode;
            this.field_8959 = arg0.field_8959;
            this.field_8960 = arg0.field_8960;
            this.field_8763 = arg0.field_8763;
        }
    }

    // 854 obf: g.flq._ih
    method_6462(): unknown {
        return this.myID;
    }

    // 854 obf: g.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 854 obf: g.flq._cyi
    method_6776(): number {
        return this.field_8957;
    }

    // 854 obf: g.flq._cyj
    method_6777(): number {
        return this.field_8958;
    }

    // 854 obf: g.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: g.flq._cyn
    method_6778(): number {
        return this.field_8959;
    }

    // 854 obf: g.flq._cyp
    method_6481(): boolean {
        return this.field_8763;
    }

    // 854 obf: g.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8957: number;
        field_8958: number;
        blendMode: number;
        field_8959: number;
        field_8960: boolean;
        field_8763: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8957: this.field_8957,
            field_8958: this.field_8958,
            blendMode: this.blendMode,
            field_8959: this.field_8959,
            field_8960: this.field_8960,
            field_8763: this.field_8763
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
