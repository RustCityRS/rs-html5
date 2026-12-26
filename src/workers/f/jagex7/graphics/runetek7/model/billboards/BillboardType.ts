// 831 obf: f.flq
export class BillboardType {
    // 831 obf: f.flq._he
    readonly myID: unknown;
    // 831 obf: f.flq._hic
    readonly textureID: number;
    // 831 obf: f.flq._nrd
    readonly field_9021: number;
    // 831 obf: f.flq._nrf
    readonly field_9022: number;
    // 831 obf: f.flq._dbz
    readonly blendMode: number;
    // 831 obf: f.flq._nrh
    readonly field_9023: number;
    // 831 obf: f.flq._nri
    readonly field_9024: boolean;
    // 831 obf: f.flq._ilu
    readonly field_8827: boolean;

    // 831 obf: f.flq.<init>
    constructor(arg0: {
        // 831 obf: f._he
        myID?: number;
        // 831 obf: f._hic
        textureID?: number;
        // 831 obf: f._nrd
        field_9021?: number;
        // 831 obf: f._nrf
        field_9022?: number;
        // 831 obf: f._dbz
        blendMode?: number;
        // 831 obf: f._nrh
        field_9023?: number;
        // 831 obf: f._nri
        field_9024?: boolean;
        // 831 obf: f._ilu
        field_8827?: boolean;
        // 831 obf: f._hqh
        field_8588?: {
            myID: unknown;
            textureID: number;
            field_9021: number;
            field_9022: number;
            blendMode: number;
            field_9023: number;
            field_9024: boolean;
            field_8827: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_9021 === undefined || arg0.field_9022 === undefined || arg0.blendMode === undefined || arg0.field_9023 === undefined || arg0.field_9024 === undefined || arg0.field_8827 === undefined) {
            if (arg0.field_8588 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8588.myID;
                this.textureID = arg0.field_8588.textureID;
                this.field_9021 = arg0.field_8588.field_9021;
                this.field_9022 = arg0.field_8588.field_9022;
                this.blendMode = arg0.field_8588.blendMode;
                this.field_9023 = arg0.field_8588.field_9023;
                this.field_9024 = arg0.field_8588.field_9024;
                this.field_8827 = arg0.field_8588.field_8827;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_9021 = arg0.field_9021;
            this.field_9022 = arg0.field_9022;
            this.blendMode = arg0.blendMode;
            this.field_9023 = arg0.field_9023;
            this.field_9024 = arg0.field_9024;
            this.field_8827 = arg0.field_8827;
        }
    }

    // 831 obf: f.flq._ih
    method_6455(): unknown {
        return this.myID;
    }

    // 831 obf: f.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 831 obf: f.flq._cyi
    method_6768(): number {
        return this.field_9021;
    }

    // 831 obf: f.flq._cyj
    method_6769(): number {
        return this.field_9022;
    }

    // 831 obf: f.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: f.flq._cyn
    method_6770(): number {
        return this.field_9023;
    }

    // 831 obf: f.flq._cyp
    method_6474(): boolean {
        return this.field_8827;
    }

    // 831 obf: f.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_9021: number;
        field_9022: number;
        blendMode: number;
        field_9023: number;
        field_9024: boolean;
        field_8827: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_9021: this.field_9021,
            field_9022: this.field_9022,
            blendMode: this.blendMode,
            field_9023: this.field_9023,
            field_9024: this.field_9024,
            field_8827: this.field_8827
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
