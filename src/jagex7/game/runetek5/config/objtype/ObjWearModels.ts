// Candidate method: _bfu = equals

// 831 obf: bootstrap.kq
export class ObjWearModels {
    // 831 obf: bootstrap.kq._xhb
    wear1: number;
    // 831 obf: bootstrap.kq._xhd
    wear2: number;
    // 831 obf: bootstrap.kq._xhf
    wear3: number;
    // 831 obf: bootstrap.kq._xhh
    head1: number;
    // 831 obf: bootstrap.kq._xhj
    head2: number;
    // 831 obf: bootstrap.kq.offset
    readonly offset: Float32Array;

    // 831 obf: bootstrap.kq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._xhb
        wear1?: number;
        // 831 obf: bootstrap._xhd
        wear2?: number;
        // 831 obf: bootstrap._xhf
        wear3?: number;
        // 831 obf: bootstrap._xhh
        head1?: number;
        // 831 obf: bootstrap._xhj
        head2?: number;
        // 831 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 831 obf: bootstrap.kq.<init>
    constructor(arg0?: {
        // 831 obf: bootstrap._xhb
        wear1?: number;
        // 831 obf: bootstrap._xhd
        wear2?: number;
        // 831 obf: bootstrap._xhf
        wear3?: number;
        // 831 obf: bootstrap._xhh
        head1?: number;
        // 831 obf: bootstrap._xhj
        head2?: number;
        // 831 obf: bootstrap.offset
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

    // 831 obf: bootstrap.kq._xhk
    getWear1(): number {
        return this.wear1;
    }

    // 831 obf: bootstrap.kq._xhm
    setWear1(arg0: number): void {
        this.wear1 = arg0;
    }

    // 831 obf: bootstrap.kq._xhn
    getWear2(): number {
        return this.wear2;
    }

    // 831 obf: bootstrap.kq._xho
    setWear2(arg0: number): void {
        this.wear2 = arg0;
    }

    // 831 obf: bootstrap.kq._xhp
    getWear3(): number {
        return this.wear3;
    }

    // 831 obf: bootstrap.kq._xhq
    setWear3(arg0: number): void {
        this.wear3 = arg0;
    }

    // 831 obf: bootstrap.kq._xhs
    getHead1(): number {
        return this.head1;
    }

    // 831 obf: bootstrap.kq._xhu
    setHead1(arg0: number): void {
        this.head1 = arg0;
    }

    // 831 obf: bootstrap.kq._xhv
    getHead2(): number {
        return this.head2;
    }

    // 831 obf: bootstrap.kq._xhw
    setHead2(arg0: number): void {
        this.head2 = arg0;
    }

    // 831 obf: bootstrap.kq._wgp
    getOffset(): Float32Array {
        return this.offset;
    }

    // 831 obf: bootstrap.kq._jun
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

    // 831 obf: bootstrap.kq._bfu
    method_336(arg0: ObjWearModels): boolean {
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
