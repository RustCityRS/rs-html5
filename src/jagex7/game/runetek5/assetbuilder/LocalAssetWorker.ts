// 858 bootstrap.bif (module 684)
import type { AssetJob2, AssetTask } from './AssetJob2';
import { AssetWorkerBase } from './AssetWorkerBase';
import { Packet } from '../../../bytepacking/Packet';
import { AssetJobResult } from './AssetJobResult';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';

export class LocalAssetWorker extends AssetWorkerBase {
    job?: AssetJob2;
    member9803?: AssetTask;

    readonly member2189: Packet;

    constructor(workerId: number, _capacity: number) {
        super(workerId, 1);
        this.member2189 = new Packet(10 * 1024 * 1024);
    }

    member4478(job: AssetJob2) {
        this.job = job;
        this.member2189.setPos(0);
        this.member9803 = this.job.member4214(this.member2189);
        this.member9668(job);
    }

    service() {
        if (this.job === undefined) {
            return;
        }
        const status = this.member9803.service(this);
        if (status === null) {
            return;
        } else if (status === undefined) {
            this.member9669(this.job, AssetJobResult.member4203);
            this.job = this.member9803 = undefined;
            return;
        } else {
            this.member2189.setPos(0);
            this.member9803.serializeForTransfer(this.member2189);
            const pos = this.member2189.getPos();
            this.member2189.setPos(0);
            const result = this.job.member4215(this.member2189, pos);
            this.member9669(this.job, AssetJobResult.member4202, result);
            this.job = this.member9803 = undefined;
            return;
        }
    }

    member2605(b: ArrayLike<number>) {
        return TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(b);
    }
}
