// 855 obf: h.flq
export class BillboardType {
    // 855 obf: h.flq._he
    readonly myID: unknown;
    // 855 obf: h.flq._hgs
    readonly textureID: number;
    // 855 obf: h.flq._nqc
    readonly field_8951: number;
    // 855 obf: h.flq._nqe
    readonly field_8952: number;
    // 855 obf: h.flq._dbc
    readonly blendMode: number;
    // 855 obf: h.flq._nqf
    readonly field_8953: number;
    // 855 obf: h.flq._nqg
    readonly field_8954: boolean;
    // 855 obf: h.flq._ikf
    readonly field_8757: boolean;

    // 855 obf: h.flq.<init>
    constructor(arg0: {
        // 855 obf: h._he
        myID?: number;
        // 855 obf: h._hgs
        textureID?: number;
        // 855 obf: h._nqc
        field_8951?: number;
        // 855 obf: h._nqe
        field_8952?: number;
        // 855 obf: h._dbc
        blendMode?: number;
        // 855 obf: h._nqf
        field_8953?: number;
        // 855 obf: h._nqg
        field_8954?: boolean;
        // 855 obf: h._ikf
        field_8757?: boolean;
        // 855 obf: h._hqh
        field_8516?: {
            myID: unknown;
            textureID: number;
            field_8951: number;
            field_8952: number;
            blendMode: number;
            field_8953: number;
            field_8954: boolean;
            field_8757: boolean;
        };
    }) {
        if (arg0.myID === undefined || arg0.textureID === undefined || arg0.field_8951 === undefined || arg0.field_8952 === undefined || arg0.blendMode === undefined || arg0.field_8953 === undefined || arg0.field_8954 === undefined || arg0.field_8757 === undefined) {
            if (arg0.field_8516 === undefined) {
                throw new Error('2337 ');
            } else {
                this.myID = arg0.field_8516.myID;
                this.textureID = arg0.field_8516.textureID;
                this.field_8951 = arg0.field_8516.field_8951;
                this.field_8952 = arg0.field_8516.field_8952;
                this.blendMode = arg0.field_8516.blendMode;
                this.field_8953 = arg0.field_8516.field_8953;
                this.field_8954 = arg0.field_8516.field_8954;
                this.field_8757 = arg0.field_8516.field_8757;
            }
        } else {
            this.myID = arg0.myID;
            this.textureID = arg0.textureID;
            this.field_8951 = arg0.field_8951;
            this.field_8952 = arg0.field_8952;
            this.blendMode = arg0.blendMode;
            this.field_8953 = arg0.field_8953;
            this.field_8954 = arg0.field_8954;
            this.field_8757 = arg0.field_8757;
        }
    }

    // 855 obf: h.flq._ih
    method_6467(): unknown {
        return this.myID;
    }

    // 855 obf: h.flq._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 855 obf: h.flq._cyi
    method_6781(): number {
        return this.field_8951;
    }

    // 855 obf: h.flq._cyj
    method_6782(): number {
        return this.field_8952;
    }

    // 855 obf: h.flq._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: h.flq._cyn
    method_6783(): number {
        return this.field_8953;
    }

    // 855 obf: h.flq._cyp
    method_6486(): boolean {
        return this.field_8757;
    }

    // 855 obf: h.flq._rv
    serialize(): {
        myID: unknown;
        textureID: number;
        field_8951: number;
        field_8952: number;
        blendMode: number;
        field_8953: number;
        field_8954: boolean;
        field_8757: boolean;
    } {
        return {
            myID: this.myID,
            textureID: this.textureID,
            field_8951: this.field_8951,
            field_8952: this.field_8952,
            blendMode: this.blendMode,
            field_8953: this.field_8953,
            field_8954: this.field_8954,
            field_8757: this.field_8757
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
