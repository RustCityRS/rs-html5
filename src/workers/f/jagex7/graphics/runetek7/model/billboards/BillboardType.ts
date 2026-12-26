// 789 obf: f.flq
export class BillboardType {
    // 789 obf: f.flq._hc
    readonly myID: unknown;
    // 789 obf: f.flq._hcg
    readonly textureID: number;
    // 789 obf: f.flq._ndr
    readonly field_8749: number;
    // 789 obf: f.flq._nds
    readonly field_8750: number;
    // 789 obf: f.flq._dbf
    readonly blendMode: number;
    // 789 obf: f.flq._ndu
    readonly field_8751: number;
    // 789 obf: f.flq._ndv
    readonly field_8752: boolean;
    // 789 obf: f.flq._ibf
    readonly field_8557: boolean;

    // 789 obf: f.flq.<init>
    constructor(arg0: {
        // 789 obf: f._hc
        myID?: number;
        // 789 obf: f._hcg
        textureID?: number;
        // 789 obf: f._ndr
        field_8749?: number;
        // 789 obf: f._nds
        field_8750?: number;
        // 789 obf: f._dbf
        blendMode?: number;
        // 789 obf: f._ndu
        field_8751?: number;
        // 789 obf: f._ndv
        field_8752?: boolean;
        // 789 obf: f._ibf
        field_8557?: boolean;
        // 789 obf: f._hqh
        field_8317?: {
            myID: unknown;
            textureID: number;
            field_8749: number;
            field_8750: number;
            blendMode: number;
            field_8751: number;
            field_8752: boolean;
            field_8557: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8749 === undefined || arg0.field_8750 === undefined || arg0.blendMode === undefined || arg0.field_8751 === undefined || arg0.field_8752 === undefined || arg0.field_8557 === undefined) {
            if (arg0.field_8317 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8317.myID;
                this.textureID = arg0.field_8317.textureID;
                this.field_8749 = arg0.field_8317.field_8749;
                this.field_8750 = arg0.field_8317.field_8750;
                this.blendMode = arg0.field_8317.blendMode;
                this.field_8751 = arg0.field_8317.field_8751;
                this.field_8752 = arg0.field_8317.field_8752;
                this.field_8557 = arg0.field_8317.field_8557;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8749 = arg0.field_8749;
            this.field_8750 = arg0.field_8750;
            this.blendMode = arg0.blendMode;
            this.field_8751 = arg0.field_8751;
            this.field_8752 = arg0.field_8752;
            this.field_8557 = arg0.field_8557;
        }
    }

    // 789 obf: f.flq._ih
    method_6323(): unknown {
        return this.myID;
    }

    // 789 obf: f.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 789 obf: f.flq._cyi
    method_6637(): number {
        return this.field_8749;
    }

    // 789 obf: f.flq._cyj
    method_6638(): number {
        return this.field_8750;
    }

    // 789 obf: f.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: f.flq._cyn
    method_6639(): number {
        return this.field_8751;
    }

    // 789 obf: f.flq._cyp
    method_6342(): boolean {
        return this.field_8557;
    }

    // 789 obf: f.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8749: number;
        field_8750: number;
        blendMode: number;
        field_8751: number;
        field_8752: boolean;
        field_8557: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8749: this.field_8749,
            field_8750: this.field_8750,
            blendMode: this.blendMode,
            field_8751: this.field_8751,
            field_8752: this.field_8752,
            field_8557: this.field_8557
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
