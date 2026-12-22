// 858 bootstrap.bz (module 683)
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
    declare member9793: any;
    declare member9794: Worker;
    declare member9797: AssetTransferBuffer;
    declare member9798: any;
    declare member9799: any;
    declare member9800: boolean;
    constructor(d, c) {
        super(d, c);
        this.member9793 = {};
        this.member9794 = createClientWorker('AssetWorker2');
        this.member9794.postMessage = BrowserRuntime.getPrefixedProperty(this.member9794, 'postMessage');
        var b = this;
        this.member9794.onmessage = function (e) {
            b.member9795(e);
        };
        this.member9794.onerror = function (e) {
            b.member9796(e);
        };
        var b = this;
        this.member9797 = new AssetTransferBuffer(function (e) {
            b.member9794.postMessage(e, [e]);
        });
        this.member9798 = undefined;
        this.member9799 = undefined;
        this.member9800 = false;
    }
    member4478(b) {
        this.member9797.member2588();
        this.member9797.p1(b.member4209());
        this.member9797.member2589(4);
        const d = this.member9797.member2590();
        this.member9797.p2(b.member4210());
        b.serializeForTransfer(this.member9797);
        const c = this.member9797.member2590() - d;
        this.member9797.member2589(-(c + 4));
        this.member9797.p4(c);
        this.member9797.member2589(c);
        this.member9797.member2591();
        this.member9793[b.member4210()] = b;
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
            messageType: AssetWorkerMessage2.member2316,
            member2379: MaterialManager.serialize(),
            textureFloatSupported: TextureManager.isTextureFloatSupported()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.member2319,
            member2380: BillboardManager.serialize()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.member2322,
            member2381: ParticleManager.serialize()
        });
        this.member9794.postMessage({
            messageType: AssetWorkerMessage2.member2323,
            member2382: TextureAtlasSettings.serialize()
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
            } else if (this.member9798 === AssetWorkerMessage2.member2317) {
                var g = this.member9797.g2();
                const c = new Uint16Array(this.member9797.g2());
                for (let b = 0; b < c.length; b++) {
                    c[b] = this.member9797.g2();
                }
                const e = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(c);
                this.member9793[g].member2859(e);
                this.member9797.member2588();
                this.member9797.p1(AssetWorkerMessage2.member2317);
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
                var g = this.member9797.g2();
                if (this.member9793[g].getStatus() === AssetJobStatus2.member2836) {
                    const d = this.member9793[g].member4215(this.member9797, this.member9799 - 2);
                    this.member9669(this.member9793[g], AssetJobResult.member4202, d);
                } else {
                    this.member9797.member2592(this.member9799 - 2);
                    this.member9669(this.member9793[g], AssetJobResult.member4203);
                }
                this.member9793[g] = undefined;
            } else if (this.member9798 === AssetWorkerMessage2.ERROR) {
                var g = this.member9797.g2();
                this.member9669(this.member9793[g], AssetJobResult.member4203);
                this.member9793[g] = undefined;
            } else {
                throw new Error('1717 ' + this.member9798);
            }
            this.member9798 = undefined;
            this.member9799 = undefined;
        }
    }
    member9795(b) {
        this.member9797.member2586(b.data);
    }
    member9796(_arg0?: unknown) {}
}
