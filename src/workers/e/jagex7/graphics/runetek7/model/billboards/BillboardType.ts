// 822 obf: e.ejw
export class BillboardType {
    // 822 obf: e.ejw._he
    readonly myID: unknown;
    // 822 obf: e.ejw._hfy
    textureID: number;
    // 822 obf: e.ejw._nlf
    readonly field_7635: number;
    // 822 obf: e.ejw._nlh
    readonly field_7636: number;
    // 822 obf: e.ejw._dbx
    readonly blendMode: number;
    // 822 obf: e.ejw._nli
    readonly field_7637: number;
    // 822 obf: e.ejw._nlk
    readonly field_7638: boolean;
    // 822 obf: e.ejw._igg
    readonly field_7478: boolean;

    // 822 obf: e.ejw.<init>
    constructor(arg0: {
        // 822 obf: e._he
        myID?: number;
        // 822 obf: e._hfy
        textureID?: number;
        // 822 obf: e._nlf
        field_7635?: number;
        // 822 obf: e._nlh
        field_7636?: number;
        // 822 obf: e._dbx
        blendMode?: number;
        // 822 obf: e._nli
        field_7637?: number;
        // 822 obf: e._nlk
        field_7638?: boolean;
        // 822 obf: e._igg
        field_7478?: boolean;
        // 822 obf: e._jvb
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7635: number;
            field_7636: number;
            blendMode: number;
            field_7637: number;
            field_7638: boolean;
            field_7478: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7635 === undefined || arg0.field_7636 === undefined || arg0.blendMode === undefined || arg0.field_7637 === undefined || arg0.field_7638 === undefined || arg0.field_7478 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7635 = arg0.serializedModel.field_7635;
                this.field_7636 = arg0.serializedModel.field_7636;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7637 = arg0.serializedModel.field_7637;
                this.field_7638 = arg0.serializedModel.field_7638;
                this.field_7478 = arg0.serializedModel.field_7478;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7635 = arg0.field_7635;
            this.field_7636 = arg0.field_7636;
            this.blendMode = arg0.blendMode;
            this.field_7637 = arg0.field_7637;
            this.field_7638 = arg0.field_7638;
            this.field_7478 = arg0.field_7478;
        }
    }

    // 822 obf: e.ejw._ih
    method_5545(): unknown {
        return this.myID;
    }

    // 822 obf: e.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 822 obf: e.ejw._cyi
    method_5832(): number {
        return this.field_7635;
    }

    // 822 obf: e.ejw._cyj
    method_5833(): number {
        return this.field_7636;
    }

    // 822 obf: e.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: e.ejw._cyn
    method_5834(): number {
        return this.field_7637;
    }

    // 822 obf: e.ejw._cyp
    method_5563(): boolean {
        return this.field_7478;
    }

    // 822 obf: e.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7635: number;
        field_7636: number;
        blendMode: number;
        field_7637: number;
        field_7638: boolean;
        field_7478: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7635: this.field_7635,
            field_7636: this.field_7636,
            blendMode: this.blendMode,
            field_7637: this.field_7637,
            field_7638: this.field_7638,
            field_7478: this.field_7478
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
