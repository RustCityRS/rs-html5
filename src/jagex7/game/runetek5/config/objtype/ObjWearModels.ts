// Candidate method: _bep = equals

// 783 obf: bootstrap.bdv
export class ObjWearModels {
    // 783 obf: bootstrap.bdv._vra
    wear1: number;
    // 783 obf: bootstrap.bdv._vrb
    wear2: number;
    // 783 obf: bootstrap.bdv._vrc
    wear3: number;
    // 783 obf: bootstrap.bdv._vre
    head1: number;
    // 783 obf: bootstrap.bdv._vrf
    head2: number;
    // 783 obf: bootstrap.bdv.offset
    readonly offset: Float32Array;

    // 783 obf: bootstrap.bdv.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._vra
        wear1?: number;
        // 783 obf: bootstrap._vrb
        wear2?: number;
        // 783 obf: bootstrap._vrc
        wear3?: number;
        // 783 obf: bootstrap._vre
        head1?: number;
        // 783 obf: bootstrap._vrf
        head2?: number;
        // 783 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 783 obf: bootstrap.bdv.<init>
    constructor(arg0?: {
        // 783 obf: bootstrap._vra
        wear1?: number;
        // 783 obf: bootstrap._vrb
        wear2?: number;
        // 783 obf: bootstrap._vrc
        wear3?: number;
        // 783 obf: bootstrap._vre
        head1?: number;
        // 783 obf: bootstrap._vrf
        head2?: number;
        // 783 obf: bootstrap.offset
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

    // 783 obf: bootstrap.bdv._vrg
    getWear1(): number {
        return this.wear1;
    }

    // 783 obf: bootstrap.bdv._vrh
    method_2446(arg0: number): void {
        this.wear1 = arg0;
    }

    // 783 obf: bootstrap.bdv._vrj
    getWear2(): number {
        return this.wear2;
    }

    // 783 obf: bootstrap.bdv._vrk
    method_2447(arg0: number): void {
        this.wear2 = arg0;
    }

    // 783 obf: bootstrap.bdv._vrm
    getWear3(): number {
        return this.wear3;
    }

    // 783 obf: bootstrap.bdv._vrn
    method_2448(arg0: number): void {
        this.wear3 = arg0;
    }

    // 783 obf: bootstrap.bdv._vrp
    getHead1(): number {
        return this.head1;
    }

    // 783 obf: bootstrap.bdv._vrr
    method_2449(arg0: number): void {
        this.head1 = arg0;
    }

    // 783 obf: bootstrap.bdv._vrs
    getHead2(): number {
        return this.head2;
    }

    // 783 obf: bootstrap.bdv._vru
    method_2450(arg0: number): void {
        this.head2 = arg0;
    }

    // 783 obf: bootstrap.bdv._uus
    getOffset(): Float32Array {
        return this.offset;
    }

    // 783 obf: bootstrap.bdv._jhq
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

    // 783 obf: bootstrap.bdv._bep
    method_1759(arg0: ObjWearModels): boolean {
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
