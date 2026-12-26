// 789 obf: bootstrap.bjk
export class class_45 {
    // 789 obf: bootstrap.bjk._hc
    readonly myID: unknown;
    // 789 obf: bootstrap.bjk._hcg
    readonly textureID: number;
    // 789 obf: bootstrap.bjk._ndr
    readonly field_783: number;
    // 789 obf: bootstrap.bjk._nds
    readonly field_784: number;
    // 789 obf: bootstrap.bjk._dbf
    readonly blendMode: number;
    // 789 obf: bootstrap.bjk._ndu
    readonly field_785: number;
    // 789 obf: bootstrap.bjk._ndv
    readonly field_786: boolean;
    // 789 obf: bootstrap.bjk._ibf
    readonly field_787: boolean;

    // 789 obf: bootstrap.bjk.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID?: number;
        // 789 obf: bootstrap._hcg
        textureID?: number;
        // 789 obf: bootstrap._ndr
        field_783?: number;
        // 789 obf: bootstrap._nds
        field_784?: number;
        // 789 obf: bootstrap._dbf
        blendMode?: number;
        // 789 obf: bootstrap._ndu
        field_785?: number;
        // 789 obf: bootstrap._ndv
        field_786?: boolean;
        // 789 obf: bootstrap._ibf
        field_787?: boolean;
        // 789 obf: bootstrap._jqj
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_783: number;
            field_784: number;
            blendMode: number;
            field_785: number;
            field_786: boolean;
            field_787: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_783 === undefined || arg0.field_784 === undefined || arg0.blendMode === undefined || arg0.field_785 === undefined || arg0.field_786 === undefined || arg0.field_787 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('985 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_783 = arg0.serializedModel.field_783;
                this.field_784 = arg0.serializedModel.field_784;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_785 = arg0.serializedModel.field_785;
                this.field_786 = arg0.serializedModel.field_786;
                this.field_787 = arg0.serializedModel.field_787;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_783 = arg0.field_783;
            this.field_784 = arg0.field_784;
            this.blendMode = arg0.blendMode;
            this.field_785 = arg0.field_785;
            this.field_786 = arg0.field_786;
            this.field_787 = arg0.field_787;
        }
    }

    // 789 obf: bootstrap.bjk._hj
    method_741(): unknown {
        return this.myID;
    }

    // 789 obf: bootstrap.bjk._hbz
    method_735(): number {
        return this.textureID;
    }

    // 789 obf: bootstrap.bjk._ndx
    method_736(): number {
        return this.field_783;
    }

    // 789 obf: bootstrap.bjk._ndy
    method_737(): number {
        return this.field_784;
    }

    // 789 obf: bootstrap.bjk._dfa
    method_91(): number {
        return this.blendMode;
    }

    // 789 obf: bootstrap.bjk._ndz
    method_738(): number {
        return this.field_785;
    }

    // 789 obf: bootstrap.bjk._nea
    method_760(): boolean {
        return this.field_787;
    }

    // 789 obf: bootstrap.bjk._bch
    serialize(): {
        myID: unknown;
        textureID: number;
        field_783: number;
        field_784: number;
        blendMode: number;
        field_785: number;
        field_786: boolean;
        field_787: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_783: this.field_783,
            field_784: this.field_784,
            blendMode: this.blendMode,
            field_785: this.field_785,
            field_786: this.field_786,
            field_787: this.field_787
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
