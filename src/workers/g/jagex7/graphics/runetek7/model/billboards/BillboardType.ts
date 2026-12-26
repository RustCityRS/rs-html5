// 780 obf: g.flq
export class BillboardType {
    // 780 obf: g.flq._gv
    readonly myID: unknown;
    // 780 obf: g.flq._hab
    readonly textureID: number;
    // 780 obf: g.flq._mwp
    readonly field_8614: number;
    // 780 obf: g.flq._mwq
    readonly field_8615: number;
    // 780 obf: g.flq._czy
    readonly blendMode: number;
    // 780 obf: g.flq._mws
    readonly field_8616: number;
    // 780 obf: g.flq._mwu
    readonly field_8617: boolean;
    // 780 obf: g.flq._hzj
    readonly field_8421: boolean;

    // 780 obf: g.flq.<init>
    constructor(arg0: {
        // 780 obf: g._gv
        myID?: number;
        // 780 obf: g._hab
        textureID?: number;
        // 780 obf: g._mwp
        field_8614?: number;
        // 780 obf: g._mwq
        field_8615?: number;
        // 780 obf: g._czy
        blendMode?: number;
        // 780 obf: g._mws
        field_8616?: number;
        // 780 obf: g._mwu
        field_8617?: boolean;
        // 780 obf: g._hzj
        field_8421?: boolean;
        // 780 obf: g._hqh
        field_8180?: {
            myID: unknown;
            textureID: number;
            field_8614: number;
            field_8615: number;
            blendMode: number;
            field_8616: number;
            field_8617: boolean;
            field_8421: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8614 === undefined || arg0.field_8615 === undefined || arg0.blendMode === undefined || arg0.field_8616 === undefined || arg0.field_8617 === undefined || arg0.field_8421 === undefined) {
            if (arg0.field_8180 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8180.myID;
                this.textureID = arg0.field_8180.textureID;
                this.field_8614 = arg0.field_8180.field_8614;
                this.field_8615 = arg0.field_8180.field_8615;
                this.blendMode = arg0.field_8180.blendMode;
                this.field_8616 = arg0.field_8180.field_8616;
                this.field_8617 = arg0.field_8180.field_8617;
                this.field_8421 = arg0.field_8180.field_8421;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8614 = arg0.field_8614;
            this.field_8615 = arg0.field_8615;
            this.blendMode = arg0.blendMode;
            this.field_8616 = arg0.field_8616;
            this.field_8617 = arg0.field_8617;
            this.field_8421 = arg0.field_8421;
        }
    }

    // 780 obf: g.flq._ih
    method_6212(): unknown {
        return this.myID;
    }

    // 780 obf: g.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 780 obf: g.flq._cyi
    method_6526(): number {
        return this.field_8614;
    }

    // 780 obf: g.flq._cyj
    method_6527(): number {
        return this.field_8615;
    }

    // 780 obf: g.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: g.flq._cyn
    method_6528(): number {
        return this.field_8616;
    }

    // 780 obf: g.flq._cyp
    method_6231(): boolean {
        return this.field_8421;
    }

    // 780 obf: g.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8614: number;
        field_8615: number;
        blendMode: number;
        field_8616: number;
        field_8617: boolean;
        field_8421: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8614: this.field_8614,
            field_8615: this.field_8615,
            blendMode: this.blendMode,
            field_8616: this.field_8616,
            field_8617: this.field_8617,
            field_8421: this.field_8421
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
