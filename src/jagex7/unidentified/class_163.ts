// 783 obf: bootstrap.xi
export class class_163 {
    // 783 obf: bootstrap.xi._ha
    readonly myID: unknown;
    // 783 obf: bootstrap.xi._gzu
    readonly textureID: number;
    // 783 obf: bootstrap.xi._mvx
    readonly field_388: number;
    // 783 obf: bootstrap.xi._mvy
    readonly field_389: number;
    // 783 obf: bootstrap.xi._czt
    readonly blendMode: number;
    // 783 obf: bootstrap.xi._mwa
    readonly field_390: number;
    // 783 obf: bootstrap.xi._mwc
    readonly field_391: boolean;
    // 783 obf: bootstrap.xi._hyn
    readonly field_392: boolean;

    // 783 obf: bootstrap.xi.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID?: number;
        // 783 obf: bootstrap._gzu
        textureID?: number;
        // 783 obf: bootstrap._mvx
        field_388?: number;
        // 783 obf: bootstrap._mvy
        field_389?: number;
        // 783 obf: bootstrap._czt
        blendMode?: number;
        // 783 obf: bootstrap._mwa
        field_390?: number;
        // 783 obf: bootstrap._mwc
        field_391?: boolean;
        // 783 obf: bootstrap._hyn
        field_392?: boolean;
        // 783 obf: bootstrap._jnw
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_388: number;
            field_389: number;
            blendMode: number;
            field_390: number;
            field_391: boolean;
            field_392: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_388 === undefined || arg0.field_389 === undefined || arg0.blendMode === undefined || arg0.field_390 === undefined || arg0.field_391 === undefined || arg0.field_392 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1445 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_388 = arg0.serializedModel.field_388;
                this.field_389 = arg0.serializedModel.field_389;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_390 = arg0.serializedModel.field_390;
                this.field_391 = arg0.serializedModel.field_391;
                this.field_392 = arg0.serializedModel.field_392;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_388 = arg0.field_388;
            this.field_389 = arg0.field_389;
            this.blendMode = arg0.blendMode;
            this.field_390 = arg0.field_390;
            this.field_391 = arg0.field_391;
            this.field_392 = arg0.field_392;
        }
    }

    // 783 obf: bootstrap.xi._hg
    method_1154(): unknown {
        return this.myID;
    }

    // 783 obf: bootstrap.xi._gzm
    method_300(): number {
        return this.textureID;
    }

    // 783 obf: bootstrap.xi._mwd
    method_301(): number {
        return this.field_388;
    }

    // 783 obf: bootstrap.xi._mwe
    method_302(): number {
        return this.field_389;
    }

    // 783 obf: bootstrap.xi._ddo
    method_303(): number {
        return this.blendMode;
    }

    // 783 obf: bootstrap.xi._mwg
    method_304(): number {
        return this.field_390;
    }

    // 783 obf: bootstrap.xi._mwh
    method_1155(): boolean {
        return this.field_392;
    }

    // 783 obf: bootstrap.xi._bcp
    serialize(): {
        myID: unknown;
        textureID: number;
        field_388: number;
        field_389: number;
        blendMode: number;
        field_390: number;
        field_391: boolean;
        field_392: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_388: this.field_388,
            field_389: this.field_389,
            blendMode: this.blendMode,
            field_390: this.field_390,
            field_391: this.field_391,
            field_392: this.field_392
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
