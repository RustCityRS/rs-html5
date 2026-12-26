// 822 obf: g.flq
export class BillboardType {
    // 822 obf: g.flq._he
    readonly myID: unknown;
    // 822 obf: g.flq._hfy
    readonly textureID: number;
    // 822 obf: g.flq._nlf
    readonly field_8978: number;
    // 822 obf: g.flq._nlh
    readonly field_8979: number;
    // 822 obf: g.flq._dbx
    readonly blendMode: number;
    // 822 obf: g.flq._nli
    readonly field_8980: number;
    // 822 obf: g.flq._nlk
    readonly field_8981: boolean;
    // 822 obf: g.flq._igg
    readonly field_8784: boolean;

    // 822 obf: g.flq.<init>
    constructor(arg0: {
        // 822 obf: g._he
        myID?: number;
        // 822 obf: g._hfy
        textureID?: number;
        // 822 obf: g._nlf
        field_8978?: number;
        // 822 obf: g._nlh
        field_8979?: number;
        // 822 obf: g._dbx
        blendMode?: number;
        // 822 obf: g._nli
        field_8980?: number;
        // 822 obf: g._nlk
        field_8981?: boolean;
        // 822 obf: g._igg
        field_8784?: boolean;
        // 822 obf: g._hqh
        field_8544?: {
            myID: unknown;
            textureID: number;
            field_8978: number;
            field_8979: number;
            blendMode: number;
            field_8980: number;
            field_8981: boolean;
            field_8784: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8978 === undefined || arg0.field_8979 === undefined || arg0.blendMode === undefined || arg0.field_8980 === undefined || arg0.field_8981 === undefined || arg0.field_8784 === undefined) {
            if (arg0.field_8544 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8544.myID;
                this.textureID = arg0.field_8544.textureID;
                this.field_8978 = arg0.field_8544.field_8978;
                this.field_8979 = arg0.field_8544.field_8979;
                this.blendMode = arg0.field_8544.blendMode;
                this.field_8980 = arg0.field_8544.field_8980;
                this.field_8981 = arg0.field_8544.field_8981;
                this.field_8784 = arg0.field_8544.field_8784;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8978 = arg0.field_8978;
            this.field_8979 = arg0.field_8979;
            this.blendMode = arg0.blendMode;
            this.field_8980 = arg0.field_8980;
            this.field_8981 = arg0.field_8981;
            this.field_8784 = arg0.field_8784;
        }
    }

    // 822 obf: g.flq._ih
    method_6478(): unknown {
        return this.myID;
    }

    // 822 obf: g.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 822 obf: g.flq._cyi
    method_6792(): number {
        return this.field_8978;
    }

    // 822 obf: g.flq._cyj
    method_6793(): number {
        return this.field_8979;
    }

    // 822 obf: g.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: g.flq._cyn
    method_6794(): number {
        return this.field_8980;
    }

    // 822 obf: g.flq._cyp
    method_6497(): boolean {
        return this.field_8784;
    }

    // 822 obf: g.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8978: number;
        field_8979: number;
        blendMode: number;
        field_8980: number;
        field_8981: boolean;
        field_8784: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8978: this.field_8978,
            field_8979: this.field_8979,
            blendMode: this.blendMode,
            field_8980: this.field_8980,
            field_8981: this.field_8981,
            field_8784: this.field_8784
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
