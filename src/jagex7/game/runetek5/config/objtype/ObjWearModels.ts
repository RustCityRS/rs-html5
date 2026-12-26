// Candidate method: _bew = equals

// 854 obf: bootstrap.nq
export class ObjWearModels {
    // 854 obf: bootstrap.nq._xlf
    wear1: number;
    // 854 obf: bootstrap.nq._xlh
    wear2: number;
    // 854 obf: bootstrap.nq._xli
    wear3: number;
    // 854 obf: bootstrap.nq._xlk
    head1: number;
    // 854 obf: bootstrap.nq._xlm
    head2: number;
    // 854 obf: bootstrap.nq.offset
    readonly offset: Float32Array;

    // 854 obf: bootstrap.nq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._xlf
        wear1?: number;
        // 854 obf: bootstrap._xlh
        wear2?: number;
        // 854 obf: bootstrap._xli
        wear3?: number;
        // 854 obf: bootstrap._xlk
        head1?: number;
        // 854 obf: bootstrap._xlm
        head2?: number;
        // 854 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 854 obf: bootstrap.nq.<init>
    constructor(arg0?: {
        // 854 obf: bootstrap._xlf
        wear1?: number;
        // 854 obf: bootstrap._xlh
        wear2?: number;
        // 854 obf: bootstrap._xli
        wear3?: number;
        // 854 obf: bootstrap._xlk
        head1?: number;
        // 854 obf: bootstrap._xlm
        head2?: number;
        // 854 obf: bootstrap.offset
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

    // 854 obf: bootstrap.nq._xln
    getWear1(): number {
        return this.wear1;
    }

    // 854 obf: bootstrap.nq._xlo
    setWear1(arg0: number): void {
        this.wear1 = arg0;
    }

    // 854 obf: bootstrap.nq._xlp
    getWear2(): number {
        return this.wear2;
    }

    // 854 obf: bootstrap.nq._xlq
    setWear2(arg0: number): void {
        this.wear2 = arg0;
    }

    // 854 obf: bootstrap.nq._xlr
    getWear3(): number {
        return this.wear3;
    }

    // 854 obf: bootstrap.nq._xls
    setWear3(arg0: number): void {
        this.wear3 = arg0;
    }

    // 854 obf: bootstrap.nq._xlt
    getHead1(): number {
        return this.head1;
    }

    // 854 obf: bootstrap.nq._xlu
    setHead1(arg0: number): void {
        this.head1 = arg0;
    }

    // 854 obf: bootstrap.nq._xlw
    getHead2(): number {
        return this.head2;
    }

    // 854 obf: bootstrap.nq._xlx
    setHead2(arg0: number): void {
        this.head2 = arg0;
    }

    // 854 obf: bootstrap.nq._wkf
    getOffset(): Float32Array {
        return this.offset;
    }

    // 854 obf: bootstrap.nq._jrz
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

    // 854 obf: bootstrap.nq._bew
    method_1494(arg0: ObjWearModels): boolean {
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
