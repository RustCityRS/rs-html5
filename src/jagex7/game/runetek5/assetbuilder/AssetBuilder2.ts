// 858 bootstrap.su (module 685)
import type { AssetJob2 } from './AssetJob2';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { ThreadedAssetWorker } from './ThreadedAssetWorker';
import { LocalAssetWorker } from './LocalAssetWorker';
import { PriorityList } from '../../../datastructure/PriorityList';
import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

export class AssetBuilder2 {
    readonly js5ResourceProvider: typeof Js5ResourceProvider;
    readonly configProvider: typeof ConfigProvider;
    readonly threadedWorkerCount: number;
    readonly localWorkerCount: number;
    readonly workerCapacity: number;
    readonly workers: (ThreadedAssetWorker | LocalAssetWorker)[];
    readonly queueCapacity: number;
    readonly pendingJobs: PriorityList<AssetJob2>;

    constructor(
        js5ResourceProvider: typeof Js5ResourceProvider,
        configProvider: typeof ConfigProvider,
        threadedWorkerCount: number,
        localWorkerCount: number,
        workerCapacity: number,
        queueCapacity: number
    ) {
        this.js5ResourceProvider = js5ResourceProvider;
        this.configProvider = configProvider;
        this.threadedWorkerCount = threadedWorkerCount;
        this.localWorkerCount = localWorkerCount;
        this.workerCapacity = workerCapacity;
        this.workers = new Array(this.threadedWorkerCount + this.localWorkerCount);
        for (let b = 0; b < this.threadedWorkerCount; b++) {
            this.workers[b] = new ThreadedAssetWorker(b, this.workerCapacity);
        }
        for (let b = this.threadedWorkerCount; b < this.threadedWorkerCount + this.localWorkerCount; b++) {
            this.workers[b] = new LocalAssetWorker(b, this.workerCapacity);
        }
        this.queueCapacity = queueCapacity;
        this.pendingJobs = new PriorityList<AssetJob2>({
            capacity: this.queueCapacity,
            link: 2
        });
    }

    canAddJob(priority: number) {
        return this.pendingJobs.canAdd(priority);
    }

    addJob(job: AssetJob2) {
        const b = this.pendingJobs.add(job, job.getPriority());
        if (!b) {
            job.member4219(AssetJobResult.CANCELLED);
        } else {
            job.member4216();
        }
    }

    service() {
        for (let d = this.pendingJobs.getFirst(); d !== null; d = this.pendingJobs.getNext()) {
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
                for (let i = 0; i < this.workers.length; i++) {
                    const h = this.workers[i].getActiveJobCount();
                    if (h < g && h < this.workers[i].getCapacity()) {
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
                d.unlink2!();
                continue;
            }
            throw new Error('1181 ' + status);
        }
        for (let i = 0; i < this.workers.length; i++) {
            this.workers[i].service();
        }
    }
}
