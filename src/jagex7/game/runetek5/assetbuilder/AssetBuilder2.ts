// 858 bootstrap.su (module 685)
import { ThreadedAssetWorker } from './ThreadedAssetWorker';
import { LocalAssetWorker } from './LocalAssetWorker';
import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';
export class AssetBuilder2 {
    declare js5ResourceProvider: any;
    declare configProvider: any;
    declare threadedWorkerCount: any;
    declare localWorkerCount: any;
    declare member9806: any;
    declare workers: any[];
    declare member9664: any;
    declare member9808: any;
    constructor(js5ResourceProvider, configProvider, threadedWorkerCount, localWorkerCount, c, e) {
        this.js5ResourceProvider = js5ResourceProvider;
        this.configProvider = configProvider;
        this.threadedWorkerCount = threadedWorkerCount;
        this.localWorkerCount = localWorkerCount;
        this.member9806 = c;
        this.workers = new Array(this.threadedWorkerCount + this.localWorkerCount);
        for (var b: any = 0; b < this.threadedWorkerCount; b++) {
            this.workers[b] = new ThreadedAssetWorker(b, this.member9806);
        }
        for (var b: any = this.threadedWorkerCount; b < this.threadedWorkerCount + this.localWorkerCount; b++) {
            this.workers[b] = new LocalAssetWorker(b, this.member9806);
        }
        this.member9664 = e;
        this.member9808 = PriorityList({
            member2734: this.member9664,
            member2733: 2
        });
    }
    member4477(b) {
        return this.member9808.member2737(b);
    }
    member4478(c) {
        const b = this.member9808.add(c, c.getPriority());
        if (!b) {
            c.member4219(AssetJobResult.CANCELLED);
        } else {
            c.member4216();
        }
    }
    service() {
        for (let d = this.member9808.getFirst(); d !== null; d = this.member9808.getNext()) {
            let status = d.getStatus();
            if (status === AssetJobStatus2.member2835) {
                const c = d.runFirst(this.js5ResourceProvider, this.configProvider);
                if (c === null) {
                    continue;
                } else if (c === undefined) {
                    d.member4219(AssetJobResult.member4203);
                    continue;
                } else {
                    d.member4217();
                    status = d.getStatus();
                }
            }
            if (status === AssetJobStatus2.member4205) {
                let b = undefined,
                    g = Number.MAX_VALUE;
                for (var i = 0; i < this.workers.length; i++) {
                    const h = this.workers[i].member9666();
                    if (h < g && h < this.workers[i].member9667()) {
                        b = i;
                        g = h;
                    }
                }
                if (b !== undefined) {
                    this.workers[b].member4478(d);
                }
                continue;
            }
            if (status === AssetJobStatus2.member2836) {
                continue;
            }
            if (status === AssetJobStatus2.FINISHED) {
                d.unlink2();
                continue;
            }
            throw new Error('1181 ' + status);
        }
        for (var i = 0; i < this.workers.length; i++) {
            this.workers[i].service();
        }
    }
}
