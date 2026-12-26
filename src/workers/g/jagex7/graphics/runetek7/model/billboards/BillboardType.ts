// 858 obf: g.flq
export class BillboardType {
    // 858 obf: g.flq._hw
    readonly myID: unknown;
    // 858 obf: g.flq._ww
    readonly textureID: number;
    // 858 obf: g.flq._cxz
    readonly field_7235: number;
    // 858 obf: g.flq._cya
    readonly field_7236: number;
    // 858 obf: g.flq._cyc
    readonly blendMode: number;
    // 858 obf: g.flq._cye
    readonly field_7237: number;
    // 858 obf: g.flq._cyf
    readonly field_7238: boolean;
    // 858 obf: g.flq._cyg
    readonly field_7041: boolean;

    // 858 obf: g.flq.<init>
    constructor(arg0: {
        // 858 obf: g._hw
        myID?: number;
        // 858 obf: g._ww
        textureID?: number;
        // 858 obf: g._cxz
        field_7235?: number;
        // 858 obf: g._cya
        field_7236?: number;
        // 858 obf: g._cyc
        blendMode?: number;
        // 858 obf: g._cye
        field_7237?: number;
        // 858 obf: g._cyf
        field_7238?: boolean;
        // 858 obf: g._cyg
        field_7041?: boolean;
        // 858 obf: g._hqh
        field_6800?: {
            myID: unknown;
            textureID: number;
            field_7235: number;
            field_7236: number;
            blendMode: number;
            field_7237: number;
            field_7238: boolean;
            field_7041: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_7235 === undefined || arg0.field_7236 === undefined || arg0.blendMode === undefined || arg0.field_7237 === undefined || arg0.field_7238 === undefined || arg0.field_7041 === undefined) {
            if (arg0.field_6800 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_6800.myID;
                this.textureID = arg0.field_6800.textureID;
                this.field_7235 = arg0.field_6800.field_7235;
                this.field_7236 = arg0.field_6800.field_7236;
                this.blendMode = arg0.field_6800.blendMode;
                this.field_7237 = arg0.field_6800.field_7237;
                this.field_7238 = arg0.field_6800.field_7238;
                this.field_7041 = arg0.field_6800.field_7041;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_7235 = arg0.field_7235;
            this.field_7236 = arg0.field_7236;
            this.blendMode = arg0.blendMode;
            this.field_7237 = arg0.field_7237;
            this.field_7238 = arg0.field_7238;
            this.field_7041 = arg0.field_7041;
        }
    }

    // 858 obf: g.flq._ih
    method_5279(): unknown {
        return this.myID;
    }

    // 858 obf: g.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: g.flq._cyi
    method_5593(): number {
        return this.field_7235;
    }

    // 858 obf: g.flq._cyj
    method_5594(): number {
        return this.field_7236;
    }

    // 858 obf: g.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: g.flq._cyn
    method_5595(): number {
        return this.field_7237;
    }

    // 858 obf: g.flq._cyp
    method_5298(): boolean {
        return this.field_7041;
    }

    // 858 obf: g.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_7235: number;
        field_7236: number;
        blendMode: number;
        field_7237: number;
        field_7238: boolean;
        field_7041: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_7235: this.field_7235,
            field_7236: this.field_7236,
            blendMode: this.blendMode,
            field_7237: this.field_7237,
            field_7238: this.field_7238,
            field_7041: this.field_7041
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
