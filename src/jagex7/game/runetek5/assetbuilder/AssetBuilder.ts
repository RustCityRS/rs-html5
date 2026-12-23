// 858 bootstrap.pw (module 787)
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { AssetJob } from './AssetJob';
import { PriorityList } from '../../../datastructure/PriorityList';
import { IndexedList } from '../../../datastructure/IndexedList';
import {
    AssetWorkerMessage,
    type AtlasReply,
    type ConfigRequest,
    type TerrainMaterial,
    type AssetResult,
    type AssetWorkerReply
} from './AssetWorkerMessage';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { AssetJobStatus } from './AssetJobStatus';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { createClientWorker } from '../../../../host/ClientWorker';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';

interface PreparedJob {
    request: object;
    requestTransfers?: ArrayBuffer[];
}
interface QueuedJob extends AssetJob {
    member10398?: PreparedJob;
    runFirst(provider: typeof Js5ResourceProvider, configs: typeof ConfigProvider): PreparedJob | null | undefined;
    acceptResult(result: AssetResult): void;
}
interface BuilderWorker extends Worker {
    webkitPostMessage?: typeof Worker.prototype.postMessage;
    activity?: number;
    member2385?: number;
    member10396?: (QueuedJob | undefined)[];
    member10397?: number;
}

export class AssetBuilder {
    static init(S: typeof Js5ResourceProvider, R: typeof ConfigProvider, Q?: number, P?: number) {
        L = S;
        B = R;
        if (Q !== undefined) {
            v = Q;
        }
        if (P !== undefined) {
            k = P;
        }
        J();
    }

    static service() {
        if (i !== undefined) {
            throw new Error(i);
        }
        if (!t && MaterialManager.hasMaterials()) {
            const U = MaterialManager.serialize();
            for (let X = 0; X < v; X++) {
                r[AssetWorkerMessage.MATERIALS]++;
                O[X].postMessage([
                    {
                        messageType: AssetWorkerMessage.MATERIALS,
                        materials: U,
                        textureFloatSupported: TextureManager.isTextureFloatSupported()
                    }
                ]);
            }
            t = true;
        }
        if (!d && BillboardManager.member1900()) {
            const S = BillboardManager.serialize();
            for (let X = 0; X < v; X++) {
                r[AssetWorkerMessage.BILLBOARDS]++;
                O[X].postMessage([
                    {
                        messageType: AssetWorkerMessage.BILLBOARDS,
                        billboards: S
                    }
                ]);
            }
            d = true;
        }
        if (!q && ParticleManager.member2055()) {
            const R = ParticleManager.serialize();
            for (let X = 0; X < v; X++) {
                r[AssetWorkerMessage.PARTICLES]++;
                O[X].postMessage([
                    {
                        messageType: AssetWorkerMessage.PARTICLES,
                        particles: R
                    }
                ]);
            }
            q = true;
        }
        if (!C && TextureAtlasSettings.isConfigured()) {
            const P = TextureAtlasSettings.serialize();
            for (let X = 0; X < v; X++) {
                r[AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS]++;
                O[X].postMessage([
                    {
                        messageType: AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS,
                        textureAtlasSettings: P
                    }
                ]);
            }
            C = true;
        }
        if (!t || !d || !q || !C) {
            return;
        }
        while (!z && I.getSize() < g && pendingJobs.getLength() > 0) {
            const V = pendingJobs.getFirst()!;
            V.unlink2!();
            if (V.getStatus() === AssetJobStatus.CANCELLED) {
                V.setStatus(AssetJobStatus.FINISHED);
                continue;
            }
            I.member2038(V);
            V.setStatus(AssetJobStatus.member2835);
        }
        for (let Q = I.getFirst(); Q !== undefined; Q = I.getNext()) {
            if (G(Q)) {
                I.remove();
            }
        }
        j();
        for (let T = u.getFirst(); T !== undefined; T = u.getNext()) {
            if (a(T)) {
                u.remove();
            }
        }
        if (x % 10 === 0 && elementById !== null) {
            elementById.textContent = 'Queue: ' + pendingJobs.getLength() + '/' + I.getSize();
            for (let X = 0; X < v; X++) {
                let W = 'Idle';
                if (O[X].member10397 !== 0) {
                    W = 'In progress: ' + O[X].member10397;
                }
                if (c[X].member2385 !== null) {
                    c[X].member2385.textContent = String(O[X].member2385);
                    c[X].active.textContent = O[X].activity + '%';
                    c[X].activity.textContent = W;
                }
            }
        }
        if (z && I.getSize() === 0) {
            J();
        }
        x++;
    }

