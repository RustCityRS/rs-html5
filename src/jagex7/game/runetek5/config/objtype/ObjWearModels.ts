// Candidate method: _beu = equals

// 855 obf: bootstrap.ow
export class ObjWearModels {
    // 855 obf: bootstrap.ow._xlg
    wear1: number;
    // 855 obf: bootstrap.ow._xli
    wear2: number;
    // 855 obf: bootstrap.ow._xlk
    wear3: number;
    // 855 obf: bootstrap.ow._xlm
    head1: number;
    // 855 obf: bootstrap.ow._xlo
    head2: number;
    // 855 obf: bootstrap.ow.offset
    readonly offset: Float32Array;

    // 855 obf: bootstrap.ow.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._xlg
        wear1?: number;
        // 855 obf: bootstrap._xli
        wear2?: number;
        // 855 obf: bootstrap._xlk
        wear3?: number;
        // 855 obf: bootstrap._xlm
        head1?: number;
        // 855 obf: bootstrap._xlo
        head2?: number;
        // 855 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 855 obf: bootstrap.ow.<init>
    constructor(arg0?: {
        // 855 obf: bootstrap._xlg
        wear1?: number;
        // 855 obf: bootstrap._xli
        wear2?: number;
        // 855 obf: bootstrap._xlk
        wear3?: number;
        // 855 obf: bootstrap._xlm
        head1?: number;
        // 855 obf: bootstrap._xlo
        head2?: number;
        // 855 obf: bootstrap.offset
        offset?: Float32Array;
    }) {
        this.wear1 = -1;
        this.wear2 = -1;
        this.wear3 = -1;
        this.head1 = -1;
        this.head2 = -1;
        this.offset = new Float32Array(3);
        if (arg0 !== undefined) {
            if (arg0.wear1 !== undefined) {
                this.wear1 = arg0.wear1;
            }
            if (arg0.wear2 !== undefined) {
                this.wear2 = arg0.wear2;
            }
            if (arg0.wear3 !== undefined) {
                this.wear3 = arg0.wear3;
            }
            if (arg0.head1 !== undefined) {
                this.head1 = arg0.head1;
            }
            if (arg0.head2 !== undefined) {
                this.head2 = arg0.head2;
            }
            if (arg0.offset !== undefined) {
                this.offset = arg0.offset;
            }
        }
    }

    // 855 obf: bootstrap.ow._xlp
    getWear1(): number {
        return this.wear1;
    }

    // 855 obf: bootstrap.ow._xlr
    setWear1(arg0: number): void {
        this.wear1 = arg0;
    }

    // 855 obf: bootstrap.ow._xls
    getWear2(): number {
        return this.wear2;
    }

    // 855 obf: bootstrap.ow._xlu
    setWear2(arg0: number): void {
        this.wear2 = arg0;
    }

    // 855 obf: bootstrap.ow._xlv
    getWear3(): number {
        return this.wear3;
    }

    // 855 obf: bootstrap.ow._xlw
    setWear3(arg0: number): void {
        this.wear3 = arg0;
    }

    // 855 obf: bootstrap.ow._xly
    getHead1(): number {
        return this.head1;
    }

    // 855 obf: bootstrap.ow._xlz
    setHead1(arg0: number): void {
        this.head1 = arg0;
    }

    // 855 obf: bootstrap.ow._xmb
    getHead2(): number {
        return this.head2;
    }

    // 855 obf: bootstrap.ow._xmd
    setHead2(arg0: number): void {
        this.head2 = arg0;
    }

    // 855 obf: bootstrap.ow._wjt
    getOffset(): Float32Array {
        return this.offset;
    }

    // 855 obf: bootstrap.ow._jsg
    clone(): ObjWearModels {
        return new ObjWearModels({
            wear1: this.wear1,
            wear2: this.wear2,
            wear3: this.wear3,
            head1: this.head1,
            head2: this.head2,
            offset: this.offset
        });
    }

    // 855 obf: bootstrap.ow._beu
    method_1781(arg0: ObjWearModels): boolean {
        if (this.wear1 !== arg0.getWear1()) {
            return false;
        }
        if (this.wear2 !== arg0.getWear2()) {
            return false;
        }
        if (this.wear3 !== arg0.getWear3()) {
            return false;
        }
        if (this.head1 !== arg0.getHead1()) {
            return false;
        }
        if (this.head2 !== arg0.getHead2()) {
            return false;
        }
        const var1 = arg0.getOffset();
        if (this.offset[0] !== var1[0] || this.offset[1] !== var1[1] || this.offset[2] !== var1[2]) {
            return false;
        }
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
