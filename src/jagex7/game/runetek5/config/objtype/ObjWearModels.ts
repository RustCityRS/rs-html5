// 858 obf: bootstrap.bhb
export class ObjWearModels {
    // 858 obf: bootstrap.bhb._xkk
    wear1: number;
    // 858 obf: bootstrap.bhb._xkl
    wear2: number;
    // 858 obf: bootstrap.bhb._xkn
    wear3: number;
    // 858 obf: bootstrap.bhb._xkp
    head1: number;
    // 858 obf: bootstrap.bhb._xkq
    head2: number;
    // 858 obf: bootstrap.bhb.offset
    readonly offset: Float32Array;

    // 858 obf: bootstrap.bhb.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._xkk
        wear1?: number;
        // 858 obf: bootstrap._xkl
        wear2?: number;
        // 858 obf: bootstrap._xkn
        wear3?: number;
        // 858 obf: bootstrap._xkp
        head1?: number;
        // 858 obf: bootstrap._xkq
        head2?: number;
        // 858 obf: bootstrap.offset
        offset?: Float32Array;
    });
    // 858 obf: bootstrap.bhb.<init>
    constructor(arg0?: {
        // 858 obf: bootstrap._xkk
        wear1?: number;
        // 858 obf: bootstrap._xkl
        wear2?: number;
        // 858 obf: bootstrap._xkn
        wear3?: number;
        // 858 obf: bootstrap._xkp
        head1?: number;
        // 858 obf: bootstrap._xkq
        head2?: number;
        // 858 obf: bootstrap.offset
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

    // 858 obf: bootstrap.bhb._xkr
    getWear1(): number {
        return this.wear1;
    }

    // 858 obf: bootstrap.bhb._xkt
    setWear1(arg0: number): void {
        this.wear1 = arg0;
    }

    // 858 obf: bootstrap.bhb._xku
    getWear2(): number {
        return this.wear2;
    }

    // 858 obf: bootstrap.bhb._xkv
    setWear2(arg0: number): void {
        this.wear2 = arg0;
    }

    // 858 obf: bootstrap.bhb._xkx
    getWear3(): number {
        return this.wear3;
    }

    // 858 obf: bootstrap.bhb._xky
    setWear3(arg0: number): void {
        this.wear3 = arg0;
    }

    // 858 obf: bootstrap.bhb._xkz
    getHead1(): number {
        return this.head1;
    }

    // 858 obf: bootstrap.bhb._xla
    setHead1(arg0: number): void {
        this.head1 = arg0;
    }

    // 858 obf: bootstrap.bhb._xlb
    getHead2(): number {
        return this.head2;
    }

    // 858 obf: bootstrap.bhb._xld
    setHead2(arg0: number): void {
        this.head2 = arg0;
    }

    // 858 obf: bootstrap.bhb._wjd
    getOffset(): Float32Array {
        return this.offset;
    }

    // 858 obf: bootstrap.bhb._jso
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

    // 858 obf: bootstrap.bhb._bfn
    equals(arg0: ObjWearModels): boolean {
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
