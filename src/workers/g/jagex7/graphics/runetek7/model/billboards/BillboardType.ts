// 783 obf: g.flq
export class BillboardType {
    // 783 obf: g.flq._ha
    readonly myID: unknown;
    // 783 obf: g.flq._gzu
    readonly textureID: number;
    // 783 obf: g.flq._mvx
    readonly field_8643: number;
    // 783 obf: g.flq._mvy
    readonly field_8644: number;
    // 783 obf: g.flq._czt
    readonly blendMode: number;
    // 783 obf: g.flq._mwa
    readonly field_8645: number;
    // 783 obf: g.flq._mwc
    readonly field_8646: boolean;
    // 783 obf: g.flq._hyn
    readonly field_8449: boolean;

    // 783 obf: g.flq.<init>
    constructor(arg0: {
        // 783 obf: g._ha
        myID?: number;
        // 783 obf: g._gzu
        textureID?: number;
        // 783 obf: g._mvx
        field_8643?: number;
        // 783 obf: g._mvy
        field_8644?: number;
        // 783 obf: g._czt
        blendMode?: number;
        // 783 obf: g._mwa
        field_8645?: number;
        // 783 obf: g._mwc
        field_8646?: boolean;
        // 783 obf: g._hyn
        field_8449?: boolean;
        // 783 obf: g._hqh
        field_8208?: {
            myID: unknown;
            textureID: number;
            field_8643: number;
            field_8644: number;
            blendMode: number;
            field_8645: number;
            field_8646: boolean;
            field_8449: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8643 === undefined || arg0.field_8644 === undefined || arg0.blendMode === undefined || arg0.field_8645 === undefined || arg0.field_8646 === undefined || arg0.field_8449 === undefined) {
            if (arg0.field_8208 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8208.myID;
                this.textureID = arg0.field_8208.textureID;
                this.field_8643 = arg0.field_8208.field_8643;
                this.field_8644 = arg0.field_8208.field_8644;
                this.blendMode = arg0.field_8208.blendMode;
                this.field_8645 = arg0.field_8208.field_8645;
                this.field_8646 = arg0.field_8208.field_8646;
                this.field_8449 = arg0.field_8208.field_8449;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8643 = arg0.field_8643;
            this.field_8644 = arg0.field_8644;
            this.blendMode = arg0.blendMode;
            this.field_8645 = arg0.field_8645;
            this.field_8646 = arg0.field_8646;
            this.field_8449 = arg0.field_8449;
        }
    }

    // 783 obf: g.flq._ih
    method_6239(): unknown {
        return this.myID;
    }

    // 783 obf: g.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 783 obf: g.flq._cyi
    method_6553(): number {
        return this.field_8643;
    }

    // 783 obf: g.flq._cyj
    method_6554(): number {
        return this.field_8644;
    }

    // 783 obf: g.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: g.flq._cyn
    method_6555(): number {
        return this.field_8645;
    }

    // 783 obf: g.flq._cyp
    method_6258(): boolean {
        return this.field_8449;
    }

    // 783 obf: g.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8643: number;
        field_8644: number;
        blendMode: number;
        field_8645: number;
        field_8646: boolean;
        field_8449: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8643: this.field_8643,
            field_8644: this.field_8644,
            blendMode: this.blendMode,
            field_8645: this.field_8645,
            field_8646: this.field_8646,
            field_8449: this.field_8449
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
