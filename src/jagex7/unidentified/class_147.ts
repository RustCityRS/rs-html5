// 780 obf: bootstrap.qu
export class class_147 {
    // 780 obf: bootstrap.qu._gv
    readonly myID: unknown;
    // 780 obf: bootstrap.qu._hab
    readonly textureID: number;
    // 780 obf: bootstrap.qu._mwp
    readonly field_1037: number;
    // 780 obf: bootstrap.qu._mwq
    readonly field_1038: number;
    // 780 obf: bootstrap.qu._czy
    readonly blendMode: number;
    // 780 obf: bootstrap.qu._mws
    readonly field_1039: number;
    // 780 obf: bootstrap.qu._mwu
    readonly field_1040: boolean;
    // 780 obf: bootstrap.qu._hzj
    readonly field_432: boolean;

    // 780 obf: bootstrap.qu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID?: number;
        // 780 obf: bootstrap._hab
        textureID?: number;
        // 780 obf: bootstrap._mwp
        field_1037?: number;
        // 780 obf: bootstrap._mwq
        field_1038?: number;
        // 780 obf: bootstrap._czy
        blendMode?: number;
        // 780 obf: bootstrap._mws
        field_1039?: number;
        // 780 obf: bootstrap._mwu
        field_1040?: boolean;
        // 780 obf: bootstrap._hzj
        field_432?: boolean;
        // 780 obf: bootstrap._jnt
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_1037: number;
            field_1038: number;
            blendMode: number;
            field_1039: number;
            field_1040: boolean;
            field_432: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_1037 === undefined || arg0.field_1038 === undefined || arg0.blendMode === undefined || arg0.field_1039 === undefined || arg0.field_1040 === undefined || arg0.field_432 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1161 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_1037 = arg0.serializedModel.field_1037;
                this.field_1038 = arg0.serializedModel.field_1038;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_1039 = arg0.serializedModel.field_1039;
                this.field_1040 = arg0.serializedModel.field_1040;
                this.field_432 = arg0.serializedModel.field_432;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_1037 = arg0.field_1037;
            this.field_1038 = arg0.field_1038;
            this.blendMode = arg0.blendMode;
            this.field_1039 = arg0.field_1039;
            this.field_1040 = arg0.field_1040;
            this.field_432 = arg0.field_432;
        }
    }

    // 780 obf: bootstrap.qu._hc
    method_181(): unknown {
        return this.myID;
    }

    // 780 obf: bootstrap.qu._gzw
    method_199(): number {
        return this.textureID;
    }

    // 780 obf: bootstrap.qu._mwv
    method_891(): number {
        return this.field_1037;
    }

    // 780 obf: bootstrap.qu._mww
    method_892(): number {
        return this.field_1038;
    }

    // 780 obf: bootstrap.qu._ddr
    method_113(): number {
        return this.blendMode;
    }

    // 780 obf: bootstrap.qu._mwx
    method_893(): number {
        return this.field_1039;
    }

    // 780 obf: bootstrap.qu._mwz
    method_200(): boolean {
        return this.field_432;
    }

    // 780 obf: bootstrap.qu._bcy
    serialize(): {
        myID: unknown;
        textureID: number;
        field_1037: number;
        field_1038: number;
        blendMode: number;
        field_1039: number;
        field_1040: boolean;
        field_432: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_1037: this.field_1037,
            field_1038: this.field_1038,
            blendMode: this.blendMode,
            field_1039: this.field_1039,
            field_1040: this.field_1040,
            field_432: this.field_432
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
