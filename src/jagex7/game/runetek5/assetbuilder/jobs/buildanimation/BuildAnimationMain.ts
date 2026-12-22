// 858 bootstrap.blz (module 234)
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
export class BuildAnimationMain extends AssetJob {
    declare member2234: any;
    declare member2861: any;
    declare member2235: any;
    declare member2862: any;
    declare member2236: any;
    declare loop: any;
    declare member2863: any;
    constructor(h, e, b, g, d, c, loop) {
        if (
            h === undefined ||
            e === undefined ||
            b === undefined ||
            g === undefined ||
            d === undefined ||
            c === undefined ||
            loop === undefined
        ) {
            throw new Error('1137 ');
        }
        super(AssetJobType.BUILD_ANIMATION, AssetWorkerMessage.BUILD_ANIMATION, h);
        this.member2234 = e;
        this.member2861 = b;
        this.member2235 = g;
        this.member2862 = d;
        this.member2236 = c;
        this.loop = loop;
        this.member2863 = null;
    }
    runFirst(c, b) {
        const d = {
            member2234: this.member2234,
            member2235: this.member2235,
            member2236: this.member2236,
            loop: this.loop
        };
        return {
            member2865: d,
            member2866: this.member2861.concat(this.member2862)
        };
    }
    member2867(b) {
        this.member2863 = b;
    }
    member2868() {
        return this.member2863;
    }
}
