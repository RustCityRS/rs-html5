// 858 bootstrap.bdl (module 476)
import type { AnimationWrapper } from '../../animation/AnimationWrapper';

export class AnimationDependencies {
    readonly member7779: AnimationWrapper[] = new Array();

    member4273(b: AnimationWrapper) {
        this.member7779.push(b);
    }

    member4268(c: AnimationWrapper) {
        for (let b = 0; b < this.member7779.length; b++) {
            if (this.member7779[b] === c) {
                this.member7779.splice(b, 1);
                return;
            }
        }
    }

    member4265(c: AnimationWrapper) {
        for (let b = 0; b < this.member7779.length; b++) {
            if (!this.member7779[b].member4266()) {
                return false;
            }
        }
        return true;
    }
}
