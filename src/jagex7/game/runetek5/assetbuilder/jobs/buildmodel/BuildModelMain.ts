// 858 bootstrap.xe (module 723)
import { AssetJob2 } from '../../AssetJob2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { Js5Archive } from '../../../config/Js5Archive';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { BuildModelWorker } from './BuildModelWorker';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { Model } from '../../../../../graphics/runetek5/model/Model';
export class BuildModelMain extends AssetJob2 {
    declare config: any;
    declare shape: any;
    declare angle: any;
    declare member2515: any;
    declare member8477: any;
    declare member2596: any;
    declare member2597: any[];
    constructor(d, config, shape, angle, g, c, b) {
        if (d === undefined || config === undefined || shape === undefined || angle === undefined || g === undefined || b === undefined) {
            throw new Error('1778 ');
        }
        super(WorkerJobType2.member2568, AssetWorkerMessage2.member2568, d);
        this.config = config;
        this.shape = shape;
        this.angle = angle;
        this.member2515 = g;
        this.member8477 = c;
        this.member2596 = b;
        this.member2597 = null;
    }
    runFirst(resourceProvider, m, e) {
        if (this.member2597 === null) {
            let j = -1;
            const modelShapes = this.config.getModelShapes();
            for (let g = 0; g < modelShapes.length; g++) {
                if (modelShapes[g] === this.shape) {
                    j = g;
                    break;
                }
            }
            if (j === -1) {
                return undefined;
            }
            const h = this.config.getModels$0();
            var d;
            if (this.member8477 !== undefined) {
                d = this.member8477.getModels$0();
            }
            if (d === undefined) {
                d = h[j];
            }
            let k = true;
            for (var i = 0; i < d.length; i++) {
                if (d[i] !== -1) {
                    const n = resourceProvider.fileReady(Js5Archive.JS5_MODELS, d[i], 0);
                    if (n === undefined) {
                        return undefined;
                    }
                    if (n === false) {
                        k = false;
                    }
                }
            }
            if (!k) {
                return null;
            }
            this.member2597 = new Array();
            for (var i = 0; i < d.length; i++) {
                if (d[i] !== -1) {
                    const file = resourceProvider.getFile(Js5Archive.JS5_MODELS, d[i], 0, Js5FetchPriority.member841);
                    if (file !== null) {
                        this.member2597.push(file.getData());
                    }
                }
            }
            if (this.member2597.length < 1) {
                return undefined;
            }
        }
        return true;
    }
    serializeForTransfer(packet) {
        let recolD, retexD;
        if (this.member8477 !== undefined) {
            recolD = this.member8477.getRecolD();
            retexD = this.member8477.getRetexD();
        }
        if (recolD === undefined) {
            recolD = this.config.getRecolD();
        }
        if (retexD === undefined) {
            retexD = this.config.getRetexD();
        }
        packet.p1(this.member2596 ? 1 : 0);
        packet.p1(this.config.getMirror() || this.member2515 ? 1 : 0);
        const recolS = this.config.getRecolS();
        if (recolS !== null) {
            packet.p1(recolS.length);
            for (var b = 0; b < recolS.length; b++) {
                packet.p2(recolS[b]);
            }
        } else {
            packet.p1(0);
        }
        if (recolD !== null) {
            packet.p1(recolD.length);
            for (var b = 0; b < recolD.length; b++) {
                packet.p2(recolD[b]);
            }
        } else {
            packet.p1(0);
        }
        const retexS = this.config.getRetexS();
        if (retexS !== null) {
            packet.p1(retexS.length);
            for (var b = 0; b < retexS.length; b++) {
                packet.p2(retexS[b]);
            }
        } else {
            packet.p1(0);
        }
        if (retexD !== null) {
            packet.p1(retexD.length);
            for (var b = 0; b < retexD.length; b++) {
                packet.p2(retexD[b]);
            }
        } else {
            packet.p1(0);
        }
        const resize = this.config.getResize();
        if (resize !== null) {
            packet.p1(1);
            if ((this.angle & 1) === 0) {
                packet.p2(resize[0]);
                packet.p2(resize[1]);
                packet.p2(resize[2]);
            } else {
                packet.p2(resize[2]);
                packet.p2(resize[1]);
                packet.p2(resize[0]);
            }
        } else {
            packet.p1(0);
        }
        packet.p2(this.config.getAmbient());
        packet.p1(this.member2597.length);
        for (var b = 0; b < this.member2597.length; b++) {
            packet.p4(this.member2597[b].byteLength);
            packet.pArrayBuffer(this.member2597[b], 0, this.member2597[b].byteLength);
        }
    }
    member4214(b) {
        this.serializeForTransfer(b);
        b.setPos(0);
        return new BuildModelWorker(b);
    }
    member4215(packet) {
        const d: { member2375: ModelRT7; member2603?: Model } = {
            member2375: new ModelRT7(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, packet)
        };
        const b = packet.g1() === 1;
        if (b) {
            d.member2603 = new Model(undefined, undefined, undefined, packet);
        }
        return d;
    }
}
