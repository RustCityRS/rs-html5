// 858 bootstrap.boc (module 289)
export class PointLightList {
    declare list: any[];
    declare count: number;
    constructor(c, b?: any) {
        if (c === undefined) {
            this.list = new Array(b);
            this.count = 0;
        } else {
            this.list = c;
            this.count = c.length;
        }
    }
    getRecents() {
        return this.list;
    }
    member989() {
        return this.count;
    }
    member3617(b) {
        this.count = b;
    }
    member3618(b) {
        this.list[this.count++] = b;
    }
    member3619() {
        this.count = 0;
    }
}
