// Candidate method: _bfd = equals

// 822 obf: bootstrap.baj
export class ObjWearModels {
    // 822 obf: bootstrap.baj._wwm
    wear1: number;
    // 822 obf: bootstrap.baj._wwn
    wear2: number;
    // 822 obf: bootstrap.baj._wwo
    wear3: number;
    // 822 obf: bootstrap.baj._wwp
    head1: number;
    // 822 obf: bootstrap.baj._wwr
    head2: number;
    // 822 obf: bootstrap.baj.offset
    readonly offset: Float32Array;

    // 822 obf: bootstrap.baj.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._wwm
        wear1?: number;
        // 822 obf: bootstrap._wwn
        wear2?: number;
        // 822 obf: bootstrap._wwo
        wear3?: number;
        // 822 obf: bootstrap._wwp
        head1?: number;
        // 822 obf: bootstrap._wwr
        head2?: number;
        // 822 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 822 obf: bootstrap.baj.<init>
    constructor(arg0?: {
        // 822 obf: bootstrap._wwm
        wear1?: number;
        // 822 obf: bootstrap._wwn
        wear2?: number;
        // 822 obf: bootstrap._wwo
        wear3?: number;
        // 822 obf: bootstrap._wwp
        head1?: number;
        // 822 obf: bootstrap._wwr
        head2?: number;
        // 822 obf: bootstrap.offset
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

    // 822 obf: bootstrap.baj._wws
    getWear1(): number {
        return this.wear1;
    }

    // 822 obf: bootstrap.baj._wwt
    setWear1(arg0: number): void {
        this.wear1 = arg0;
    }

    // 822 obf: bootstrap.baj._wwu
    getWear2(): number {
        return this.wear2;
    }

    // 822 obf: bootstrap.baj._wwv
    setWear2(arg0: number): void {
        this.wear2 = arg0;
    }

    // 822 obf: bootstrap.baj._wwx
    getWear3(): number {
        return this.wear3;
    }

    // 822 obf: bootstrap.baj._wwz
    setWear3(arg0: number): void {
        this.wear3 = arg0;
    }

    // 822 obf: bootstrap.baj._wxa
    getHead1(): number {
        return this.head1;
    }

    // 822 obf: bootstrap.baj._wxc
    setHead1(arg0: number): void {
        this.head1 = arg0;
    }

    // 822 obf: bootstrap.baj._wxd
    getHead2(): number {
        return this.head2;
    }

    // 822 obf: bootstrap.baj._wxf
    setHead2(arg0: number): void {
        this.head2 = arg0;
    }

    // 822 obf: bootstrap.baj._vwm
    getOffset(): Float32Array {
        return this.offset;
    }

    // 822 obf: bootstrap.baj._jou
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

    // 822 obf: bootstrap.baj._bfd
    method_1124(arg0: ObjWearModels): boolean {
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
