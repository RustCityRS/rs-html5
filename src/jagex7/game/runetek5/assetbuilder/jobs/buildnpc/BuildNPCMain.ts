// 858 bootstrap.bfa (module 527)
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { Js5Archive } from '../../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
export class BuildNPCMain extends AssetJob {
    declare member7496: any;
    declare member8477: any;
    declare member2597: any[];
    declare member8478: any;
    constructor(d, c, b) {
        if (d === undefined || c === undefined) {
            throw new Error('1168 ');
        }
        super(AssetJobType.BUILD_NPC, AssetWorkerMessage.BUILD_NPC_MODEL, d);
        this.member7496 = c;
        this.member8477 = b;
        this.member2597 = null;
        this.member8478 = null;
    }
    runFirst(resourceProvider, n) {
        let c = this.member7496.getModels$1();
        let h;
        let g;
        let e;
        if (this.member8477 !== undefined) {
            if (this.member8477.getModels$0() !== undefined) {
                c = this.member8477.getModels$0();
            }
            h = this.member8477.member7487();
            g = this.member8477.member7488();
            e = this.member8477.member7489();
        }
        if (c.length < 1) {
            return undefined;
        }
        let m = true;
        for (var k = 0; k < c.length; k++) {
            if (c[k] !== -1) {
                const o = resourceProvider.fileReady(Js5Archive.JS5_MODELS, c[k], 0);
                if (o === undefined) {
                    return undefined;
                }
                if (o === false) {
                    m = false;
                }
            }
        }
        if (!m) {
            return null;
        }
        this.member2597 = new Array();
        for (var k = 0; k < c.length; k++) {
            if (c[k] !== -1) {
                const file = resourceProvider.getFile(Js5Archive.JS5_MODELS, c[k], 0, Js5FetchPriority.member2810);
                this.member2597.push(file.getData());
            }
        }
        let recolD, retexD;
        if (this.member8477 !== undefined) {
            recolD = this.member8477.getRecolD();
            retexD = this.member8477.getRetexD();
        }
        if (recolD === undefined) {
            recolD = this.member7496.getRecolD();
        }
        if (retexD === undefined) {
            retexD = this.member7496.getRetexD();
        }
        const d = {
            member2597: this.member2597,
            member8479: h,
            member8480: g,
            member8481: e,
            recol_s: this.member7496.getRecolS(),
            recol_d: recolD,
            member2601: this.member7496.getRetexS(),
            member2602: retexD,
            resize: this.member7496.getResize(),
            member2165: this.member7496.getAmbient()
        };
        return {
            member2865: d,
            member2866: this.member2597
        };
    }
    member2867(b) {
        this.member8478 = b;
    }
    member2868() {
        return this.member8478;
    }
}
