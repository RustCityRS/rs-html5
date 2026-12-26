// 858 obf: f.ejw
export class BillboardType {
    // 858 obf: f.ejw._hw
    readonly myID: unknown;
    // 858 obf: f.ejw._ww
    textureID: number;
    // 858 obf: f.ejw._cxz
    readonly field_5891: number;
    // 858 obf: f.ejw._cya
    readonly field_5892: number;
    // 858 obf: f.ejw._cyc
    readonly blendMode: number;
    // 858 obf: f.ejw._cye
    readonly field_5893: number;
    // 858 obf: f.ejw._cyf
    readonly field_5894: boolean;
    // 858 obf: f.ejw._cyg
    readonly field_5730: boolean;

    // 858 obf: f.ejw.<init>
    constructor(arg0: {
        // 858 obf: f._hw
        myID?: number;
        // 858 obf: f._ww
        textureID?: number;
        // 858 obf: f._cxz
        field_5891?: number;
        // 858 obf: f._cya
        field_5892?: number;
        // 858 obf: f._cyc
        blendMode?: number;
        // 858 obf: f._cye
        field_5893?: number;
        // 858 obf: f._cyf
        field_5894?: boolean;
        // 858 obf: f._cyg
        field_5730?: boolean;
        // 858 obf: f._hqh
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_5891: number;
            field_5892: number;
            blendMode: number;
            field_5893: number;
            field_5894: boolean;
            field_5730: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_5891 === undefined || arg0.field_5892 === undefined || arg0.blendMode === undefined || arg0.field_5893 === undefined || arg0.field_5894 === undefined || arg0.field_5730 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_5891 = arg0.serializedModel.field_5891;
                this.field_5892 = arg0.serializedModel.field_5892;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_5893 = arg0.serializedModel.field_5893;
                this.field_5894 = arg0.serializedModel.field_5894;
                this.field_5730 = arg0.serializedModel.field_5730;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_5891 = arg0.field_5891;
            this.field_5892 = arg0.field_5892;
            this.blendMode = arg0.blendMode;
            this.field_5893 = arg0.field_5893;
            this.field_5894 = arg0.field_5894;
            this.field_5730 = arg0.field_5730;
        }
    }

    // 858 obf: f.ejw._ih
    method_4340(): unknown {
        return this.myID;
    }

    // 858 obf: f.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: f.ejw._cyi
    method_4631(): number {
        return this.field_5891;
    }

    // 858 obf: f.ejw._cyj
    method_4632(): number {
        return this.field_5892;
    }

    // 858 obf: f.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: f.ejw._cyn
    method_4633(): number {
        return this.field_5893;
    }

    // 858 obf: f.ejw._cyp
    method_4359(): boolean {
        return this.field_5730;
    }

    // 858 obf: f.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_5891: number;
        field_5892: number;
        blendMode: number;
        field_5893: number;
        field_5894: boolean;
        field_5730: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_5891: this.field_5891,
            field_5892: this.field_5892,
            blendMode: this.blendMode,
            field_5893: this.field_5893,
            field_5894: this.field_5894,
            field_5730: this.field_5730
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
