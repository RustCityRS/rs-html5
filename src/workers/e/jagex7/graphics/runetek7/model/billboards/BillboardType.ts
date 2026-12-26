// 783 obf: e.ejw
export class BillboardType {
    // 783 obf: e.ejw._ha
    readonly myID: unknown;
    // 783 obf: e.ejw._gzu
    textureID: number;
    // 783 obf: e.ejw._mvx
    readonly field_7304: number;
    // 783 obf: e.ejw._mvy
    readonly field_7305: number;
    // 783 obf: e.ejw._czt
    readonly blendMode: number;
    // 783 obf: e.ejw._mwa
    readonly field_7306: number;
    // 783 obf: e.ejw._mwc
    readonly field_7307: boolean;
    // 783 obf: e.ejw._hyn
    readonly field_7143: boolean;

    // 783 obf: e.ejw.<init>
    constructor(arg0: {
        // 783 obf: e._ha
        myID?: number;
        // 783 obf: e._gzu
        textureID?: number;
        // 783 obf: e._mvx
        field_7304?: number;
        // 783 obf: e._mvy
        field_7305?: number;
        // 783 obf: e._czt
        blendMode?: number;
        // 783 obf: e._mwa
        field_7306?: number;
        // 783 obf: e._mwc
        field_7307?: boolean;
        // 783 obf: e._hyn
        field_7143?: boolean;
        // 783 obf: e._jnw
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7304: number;
            field_7305: number;
            blendMode: number;
            field_7306: number;
            field_7307: boolean;
            field_7143: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7304 === undefined || arg0.field_7305 === undefined || arg0.blendMode === undefined || arg0.field_7306 === undefined || arg0.field_7307 === undefined || arg0.field_7143 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7304 = arg0.serializedModel.field_7304;
                this.field_7305 = arg0.serializedModel.field_7305;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7306 = arg0.serializedModel.field_7306;
                this.field_7307 = arg0.serializedModel.field_7307;
                this.field_7143 = arg0.serializedModel.field_7143;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7304 = arg0.field_7304;
            this.field_7305 = arg0.field_7305;
            this.blendMode = arg0.blendMode;
            this.field_7306 = arg0.field_7306;
            this.field_7307 = arg0.field_7307;
            this.field_7143 = arg0.field_7143;
        }
    }

    // 783 obf: e.ejw._ih
    method_5310(): unknown {
        return this.myID;
    }

    // 783 obf: e.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 783 obf: e.ejw._cyi
    method_5597(): number {
        return this.field_7304;
    }

    // 783 obf: e.ejw._cyj
    method_5598(): number {
        return this.field_7305;
    }

    // 783 obf: e.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: e.ejw._cyn
    method_5599(): number {
        return this.field_7306;
    }

    // 783 obf: e.ejw._cyp
    method_5329(): boolean {
        return this.field_7143;
    }

    // 783 obf: e.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7304: number;
        field_7305: number;
        blendMode: number;
        field_7306: number;
        field_7307: boolean;
        field_7143: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7304: this.field_7304,
            field_7305: this.field_7305,
            blendMode: this.blendMode,
            field_7306: this.field_7306,
            field_7307: this.field_7307,
            field_7143: this.field_7143
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
