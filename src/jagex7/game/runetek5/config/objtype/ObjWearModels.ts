// 858 bootstrap.bhb (module 237)
export class ObjWearModels {
    wear1: number = -1;
    wear2: number = -1;
    wear3: number = -1;
    head1: number = -1;
    head2: number = -1;
    offset: Float32Array = new Float32Array(3);
    constructor(b) {
        if (b !== undefined) {
            if (b.wear1 !== undefined) {
                this.wear1 = b.wear1;
            }
            if (b.wear2 !== undefined) {
                this.wear2 = b.wear2;
            }
            if (b.wear3 !== undefined) {
                this.wear3 = b.wear3;
            }
            if (b.head1 !== undefined) {
                this.head1 = b.head1;
            }
            if (b.head2 !== undefined) {
                this.head2 = b.head2;
            }
            if (b.offset !== undefined) {
                this.offset = b.offset;
            }
        }
    }
    getWear1() {
        return this.wear1;
    }
    setWear1(wear1) {
        this.wear1 = wear1;
    }
    getWear2() {
        return this.wear2;
    }
    setWear2(wear2) {
        this.wear2 = wear2;
    }
    getWear3() {
        return this.wear3;
    }
    setWear3(wear3) {
        this.wear3 = wear3;
    }
    getHead1() {
        return this.head1;
    }
    setHead1(head1) {
        this.head1 = head1;
    }
    getHead2() {
        return this.head2;
    }
    setHead2(head2) {
        this.head2 = head2;
    }
    getOffset() {
        return this.offset;
    }
    clone() {
        return new ObjWearModels({
            wear1: this.wear1,
            wear2: this.wear2,
            wear3: this.wear3,
            head1: this.head1,
            head2: this.head2,
            offset: this.offset
        });
    }
    equals(b) {
        if (this.wear1 !== b.getWear1()) {
            return false;
        }
        if (this.wear2 !== b.getWear2()) {
            return false;
        }
        if (this.wear3 !== b.getWear3()) {
            return false;
        }
        if (this.head1 !== b.getHead1()) {
            return false;
        }
        if (this.head2 !== b.getHead2()) {
            return false;
        }
        const c = b.getOffset();
        if (this.offset[0] !== c[0] || this.offset[1] !== c[1] || this.offset[2] !== c[2]) {
            return false;
        }
        return true;
    }
}
