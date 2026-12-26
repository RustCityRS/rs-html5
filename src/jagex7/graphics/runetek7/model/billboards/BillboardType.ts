// 858 obf: bootstrap.brm
export class BillboardType {
    // 858 obf: bootstrap.brm._gz
    readonly myID: unknown;
    // 858 obf: bootstrap.brm._hfr
    textureID: number;
    // 858 obf: bootstrap.brm._npz
    readonly field_229: number;
    // 858 obf: bootstrap.brm._nqb
    readonly field_230: number;
    // 858 obf: bootstrap.brm._dbs
    readonly blendMode: number;
    // 858 obf: bootstrap.brm._nqc
    readonly field_231: number;
    // 858 obf: bootstrap.brm._nqe
    readonly field_232: boolean;
    // 858 obf: bootstrap.brm._ijs
    readonly field_85: boolean;

    // 858 obf: bootstrap.brm.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID?: number;
        // 858 obf: bootstrap._hfr
        textureID?: number;
        // 858 obf: bootstrap._npz
        field_229?: number;
        // 858 obf: bootstrap._nqb
        field_230?: number;
        // 858 obf: bootstrap._dbs
        blendMode?: number;
        // 858 obf: bootstrap._nqc
        field_231?: number;
        // 858 obf: bootstrap._nqe
        field_232?: boolean;
        // 858 obf: bootstrap._ijs
        field_85?: boolean;
        // 858 obf: bootstrap._jyw
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_229: number;
            field_230: number;
            blendMode: number;
            field_231: number;
            field_232: boolean;
            field_85: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_229 === undefined || arg0.field_230 === undefined || arg0.blendMode === undefined || arg0.field_231 === undefined || arg0.field_232 === undefined || arg0.field_85 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1423 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_229 = arg0.serializedModel.field_229;
                this.field_230 = arg0.serializedModel.field_230;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_231 = arg0.serializedModel.field_231;
                this.field_232 = arg0.serializedModel.field_232;
                this.field_85 = arg0.serializedModel.field_85;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_229 = arg0.field_229;
            this.field_230 = arg0.field_230;
            this.blendMode = arg0.blendMode;
            this.field_231 = arg0.field_231;
            this.field_232 = arg0.field_232;
            this.field_85 = arg0.field_85;
        }
    }

    // 858 obf: bootstrap.brm._he
    method_87(): unknown {
        return this.myID;
    }

    // 858 obf: bootstrap.brm._hfk
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: bootstrap.brm._nqg
    method_88(): number {
        return this.field_229;
    }

    // 858 obf: bootstrap.brm._nqh
    method_89(): number {
        return this.field_230;
    }

    // 858 obf: bootstrap.brm._ddt
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: bootstrap.brm._nqi
    method_90(): number {
        return this.field_231;
    }

    // 858 obf: bootstrap.brm._nqj
    method_91(): boolean {
        return this.field_85;
    }

    // 858 obf: bootstrap.brm._bdb
    serialize(): {
        myID: unknown;
        textureID: number;
        field_229: number;
        field_230: number;
        blendMode: number;
        field_231: number;
        field_232: boolean;
        field_85: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_229: this.field_229,
            field_230: this.field_230,
            blendMode: this.blendMode,
            field_231: this.field_231,
            field_232: this.field_232,
            field_85: this.field_85
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
