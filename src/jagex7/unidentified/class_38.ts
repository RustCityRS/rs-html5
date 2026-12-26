// 831 obf: bootstrap.bmn
export class class_38 {
    // 831 obf: bootstrap.bmn._he
    readonly myID: unknown;
    // 831 obf: bootstrap.bmn._hic
    readonly textureID: number;
    // 831 obf: bootstrap.bmn._nrd
    readonly field_1162: number;
    // 831 obf: bootstrap.bmn._nrf
    readonly field_1163: number;
    // 831 obf: bootstrap.bmn._dbz
    readonly blendMode: number;
    // 831 obf: bootstrap.bmn._nrh
    readonly field_1164: number;
    // 831 obf: bootstrap.bmn._nri
    readonly field_1165: boolean;
    // 831 obf: bootstrap.bmn._ilu
    readonly field_1166: boolean;

    // 831 obf: bootstrap.bmn.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID?: number;
        // 831 obf: bootstrap._hic
        textureID?: number;
        // 831 obf: bootstrap._nrd
        field_1162?: number;
        // 831 obf: bootstrap._nrf
        field_1163?: number;
        // 831 obf: bootstrap._dbz
        blendMode?: number;
        // 831 obf: bootstrap._nrh
        field_1164?: number;
        // 831 obf: bootstrap._nri
        field_1165?: boolean;
        // 831 obf: bootstrap._ilu
        field_1166?: boolean;
        // 831 obf: bootstrap._kat
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_1162: number;
            field_1163: number;
            blendMode: number;
            field_1164: number;
            field_1165: boolean;
            field_1166: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_1162 === undefined || arg0.field_1163 === undefined || arg0.blendMode === undefined || arg0.field_1164 === undefined || arg0.field_1165 === undefined || arg0.field_1166 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('557 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_1162 = arg0.serializedModel.field_1162;
                this.field_1163 = arg0.serializedModel.field_1163;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_1164 = arg0.serializedModel.field_1164;
                this.field_1165 = arg0.serializedModel.field_1165;
                this.field_1166 = arg0.serializedModel.field_1166;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_1162 = arg0.field_1162;
            this.field_1163 = arg0.field_1163;
            this.blendMode = arg0.blendMode;
            this.field_1164 = arg0.field_1164;
            this.field_1165 = arg0.field_1165;
            this.field_1166 = arg0.field_1166;
        }
    }

    // 831 obf: bootstrap.bmn._hl
    method_658(): unknown {
        return this.myID;
    }

    // 831 obf: bootstrap.bmn._hhw
    method_659(): number {
        return this.textureID;
    }

    // 831 obf: bootstrap.bmn._nrj
    method_660(): number {
        return this.field_1162;
    }

    // 831 obf: bootstrap.bmn._nrk
    method_661(): number {
        return this.field_1163;
    }

    // 831 obf: bootstrap.bmn._dfz
    method_662(): number {
        return this.blendMode;
    }

    // 831 obf: bootstrap.bmn._nrl
    method_663(): number {
        return this.field_1164;
    }

    // 831 obf: bootstrap.bmn._nrm
    method_664(): boolean {
        return this.field_1166;
    }

    // 831 obf: bootstrap.bmn._bdo
    serialize(): {
        myID: unknown;
        textureID: number;
        field_1162: number;
        field_1163: number;
        blendMode: number;
        field_1164: number;
        field_1165: boolean;
        field_1166: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_1162: this.field_1162,
            field_1163: this.field_1163,
            blendMode: this.blendMode,
            field_1164: this.field_1164,
            field_1165: this.field_1165,
            field_1166: this.field_1166
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
