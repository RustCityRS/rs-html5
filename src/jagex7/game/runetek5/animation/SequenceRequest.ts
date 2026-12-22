// 858 bootstrap.bfg (module 368)
export class SequenceRequest {
    member4224: any = undefined;
    member2895: any = undefined;
    member4225: boolean = true;
    constructor(c, b) {
        if (c !== undefined) {
            this.member4224 = c;
            this.member2895 = b;
        } else {
            throw new Error('901 ');
        }
    }
    member4226() {
        return this.member4224;
    }
    member2894() {
        if (this.member4225) {
            return this.member2895;
        } else {
            return undefined;
        }
    }
    member4227(b) {
        this.member2895 = b;
    }
    member4228(b) {
        this.member4225 = b;
    }
}
