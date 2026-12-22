// 858 bootstrap.xk (module 367)
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { MapConstants } from '../../../../../constants/MapConstants';
export class BuildSingleLocationMain extends AssetJob {
    declare config: any;
    declare member4220: any;
    declare member2366: any;
    declare angle: any;
    declare member2370: any;
    declare member2371: any;
    declare member4221: any;
    constructor(e, config, d, i, angle, b, c) {
        if (e === undefined || config === undefined || d === undefined || i === undefined || angle === undefined) {
            throw new Error('1108 ');
        }
        super(AssetJobType.BUILD_SINGLE_LOCATION, AssetWorkerMessage.BUILD_SINGLE_LOCATION, e);
        this.config = config;
        this.member4220 = d;
        this.member2366 = i;
        this.angle = angle;
        this.member2370 = b;
        this.member2371 = c;
        this.member4221 = null;
    }
    runFirst(d, c) {
        const b = new Array(0);
        const g = this.member2366.serialize(true, b);
        const e = {
            member2366: g,
            angle: this.angle,
            member2242: this.member4220.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE,
            member2243: this.member4220.getLocLength(this.angle) * MapConstants.FINE_PER_TILE,
            hillchange_mode: this.config.getHillChangeMode(),
            hillchange_value: this.config.getHillChangeValue(),
            member2370: this.member2370,
            member2371: this.member2371
        };
        return {
            member2865: e,
            member2866: b
        };
    }
    member2867(b) {
        this.member4221 = b;
    }
    member2868() {
        return this.member4221;
    }
}
