// 858 bootstrap.bz (module 683)
import type { AssetJob2 } from './AssetJob2';
import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import { AssetWorkerBase } from './AssetWorkerBase';
import { createClientWorker } from '../../../../host/ClientWorker';
import { AssetTransferBuffer } from './AssetTransferBuffer';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { AssetWorkerMessage2 } from './AssetWorkerMessage2';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { AssetJobStatus2 } from './AssetJobStatus2';
import { AssetJobResult } from './AssetJobResult';

export class ThreadedAssetWorker extends AssetWorkerBase {
    readonly member9793: Record<number, AssetJob2 | undefined> = {};
    readonly member9794: Worker;
    readonly member9797: AssetTransferBuffer;

    member9798: number | undefined;
    member9799: number | undefined;
    member9800: boolean;

    constructor(workerId: number, capacity: number) {
        super(workerId, capacity);
        this.member9794 = createClientWorker('AssetWorker2');
        this.member9794.postMessage = BrowserRuntime.getPrefixedProperty(this.member9794, 'postMessage');
        this.member9794.onmessage = (event) => this.member9795(event);
        this.member9794.onerror = (event) => this.member9796(event);
        this.member9797 = new AssetTransferBuffer((data: ArrayBuffer) => this.member9794.postMessage(data, [data]));
        this.member9798 = undefined;
        this.member9799 = undefined;
        this.member9800 = false;
    }

    member4478(b: AssetJob2) {
        this.member9797.member2588();
        this.member9797.p1(b.getMessageType());
        this.member9797.member2589(4);
        const d = this.member9797.member2590();
        this.member9797.p2(b.getAssetJobID());
        b.serializeForTransfer(this.member9797);
        const c = this.member9797.member2590() - d;
        this.member9797.member2589(-(c + 4));
        this.member9797.p4(c);
        this.member9797.member2589(c);
        this.member9797.member2591();
        this.member9793[b.getAssetJobID()] = b;
        this.member9668(b);
    }

    service() {
        if (!this.member9800) {
            this.member9801();
            if (!this.member9800) {
                return;
            }
        }
        this.member9802();
        this.member9797.service();
        this.member9797.member2583();
    }

    member9801() {
        if (
            !MaterialManager.hasMaterials() ||
            !BillboardManager.member1900() ||
            !ParticleManager.member2055() ||
            !TextureAtlasSettings.isConfigured()
        ) {
            return;
        }
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.MATERIALS,
            materials: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.isTextureFloatSupported()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.BILLBOARDS,
            billboards: BillboardManager.serialize()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.PARTICLES,
            particles: ParticleManager.serialize()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.TEXTURE_ATLAS_SETTINGS,
            textureAtlasSettings: TextureAtlasSettings.serialize()
        });
        this.member9800 = true;
    }

    member9802() {
        while (true) {
            if (this.member9798 === undefined) {
                if (!this.member9797.member2587(5)) {
                    break;
                }
                this.member9798 = this.member9797.g1();
                this.member9799 = this.member9797.g4();
            }
            if (!this.member9797.member2587(this.member9799)) {
                break;
            }
            if (this.member9798 === AssetWorkerMessage2.LOG) {
                console.log('%c' + this.member9797.gjstr(), 'color:#bada55');
            } else if (this.member9798 === AssetWorkerMessage2.TEXTURE_ATLASES) {
                const g = this.member9797.g2();
                const c = new Uint16Array(this.member9797.g2());
                for (let b = 0; b < c.length; b++) {
                    c[b] = this.member9797.g2();
                }
                const e = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(c);
                this.member9793[g].addResource(e);
                this.member9797.member2588();
                this.member9797.p1(AssetWorkerMessage2.TEXTURE_ATLASES);
                this.member9797.member2589(4);
                const i = this.member9797.member2590();
                this.member9797.p2(g);
                e.serializeToPacket(this.member9797, true, true);
                const h = this.member9797.member2590() - i;
                this.member9797.member2589(-(h + 4));
                this.member9797.p4(h);
                this.member9797.member2589(h);
                this.member9797.member2591();
            } else if (this.member9798 === AssetWorkerMessage2.COMPLETE) {
                const g = this.member9797.g2();
                if (this.member9793[g].getStatus() === AssetJobStatus2.RUNNING) {
                    const d = this.member9793[g].member4215(this.member9797, this.member9799 - 2);
                    this.member9669(this.member9793[g], AssetJobResult.member4202, d);
                } else {
                    this.member9797.member2592(this.member9799 - 2);
                    this.member9669(this.member9793[g], AssetJobResult.member4203);
                }
                this.member9793[g] = undefined;
            } else if (this.member9798 === AssetWorkerMessage2.ERROR) {
                const g = this.member9797.g2();
                this.member9669(this.member9793[g], AssetJobResult.member4203);
                this.member9793[g] = undefined;
            } else {
                throw new Error('1717 ' + this.member9798);
            }
            this.member9798 = undefined;
            this.member9799 = undefined;
        }
    }

    member9795(b: MessageEvent<ArrayBuffer>) {
        this.member9797.member2586(b.data);
    }

    member9796(_event: ErrorEvent) {}
}
