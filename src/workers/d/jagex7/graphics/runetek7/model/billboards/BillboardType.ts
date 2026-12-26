// 831 obf: d.ejw
export class BillboardType {
    // 831 obf: d.ejw._he
    readonly myID: unknown;
    // 831 obf: d.ejw._hic
    textureID: number;
    // 831 obf: d.ejw._nrd
    readonly field_7679: number;
    // 831 obf: d.ejw._nrf
    readonly field_7680: number;
    // 831 obf: d.ejw._dbz
    readonly blendMode: number;
    // 831 obf: d.ejw._nrh
    readonly field_7681: number;
    // 831 obf: d.ejw._nri
    readonly field_7682: boolean;
    // 831 obf: d.ejw._ilu
    readonly field_7523: boolean;

    // 831 obf: d.ejw.<init>
    constructor(arg0: {
        // 831 obf: d._he
        myID?: number;
        // 831 obf: d._hic
        textureID?: number;
        // 831 obf: d._nrd
        field_7679?: number;
        // 831 obf: d._nrf
        field_7680?: number;
        // 831 obf: d._dbz
        blendMode?: number;
        // 831 obf: d._nrh
        field_7681?: number;
        // 831 obf: d._nri
        field_7682?: boolean;
        // 831 obf: d._ilu
        field_7523?: boolean;
        // 831 obf: d._kat
        serializedModel?: {
            myID: unknown;
            textureID: number;
            field_7679: number;
            field_7680: number;
            blendMode: number;
            field_7681: number;
            field_7682: boolean;
            field_7523: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7679 === undefined || arg0.field_7680 === undefined || arg0.blendMode === undefined || arg0.field_7681 === undefined || arg0.field_7682 === undefined || arg0.field_7523 === undefined) {
            if (arg0.serializedModel === undefined) {
                throw new Error('1613 ');
            } else {
                this.myID = arg0.serializedModel.myID;
                this.textureID = arg0.serializedModel.textureID;
                this.field_7679 = arg0.serializedModel.field_7679;
                this.field_7680 = arg0.serializedModel.field_7680;
                this.blendMode = arg0.serializedModel.blendMode;
                this.field_7681 = arg0.serializedModel.field_7681;
                this.field_7682 = arg0.serializedModel.field_7682;
                this.field_7523 = arg0.serializedModel.field_7523;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7679 = arg0.field_7679;
            this.field_7680 = arg0.field_7680;
            this.blendMode = arg0.blendMode;
            this.field_7681 = arg0.field_7681;
            this.field_7682 = arg0.field_7682;
            this.field_7523 = arg0.field_7523;
        }
    }

    // 831 obf: d.ejw._ih
    method_5522(): unknown {
        return this.myID;
    }

    // 831 obf: d.ejw._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 831 obf: d.ejw._cyi
    method_5807(): number {
        return this.field_7679;
    }

    // 831 obf: d.ejw._cyj
    method_5808(): number {
        return this.field_7680;
    }

    // 831 obf: d.ejw._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: d.ejw._cyn
    method_5809(): number {
        return this.field_7681;
    }

    // 831 obf: d.ejw._cyp
    method_5541(): boolean {
        return this.field_7523;
    }

    // 831 obf: d.ejw._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7679: number;
        field_7680: number;
        blendMode: number;
        field_7681: number;
        field_7682: boolean;
        field_7523: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7679: this.field_7679,
            field_7680: this.field_7680,
            blendMode: this.blendMode,
            field_7681: this.field_7681,
            field_7682: this.field_7682,
            field_7523: this.field_7523
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
