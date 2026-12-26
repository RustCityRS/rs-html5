// 822 obf: bootstrap.js
export class class_110 {
    // 822 obf: bootstrap.js._he
    readonly myID: unknown;
    // 822 obf: bootstrap.js._hfy
    readonly textureID: number;
    // 822 obf: bootstrap.js._nlf
    readonly field_868: number;
    // 822 obf: bootstrap.js._nlh
    readonly field_869: number;
    // 822 obf: bootstrap.js._dbx
    readonly blendMode: number;
    // 822 obf: bootstrap.js._nli
    readonly field_870: number;
    // 822 obf: bootstrap.js._nlk
    readonly field_871: boolean;
    // 822 obf: bootstrap.js._igg
    readonly field_760: boolean;

    // 822 obf: bootstrap.js.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID?: number;
        // 822 obf: bootstrap._hfy
        textureID?: number;
        // 822 obf: bootstrap._nlf
        field_868?: number;
        // 822 obf: bootstrap._nlh
        field_869?: number;
        // 822 obf: bootstrap._dbx
        blendMode?: number;
        // 822 obf: bootstrap._nli
        field_870?: number;
        // 822 obf: bootstrap._nlk
        field_871?: boolean;
        // 822 obf: bootstrap._igg
        field_760?: boolean;
        // 822 obf: bootstrap._jvb
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_868: number;
            field_869: number;
            blendMode: number;
            field_870: number;
            field_871: boolean;
            field_760: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_868 === undefined || arg0.field_869 === undefined || arg0.blendMode === undefined || arg0.field_870 === undefined || arg0.field_871 === undefined || arg0.field_760 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1294 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_868 = arg0.serializedModel.field_868;
                this.field_869 = arg0.serializedModel.field_869;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_870 = arg0.serializedModel.field_870;
                this.field_871 = arg0.serializedModel.field_871;
                this.field_760 = arg0.serializedModel.field_760;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_868 = arg0.field_868;
            this.field_869 = arg0.field_869;
            this.blendMode = arg0.blendMode;
            this.field_870 = arg0.field_870;
            this.field_871 = arg0.field_871;
            this.field_760 = arg0.field_760;
        }
    }

    // 822 obf: bootstrap.js._hm
    method_681(): unknown {
        return this.myID;
    }

    // 822 obf: bootstrap.js._hfq
    method_587(): number {
        return this.textureID;
    }

    // 822 obf: bootstrap.js._nll
    method_588(): number {
        return this.field_868;
    }

    // 822 obf: bootstrap.js._nlm
    method_589(): number {
        return this.field_869;
    }

    // 822 obf: bootstrap.js._dfy
    method_90(): number {
        return this.blendMode;
    }

    // 822 obf: bootstrap.js._nlo
    method_796(): number {
        return this.field_870;
    }

    // 822 obf: bootstrap.js._nlp
    method_691(): boolean {
        return this.field_760;
    }

    // 822 obf: bootstrap.js._bdd
    serialize(): {
        myID: unknown;
        textureID: number;
        field_868: number;
        field_869: number;
        blendMode: number;
        field_870: number;
        field_871: boolean;
        field_760: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_868: this.field_868,
            field_869: this.field_869,
            blendMode: this.blendMode,
            field_870: this.field_870,
            field_871: this.field_871,
            field_760: this.field_760
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
