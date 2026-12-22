// 858 bootstrap.beq (module 657)
export class AssetWorkerBase {
    declare member2378: any;
    declare member9664: number;
    declare member9665: any;
    constructor(c, b) {
        this.member2378 = c;
        this.member9664 = 0;
        this.member9665 = b;
    }
    member9666() {
        return this.member9664;
    }
    member9667() {
        return this.member9665;
    }
    member9668(b) {
        this.member9664++;
        b.member4218();
    }
    member9669(d, c, b?: any) {
        this.member9664--;
        d.member4219(c, b);
    }
    service() {
        throw new Error('991 ');
    }
    member2605(message: unknown) {
        throw new Error('992 ');
    }
}
