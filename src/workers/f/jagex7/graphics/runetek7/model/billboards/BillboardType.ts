// 855 obf: f.ejw
export class BillboardType {
    // 855 obf: f.ejw._he
    readonly myID: unknown;
    // 855 obf: f.ejw._hgs
    textureID: number;
    // 855 obf: f.ejw._nqc
    readonly field_7608: number;
    // 855 obf: f.ejw._nqe
    readonly field_7609: number;
    // 855 obf: f.ejw._dbc
    readonly blendMode: number;
    // 855 obf: f.ejw._nqf
    readonly field_7610: number;
    // 855 obf: f.ejw._nqg
    readonly field_7611: boolean;
    // 855 obf: f.ejw._ikf
    readonly field_7448: boolean;

    // 855 obf: f.ejw.<init>
    constructor(arg0: {
        // 855 obf: f._he
        myID?: number;
        // 855 obf: f._hgs
        textureID?: number;
        // 855 obf: f._nqc
        field_7608?: number;
        // 855 obf: f._nqe
        field_7609?: number;
        // 855 obf: f._dbc
        blendMode?: number;
        // 855 obf: f._nqf
        field_7610?: number;
        // 855 obf: f._nqg
        field_7611?: boolean;
        // 855 obf: f._ikf
        field_7448?: boolean;
        // 855 obf: f._jys
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7608: number;
            field_7609: number;
            blendMode: number;
            field_7610: number;
            field_7611: boolean;
            field_7448: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7608 === undefined || arg0.field_7609 === undefined || arg0.blendMode === undefined || arg0.field_7610 === undefined || arg0.field_7611 === undefined || arg0.field_7448 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7608 = arg0.serializedModel.field_7608;
                this.field_7609 = arg0.serializedModel.field_7609;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7610 = arg0.serializedModel.field_7610;
                this.field_7611 = arg0.serializedModel.field_7611;
                this.field_7448 = arg0.serializedModel.field_7448;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7608 = arg0.field_7608;
            this.field_7609 = arg0.field_7609;
            this.blendMode = arg0.blendMode;
            this.field_7610 = arg0.field_7610;
            this.field_7611 = arg0.field_7611;
            this.field_7448 = arg0.field_7448;
        }
    }

    // 855 obf: f.ejw._ih
    method_5540(): unknown {
        return this.myID;
    }

    // 855 obf: f.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 855 obf: f.ejw._cyi
    method_5829(): number {
        return this.field_7608;
    }

    // 855 obf: f.ejw._cyj
    method_5830(): number {
        return this.field_7609;
    }

    // 855 obf: f.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: f.ejw._cyn
    method_5831(): number {
        return this.field_7610;
    }

    // 855 obf: f.ejw._cyp
    method_5559(): boolean {
        return this.field_7448;
    }

    // 855 obf: f.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7608: number;
        field_7609: number;
        blendMode: number;
        field_7610: number;
        field_7611: boolean;
        field_7448: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7608: this.field_7608,
            field_7609: this.field_7609,
            blendMode: this.blendMode,
            field_7610: this.field_7610,
            field_7611: this.field_7611,
            field_7448: this.field_7448
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
