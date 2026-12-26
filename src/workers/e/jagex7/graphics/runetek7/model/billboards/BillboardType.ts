// 780 obf: e.ejw
export class BillboardType {
    // 780 obf: e.ejw._gv
    readonly myID: unknown;
    // 780 obf: e.ejw._hab
    textureID: number;
    // 780 obf: e.ejw._mwp
    readonly field_7273: number;
    // 780 obf: e.ejw._mwq
    readonly field_7274: number;
    // 780 obf: e.ejw._czy
    readonly blendMode: number;
    // 780 obf: e.ejw._mws
    readonly field_7275: number;
    // 780 obf: e.ejw._mwu
    readonly field_7276: boolean;
    // 780 obf: e.ejw._hzj
    readonly field_7114: boolean;

    // 780 obf: e.ejw.<init>
    constructor(arg0: {
        // 780 obf: e._gv
        myID?: number;
        // 780 obf: e._hab
        textureID?: number;
        // 780 obf: e._mwp
        field_7273?: number;
        // 780 obf: e._mwq
        field_7274?: number;
        // 780 obf: e._czy
        blendMode?: number;
        // 780 obf: e._mws
        field_7275?: number;
        // 780 obf: e._mwu
        field_7276?: boolean;
        // 780 obf: e._hzj
        field_7114?: boolean;
        // 780 obf: e._jnt
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7273: number;
            field_7274: number;
            blendMode: number;
            field_7275: number;
            field_7276: boolean;
            field_7114: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7273 === undefined || arg0.field_7274 === undefined || arg0.blendMode === undefined || arg0.field_7275 === undefined || arg0.field_7276 === undefined || arg0.field_7114 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7273 = arg0.serializedModel.field_7273;
                this.field_7274 = arg0.serializedModel.field_7274;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7275 = arg0.serializedModel.field_7275;
                this.field_7276 = arg0.serializedModel.field_7276;
                this.field_7114 = arg0.serializedModel.field_7114;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7273 = arg0.field_7273;
            this.field_7274 = arg0.field_7274;
            this.blendMode = arg0.blendMode;
            this.field_7275 = arg0.field_7275;
            this.field_7276 = arg0.field_7276;
            this.field_7114 = arg0.field_7114;
        }
    }

    // 780 obf: e.ejw._ih
    method_5280(): unknown {
        return this.myID;
    }

    // 780 obf: e.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 780 obf: e.ejw._cyi
    method_5569(): number {
        return this.field_7273;
    }

    // 780 obf: e.ejw._cyj
    method_5570(): number {
        return this.field_7274;
    }

    // 780 obf: e.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: e.ejw._cyn
    method_5571(): number {
        return this.field_7275;
    }

    // 780 obf: e.ejw._cyp
    method_5299(): boolean {
        return this.field_7114;
    }

    // 780 obf: e.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7273: number;
        field_7274: number;
        blendMode: number;
        field_7275: number;
        field_7276: boolean;
        field_7114: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7273: this.field_7273,
            field_7274: this.field_7274,
            blendMode: this.blendMode,
            field_7275: this.field_7275,
            field_7276: this.field_7276,
            field_7114: this.field_7114
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