    static member2913(P: QueuedJob) {
        if (z) {
            return pendingJobs.add(P, P.getPriority());
        }
        P.setStatus(AssetJobStatus.member2835);
        if (!G(P)) {
            I.member2038(P);
        }
        return true;
    }

    static member9666() {
        return pendingJobs.getLength() + I.getSize();
    }

    static member10399() {
        z = true;
    }

    static member3980() {
        for (let P = 0; P < v; P++) {
            r[AssetWorkerMessage.COLLECT_GARBAGE]++;
            O[P].postMessage([
                {
                    messageType: AssetWorkerMessage.COLLECT_GARBAGE
                }
            ]);
        }
    }

    static member3981() {
        for (let P = 0; P < v; P++) {
            r[AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS]++;
            O[P].postMessage([
                {
                    messageType: AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS
                }
            ]);
        }
    }

    static member9() {
        for (let P = 0; P < v; P++) {
            r[AssetWorkerMessage.member2321]++;
            O[P].postMessage([
                {
                    messageType: AssetWorkerMessage.member2321
                }
            ]);
        }
    }
}

let L: typeof Js5ResourceProvider;
let B: typeof ConfigProvider;
let v = 2;
let k = 50;
const O = new Array<BuilderWorker>(v);
let t = false;
let d = false;
let q = false;
let C = false;
let x = 0;
let z = false;
const o = console;
const E = v * 10000;
const pendingJobs = new PriorityList<QueuedJob>({ link: 2, capacity: E });
const g = v * 10000;
const I = new IndexedList<QueuedJob>(1000);
const u = new IndexedList<ConfigRequest>(50);
const F = new Uint32Array(200);
const r = new Uint32Array(200);
const D = new Array<{ messageType: number; workerId: number; request: object }[]>(v);
const h = new Array<ArrayBuffer[]>(v);
for (let N = 0; N < v; N++) {
    D[N] = [];
    h[N] = [];
}
let i: string | undefined;
const n: AtlasReply = {
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    textureAtlasesInfo: null,
    level: null,
    workerId: null
};
const b = [n];

function onmessage(P: MessageEvent<AssetWorkerReply>) {
    const V = P.data;

    const X = V.messageType;

    if (X === AssetWorkerMessage.LOG) {
        o.log('%c' + V.logMessage, 'color:#bada55');
    } else if (X === AssetWorkerMessage.ERROR) {
        i = V.stack;
    } else if (X === AssetWorkerMessage.WORKER_ACTIVITY) {
        O[V.threadIndex].activity = V.activity;
        O[V.threadIndex].member2385 = V.member2385;
    } else if (X === AssetWorkerMessage.CONFIG_LIST) {
        if (!a(V)) {
            u.member2038(V);
        }
    } else if (X === AssetWorkerMessage.TEXTURE_ATLASES) {
        const R = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(V.materialIDList);
        O[V.threadIndex].member10396[V.workerId].addResource(R);
        n.textureAtlasesInfo = R.serialize(true, true);
        n.level = V.level;
        n.workerId = V.workerId;
        O[V.threadIndex].postMessage(b);
    } else if (X === AssetWorkerMessage.COMPLETE) {
        const Y = V.threadIndex;
        const U = V.workerId;
        const S = O[Y].member10396[U];
        if (S !== undefined) {
            S.acceptResult(V.result);
            S.setStatus(AssetJobStatus.FINISHED);
            O[Y].member10396[U] = undefined;
            O[Y].member10397--;
        } else {
            throw new Error('1088 ');
        }
    } else {
        throw new Error('1089 ' + X);
    }
    F[X]++;
}
function onerror() {
    throw new Error(String(arguments));
}
function a(Q: ConfigRequest) {
    const R = Q.group;
    const configIds = Q.configIds;
    const resultConfigs = new Array<TerrainMaterial>(configIds.length);
    let V = true;
    for (let P = 0; P < configIds.length; P++) {
        const configType = B.getConfigType(R, configIds[P]);
        if (configType === null) {
            V = false;
        } else {
            resultConfigs[P] = configType.serialize();
        }
    }
    if (V) {
        r[AssetWorkerMessage.CONFIG_LIST]++;
        O[Q.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.CONFIG_LIST,
                configs: resultConfigs,
                level: Q.level,
                workerId: Q.workerId
            }
        ]);
    }
    return V;
}

