// Candidate method: _bez = equals

// 780 obf: bootstrap.boq
export class ObjWearModels {
    // 780 obf: bootstrap.boq._vpz
    wear1: number;
    // 780 obf: bootstrap.boq._vqa
    wear2: number;
    // 780 obf: bootstrap.boq._vqc
    wear3: number;
    // 780 obf: bootstrap.boq._vqd
    head1: number;
    // 780 obf: bootstrap.boq._vqf
    head2: number;
    // 780 obf: bootstrap.boq.offset
    readonly offset: Float32Array;

    // 780 obf: bootstrap.boq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._vpz
        wear1?: number;
        // 780 obf: bootstrap._vqa
        wear2?: number;
        // 780 obf: bootstrap._vqc
        wear3?: number;
        // 780 obf: bootstrap._vqd
        head1?: number;
        // 780 obf: bootstrap._vqf
        head2?: number;
        // 780 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 780 obf: bootstrap.boq.<init>
    constructor(arg0?: {
        // 780 obf: bootstrap._vpz
        wear1?: number;
        // 780 obf: bootstrap._vqa
        wear2?: number;
        // 780 obf: bootstrap._vqc
        wear3?: number;
        // 780 obf: bootstrap._vqd
        head1?: number;
        // 780 obf: bootstrap._vqf
        head2?: number;
        // 780 obf: bootstrap.offset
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

    // 780 obf: bootstrap.boq._vqh
    getWear1(): number {
        return this.wear1;
    }

    // 780 obf: bootstrap.boq._vqi
    method_1995(arg0: number): void {
        this.wear1 = arg0;
    }

    // 780 obf: bootstrap.boq._vqj
    getWear2(): number {
        return this.wear2;
    }

    // 780 obf: bootstrap.boq._vqk
    method_1996(arg0: number): void {
        this.wear2 = arg0;
    }

    // 780 obf: bootstrap.boq._vql
    getWear3(): number {
        return this.wear3;
    }

    // 780 obf: bootstrap.boq._vqm
    method_1997(arg0: number): void {
        this.wear3 = arg0;
    }

    // 780 obf: bootstrap.boq._vqo
    getHead1(): number {
        return this.head1;
    }

    // 780 obf: bootstrap.boq._vqq
    method_1998(arg0: number): void {
        this.head1 = arg0;
    }

    // 780 obf: bootstrap.boq._vqs
    getHead2(): number {
        return this.head2;
    }

    // 780 obf: bootstrap.boq._vqu
    method_1999(arg0: number): void {
        this.head2 = arg0;
    }

    // 780 obf: bootstrap.boq._utr
    getOffset(): Float32Array {
        return this.offset;
    }

    // 780 obf: bootstrap.boq._jib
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

    // 780 obf: bootstrap.boq._bez
    method_779(arg0: ObjWearModels): boolean {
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
