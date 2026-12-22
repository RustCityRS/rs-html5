// 858 bootstrap.bdl (module 476)
export class AnimationDependencies {
    member7779: any[] = new Array();
    constructor(b?: any) {}
    member4273(b) {
        this.member7779.push(b);
    }
    member4268(c) {
        for (let b = 0; b < this.member7779.length; b++) {
            if (this.member7779[b] === c) {
                this.member7779.splice(b, 1);
                return;
            }
        }
    }
    member4265(c) {
        for (let b = 0; b < this.member7779.length; b++) {
            if (!this.member7779[b].member4266()) {
                return false;
            }
        }
        return true;
    }
}