function J() {
    if (!WebGLSupportQuery.isWebWorkersSupported()) {
        throw new Error('1092 ');
    }
    for (let P = 0; P < v; P++) {
        if (O[P] !== undefined) {
            O[P].terminate();
        }
        O[P] = createClientWorker('AssetWorker');
        O[P].postMessage = O[P].webkitPostMessage || O[P].postMessage;
        O[P].onmessage = onmessage;
        O[P].onerror = onerror;
        O[P].activity = 0;
        O[P].member2385 = 0;
        r[AssetWorkerMessage.INITIALISE_WORKER]++;
        O[P].postMessage([
            {
                messageType: AssetWorkerMessage.INITIALISE_WORKER,
                threadIndex: P
            }
        ]);
        O[P].member10396 = new Array(k);
        O[P].member10397 = 0;
    }
    t = false;
    z = false;
}
let elementById: HTMLElement | null;
let c: { member2385: HTMLElement | null; active: HTMLElement | null; activity: HTMLElement | null }[];
DebugMonitor.member3444((P) => {
    elementById = P.getElementById('builderactivity');
    c = new Array(v);
    for (let Q = 0; Q < v; Q++) {
        c[Q] = {
            member2385: P.getElementById('w' + Q + 'lps'),
            active: P.getElementById('w' + Q + 'active'),
            activity: P.getElementById('w' + Q + 'activity')
        };
    }
});
function G(R: QueuedJob) {
    let status = R.getStatus();
    if (status === AssetJobStatus.CANCELLED) {
        R.setStatus(AssetJobStatus.FINISHED);
        status = AssetJobStatus.FINISHED;
    }
    if (status === AssetJobStatus.member2835) {
        let S = R.member10398;
        if (S === undefined) {
            S = R.runFirst(L, B);
        }
        if (S !== null) {
            R.member10398 = S;
            if (S === undefined) {
                R.setStatus(AssetJobStatus.FINISHED);
            } else {
                let Q: number;
                let P = -1;
                for (let W = 0; W < v; W++) {
                    const V = O[W];
                    if (V.member10397 < k && (P === -1 || V.member10397 < P)) {
                        Q = W;
                        P = V.member10397;
                    }
                }
                if (Q !== undefined) {
                    const Y = O[Q];
                    for (let T = 0; T < k; T++) {
                        if (Y.member10396[T] === undefined) {
                            r[R.getMessageType()]++;
                            D[Q].push({
                                messageType: R.getMessageType(),
                                workerId: T,
                                request: S.request
                            });
                            if (S.requestTransfers !== undefined && S.requestTransfers !== null && S.requestTransfers.length > 0) {
                                h[Q] = h[Q].concat(S.requestTransfers);
                            }
                            Y.member10396[T] = R;
                            Y.member10397++;
                            R.setStatus(AssetJobStatus.RUNNING);
                            R.assignWorker(Q, T);
                            break;
                        }
                    }
                }
            }
        }
    } else if (status === AssetJobStatus.RUNNING) {
        if (R.getElapsedTime() > 30000) {
            throw new Error('1093 ' + R.getAssetJobType() + '1093 ');
        }
    } else if (status === AssetJobStatus.member2837) {
    } else if (status === AssetJobStatus.FINISHED) {
        R.tidyup();
        return true;
    } else {
        throw new Error('1094 ' + status);
    }
    return false;
}
function j() {
    for (let P = 0; P < v; P++) {
        if (D[P].length > 0) {
            try {
                O[P].postMessage(D[P], h[P]);
            } catch (T) {
                let S = 'Wwe, jq:\n';
                for (let R = 0; R < D[P].length; R++) {
                    S += 'Mt: ' + D[P][R].messageType + '\n';
                    const Q: unknown = T.member3463 === undefined ? T : T.member3463;
                    if (Q !== undefined) {
                        S += 'Message: ' + Q + '\n';
                    }
                    throw new Error('1095 ' + S);
                }
            }
            D[P] = [];
            h[P] = [];
        }
    }
}
