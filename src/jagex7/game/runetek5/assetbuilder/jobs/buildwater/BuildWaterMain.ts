// 858 bootstrap.bjx (module 386)
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
export class BuildWaterMain extends AssetJob {
    declare squareX: any;
    declare squareZ: any;
    declare requestedLod: any;
    declare member1566: any;
    declare tileHeights: any;
    declare member2376: any;
    declare member4511: any;
    constructor(e, squareX, squareZ, requestedLod, h, tileHeights, i) {
        if (
            e === undefined ||
            squareX === undefined ||
            squareZ === undefined ||
            requestedLod === undefined ||
            h === undefined ||
            tileHeights === undefined ||
            i === undefined
        ) {
            throw new Error('1055 ');
        }
        super(AssetJobType.BUILD_WATER, AssetWorkerMessage.BUILD_WATER, e);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.requestedLod = requestedLod;
        this.member1566 = h;
        this.tileHeights = tileHeights;
        this.member2376 = i;
        this.member4511 = null;
    }
    runFirst(d, c) {
        const e = {
            requestedLod: this.requestedLod,
            member1566: this.member1566,
            tileHeights: this.tileHeights,
            member2376: this.member2376
        };
        const b = [];
        return {
            member2865: e,
            member2866: b
        };
    }
    member2867(b) {
        this.member4511 = b;
    }
    member2868() {
        return this.member4511;
    }
}
