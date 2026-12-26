// Candidate method: _bek = equals

// 789 obf: bootstrap.bfz
export class ObjWearModels {
    // 789 obf: bootstrap.bfz._wer
    wear1: number;
    // 789 obf: bootstrap.bfz._wes
    wear2: number;
    // 789 obf: bootstrap.bfz._wet
    wear3: number;
    // 789 obf: bootstrap.bfz._weu
    head1: number;
    // 789 obf: bootstrap.bfz._wev
    head2: number;
    // 789 obf: bootstrap.bfz.offset
    readonly offset: Float32Array;

    // 789 obf: bootstrap.bfz.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._wer
        wear1?: number;
        // 789 obf: bootstrap._wes
        wear2?: number;
        // 789 obf: bootstrap._wet
        wear3?: number;
        // 789 obf: bootstrap._weu
        head1?: number;
        // 789 obf: bootstrap._wev
        head2?: number;
        // 789 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 789 obf: bootstrap.bfz.<init>
    constructor(arg0?: {
        // 789 obf: bootstrap._wer
        wear1?: number;
        // 789 obf: bootstrap._wes
        wear2?: number;
        // 789 obf: bootstrap._wet
        wear3?: number;
        // 789 obf: bootstrap._weu
        head1?: number;
        // 789 obf: bootstrap._wev
        head2?: number;
        // 789 obf: bootstrap.offset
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

    // 789 obf: bootstrap.bfz._wex
    getWear1(): number {
        return this.wear1;
    }

    // 789 obf: bootstrap.bfz._wez
    method_1582(arg0: number): void {
        this.wear1 = arg0;
    }

    // 789 obf: bootstrap.bfz._wfb
    getWear2(): number {
        return this.wear2;
    }

    // 789 obf: bootstrap.bfz._wfc
    method_1583(arg0: number): void {
        this.wear2 = arg0;
    }

    // 789 obf: bootstrap.bfz._wfd
    getWear3(): number {
        return this.wear3;
    }

    // 789 obf: bootstrap.bfz._wfe
    method_1584(arg0: number): void {
        this.wear3 = arg0;
    }

    // 789 obf: bootstrap.bfz._wfg
    getHead1(): number {
        return this.head1;
    }

    // 789 obf: bootstrap.bfz._wfi
    method_1585(arg0: number): void {
        this.head1 = arg0;
    }

    // 789 obf: bootstrap.bfz._wfk
    getHead2(): number {
        return this.head2;
    }

    // 789 obf: bootstrap.bfz._wfl
    method_1586(arg0: number): void {
        this.head2 = arg0;
    }

    // 789 obf: bootstrap.bfz._vhf
    getOffset(): Float32Array {
        return this.offset;
    }

    // 789 obf: bootstrap.bfz._jkb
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

    // 789 obf: bootstrap.bfz._bek
    method_41(arg0: ObjWearModels): boolean {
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
