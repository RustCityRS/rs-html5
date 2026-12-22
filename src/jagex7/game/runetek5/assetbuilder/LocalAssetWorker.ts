// 858 bootstrap.bif (module 684)
import { AssetWorkerBase } from './AssetWorkerBase';
import { Packet } from '../../../bytepacking/Packet';
import { AssetJobResult } from './AssetJobResult';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
export class LocalAssetWorker extends AssetWorkerBase {
    declare job: any;
    declare member9803: any;
    declare member2189: Packet;
    constructor(c, b) {
        super(c, 1);
        this.job = undefined;
        this.member9803 = undefined;
        this.member2189 = new Packet(10 * 1024 * 1024);
    }
    member4478(job) {
        this.job = job;
        this.member2189.setPos(0);
        this.member9803 = this.job.member4214(this.member2189);
        this.member9668(job);
    }
    service() {
        if (this.job === undefined) {
            return;
        }
        var b = this.member9803.service(this);
        if (b === null) {
            return;
        } else if (b === undefined) {
            this.member9669(this.job, AssetJobResult.member4203);
            this.job = this.member9803 = undefined;
            return;
        } else {
            this.member2189.setPos(0);
            this.member9803.serializeForTransfer(this.member2189);
            const pos = this.member2189.getPos();
            this.member2189.setPos(0);
            var b = this.job.member4215(this.member2189, pos);
            this.member9669(this.job, AssetJobResult.member4202, b);
            this.job = this.member9803 = undefined;
            return;
        }
    }
    member2605(b) {
        return TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(b);
    }
}
