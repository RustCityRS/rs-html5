// 789 obf: e.ejw
export class BillboardType {
    // 789 obf: e.ejw._hc
    readonly myID: unknown;
    // 789 obf: e.ejw._hcg
    textureID: number;
    // 789 obf: e.ejw._ndr
    readonly field_7412: number;
    // 789 obf: e.ejw._nds
    readonly field_7413: number;
    // 789 obf: e.ejw._dbf
    readonly blendMode: number;
    // 789 obf: e.ejw._ndu
    readonly field_7414: number;
    // 789 obf: e.ejw._ndv
    readonly field_7415: boolean;
    // 789 obf: e.ejw._ibf
    readonly field_7258: boolean;

    // 789 obf: e.ejw.<init>
    constructor(arg0: {
        // 789 obf: e._hc
        myID?: number;
        // 789 obf: e._hcg
        textureID?: number;
        // 789 obf: e._ndr
        field_7412?: number;
        // 789 obf: e._nds
        field_7413?: number;
        // 789 obf: e._dbf
        blendMode?: number;
        // 789 obf: e._ndu
        field_7414?: number;
        // 789 obf: e._ndv
        field_7415?: boolean;
        // 789 obf: e._ibf
        field_7258?: boolean;
        // 789 obf: e._jqj
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7412: number;
            field_7413: number;
            blendMode: number;
            field_7414: number;
            field_7415: boolean;
            field_7258: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7412 === undefined || arg0.field_7413 === undefined || arg0.blendMode === undefined || arg0.field_7414 === undefined || arg0.field_7415 === undefined || arg0.field_7258 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7412 = arg0.serializedModel.field_7412;
                this.field_7413 = arg0.serializedModel.field_7413;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7414 = arg0.serializedModel.field_7414;
                this.field_7415 = arg0.serializedModel.field_7415;
                this.field_7258 = arg0.serializedModel.field_7258;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7412 = arg0.field_7412;
            this.field_7413 = arg0.field_7413;
            this.blendMode = arg0.blendMode;
            this.field_7414 = arg0.field_7414;
            this.field_7415 = arg0.field_7415;
            this.field_7258 = arg0.field_7258;
        }
    }

    // 789 obf: e.ejw._ih
    method_5392(): unknown {
        return this.myID;
    }

    // 789 obf: e.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 789 obf: e.ejw._cyi
    method_5681(): number {
        return this.field_7412;
    }

    // 789 obf: e.ejw._cyj
    method_5682(): number {
        return this.field_7413;
    }

    // 789 obf: e.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: e.ejw._cyn
    method_5683(): number {
        return this.field_7414;
    }

    // 789 obf: e.ejw._cyp
    method_5411(): boolean {
        return this.field_7258;
    }

    // 789 obf: e.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7412: number;
        field_7413: number;
        blendMode: number;
        field_7414: number;
        field_7415: boolean;
        field_7258: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7412: this.field_7412,
            field_7413: this.field_7413,
            blendMode: this.blendMode,
            field_7414: this.field_7414,
            field_7415: this.field_7415,
            field_7258: this.field_7258
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
