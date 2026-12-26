// 854 obf: bootstrap.bhk
export class class_23 {
    // 854 obf: bootstrap.bhk._hh
    readonly myID: unknown;
    // 854 obf: bootstrap.bhk._hgg
    textureID: number;
    // 854 obf: bootstrap.bhk._nqc
    readonly field_894: number;
    // 854 obf: bootstrap.bhk._nqd
    readonly field_895: number;
    // 854 obf: bootstrap.bhk._dbe
    readonly blendMode: number;
    // 854 obf: bootstrap.bhk._nqf
    readonly field_896: number;
    // 854 obf: bootstrap.bhk._nqg
    readonly field_897: boolean;
    // 854 obf: bootstrap.bhk._ijs
    readonly field_566: boolean;

    // 854 obf: bootstrap.bhk.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID?: number;
        // 854 obf: bootstrap._hgg
        textureID?: number;
        // 854 obf: bootstrap._nqc
        field_894?: number;
        // 854 obf: bootstrap._nqd
        field_895?: number;
        // 854 obf: bootstrap._dbe
        blendMode?: number;
        // 854 obf: bootstrap._nqf
        field_896?: number;
        // 854 obf: bootstrap._nqg
        field_897?: boolean;
        // 854 obf: bootstrap._ijs
        field_566?: boolean;
        // 854 obf: bootstrap._jyf
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_894: number;
            field_895: number;
            blendMode: number;
            field_896: number;
            field_897: boolean;
            field_566: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_894 === undefined || arg0.field_895 === undefined || arg0.blendMode === undefined || arg0.field_896 === undefined || arg0.field_897 === undefined || arg0.field_566 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1559 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_894 = arg0.serializedModel.field_894;
                this.field_895 = arg0.serializedModel.field_895;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_896 = arg0.serializedModel.field_896;
                this.field_897 = arg0.serializedModel.field_897;
                this.field_566 = arg0.serializedModel.field_566;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_894 = arg0.field_894;
            this.field_895 = arg0.field_895;
            this.blendMode = arg0.blendMode;
            this.field_896 = arg0.field_896;
            this.field_897 = arg0.field_897;
            this.field_566 = arg0.field_566;
        }
    }

    // 854 obf: bootstrap.bhk._ho
    method_798(): unknown {
        return this.myID;
    }

    // 854 obf: bootstrap.bhk._hfy
    method_810(): number {
        return this.textureID;
    }

    // 854 obf: bootstrap.bhk._nqi
    method_876(): number {
        return this.field_894;
    }

    // 854 obf: bootstrap.bhk._nqk
    method_877(): number {
        return this.field_895;
    }

    // 854 obf: bootstrap.bhk._ddm
    method_378(): number {
        return this.blendMode;
    }

    // 854 obf: bootstrap.bhk._nql
    method_878(): number {
        return this.field_896;
    }

    // 854 obf: bootstrap.bhk._nqm
    method_811(): boolean {
        return this.field_566;
    }

    // 854 obf: bootstrap.bhk._bcw
    serialize(): {
        myID: unknown;
        textureID: number;
        field_894: number;
        field_895: number;
        blendMode: number;
        field_896: number;
        field_897: boolean;
        field_566: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_894: this.field_894,
            field_895: this.field_895,
            blendMode: this.blendMode,
            field_896: this.field_896,
            field_897: this.field_897,
            field_566: this.field_566
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
