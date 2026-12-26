import { BrowserRuntime } from './jagex7/core/platform/BrowserRuntime';
import { BufferHeap } from './jagex7/core/memory/BufferHeap';
import { AssetWorkerMessage } from './jagex7/game/runetek5/assetbuilder/AssetWorkerMessage';
import { BuildAnimationWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildanimation/BuildAnimationWorker';
import { BuildNPCWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildnpc/BuildNPCWorker';
import { BuildSingleLocationWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildsinglelocation/BuildSingleLocationWorker';
import { BuildTerrainWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildterrain/BuildTerrainWorker';
import { BuildWaterWorker } from './jagex7/game/runetek5/assetbuilder/jobs/buildwater/BuildWaterWorker';
import { MaterialManager } from './jagex7/graphics/runetek7/materials/MaterialManager';
import { TextureAtlasSettings } from './jagex7/graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureAtlasesInfo } from './jagex7/graphics/runetek7/materials/textures/TextureAtlasesInfo';
import { TextureManager } from './jagex7/graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from './jagex7/graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from './jagex7/graphics/runetek7/particles/ParticleManager';
import { console } from './statement200';

// 822 obf: e.run.k
let method_6393: (
    arg0: {
        // 822 obf: e._epv
        workerId: number;
        // 822 obf: e.status
        status: number;
    },
    arg1: number
) => void;
// 822 obf: e.run.P
let method_6394: (arg0: number) => void;
// 822 obf: e.run.G
let field_8468: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 822 obf: e.run.M
let method_6395: (arg0: number) => boolean;
// 822 obf: e.run.x
let field_8469: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 822 obf: e.run.b
let method_6396: () => void;
// 822 obf: e.run.F
let field_8470: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 822 obf: e.run.y
let field_8471: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 822 obf: e.run.B
let field_8472: number;

BufferHeap.init(0xa00000);
// 822 obf: e.run.O
const field_8473 = 0;
// 822 obf: e.run.z
const field_8474 = 1;
// 822 obf: e.run.s
const field_8475 = 2;

// 822 obf: e.run.c
const field_8477 = false;
// 822 obf: e.run.t
let field_8478: number;
// 822 obf: e.run.g
let field_8479 = 0;
// 822 obf: e.run.Q
const field_8480: ({ status: number } | undefined)[] = [];
// 822 obf: e.run.q
let field_8481: number | undefined;
// 822 obf: e.run.H
let field_8482: number;
// 822 obf: e.run.o
let field_8483 = 0;
let field_8484 = 0;
// 822 obf: e.run.r
let field_8485 = 0;
// 822 obf: e.run.e
let field_8486 = 0;
// 822 obf: e.run.v
let field_8487 = 0;
// 822 obf: e.run.h
let field_8488 = 0;
// 822 obf: e.run.B
field_8472 = 0;
// 822 obf: e.run.K
const field_8489 = 0;
// 822 obf: e.run.A
const field_8490: unknown[] = [];
// 822 obf: e.run.postMessage
self.postMessage = BrowserRuntime.method_5464(self, 'postMessage');
// 822 obf: e.run.L
const field_8491 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.LOG,
    // 822 obf: e.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 822 obf: e.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8491.logMessage = arg0;
    self.postMessage(field_8491);
};
// 822 obf: e.run.I
const field_8492 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.ERROR,
    // 822 obf: e.run.stack
    stack: null,
    // 822 obf: e.run._epv
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 822 obf: e.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 822 obf: e.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8492.stack = arg0.stack;
    field_8492.workerId = arg1!;
    self.postMessage(field_8492);
};
// 822 obf: e.run.N
let field_8493 = -1;
// 822 obf: e.run.d
let field_8494 = -1;
// 822 obf: e.run.B
field_8472 = 0;
// 822 obf: e.run.m
let field_8495 = 0;

// 822 obf: e.run.a
const method_6397 = (): void => {
    if (field_8479 === 0 && field_8493 !== -1) {
        field_8472 += Date.now() - field_8493;
        field_8493 = -1;
    } else if (field_8479 > 0) {
        field_8494 = Date.now();
    } else {
        throw new Error('1800 ' + field_8479);
    }

    clearInterval(field_8481);
    field_8481 = undefined;
};

// 822 obf: e.run.D
const method_6398 = () => {
    if (field_8479 > 0 && field_8494 !== -1) {
        field_8495 += Date.now() - field_8494;
        field_8494 = -1;
    }
    if (field_8479 > 0 && field_8493 === -1) {
        field_8493 = Date.now();
    }
    if (field_8479 < 0) {
        throw new Error('1801 ' + field_8479);
    }
    if (field_8481 !== undefined) {
        return;
    }
    field_8481 = setInterval(method_6396, 5);
};

// 822 obf: e.run.E
const method_6399 = (arg0: number): string => {
    const var1 = field_8480[arg0];
    return 'Worker ' + field_8478 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 822 obf: e.run.l
const method_6400 = (arg0: number, arg1: number): void => {
    const var1 = field_8480[arg0];
    var1!.status = arg1;
};

// 822 obf: e.run.onmessage
self.onmessage = (arg0: {
    // 822 obf: e.data
    data: {
        messageType: number;
        threadIndex: number;
        materialSnapshot: unknown;
        textureFloatSupported: unknown;
        billboardSnapshot: unknown;
        particleSnapshot: unknown;
        textureAtlasSettings: unknown;
        workerId: number;
        buildLevel: unknown;
        configList: unknown;
        textureAtlasesInfo: unknown;
        request: unknown;
    }[];
}): void => {
    let var1: BuildNPCWorker | undefined;

    const var2 = false;
    const var3 = arg0.data;
    for (let var4 = 0; var4 < var3.length; var4++) {
        const var5 = var3[var4];
        const var6 = Date.now();
        const var7 = var5.messageType;
        if (var7 === AssetWorkerMessage.field_7817) {
            method_6394(var5.threadIndex);
        } else if (var7 === AssetWorkerMessage.MATERIALS) {
            MaterialManager.init(
                var5.materialSnapshot as {
                    js5ResourceProvider: unknown;
                    materialsJs5: unknown;
                    materialCount: unknown;
                    materialArrayLength: number;
                    materials: unknown;
                }
            );
            (TextureManager as typeof TextureManager & { init: (arg0: { textureFloatSupported: unknown }) => void }).init({
                textureFloatSupported: var5.textureFloatSupported
            });
        } else if (var7 === AssetWorkerMessage.BILLBOARDS) {
            BillboardManager.init(
                var5.billboardSnapshot as {
                    js5ResourceProvider: unknown;
                    configBillboardJs5: unknown;
                    field_7639: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7760: unknown;
                    field_7761: unknown;
                    field_7762: number;
                    emitterCount: number;
                    emitterTemplates: unknown;
                    effectorCount: number;
                    effectorTemplates: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS) {
            TextureAtlasSettings.init(
                var5.textureAtlasSettings as {
                    atlasConfigMode: number;
                    textureScale: number;
                    atlasCellSize: number;
                    atlasWidth: number;
                    atlasHeight: number;
                }
            );
        } else if (var7 === AssetWorkerMessage.COLLECT_GARBAGE) {
            (self as typeof self & { gc: () => void }).gc();
        } else if (var7 === AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS) {
            (console as typeof console & { log: (arg0: string) => void }).log(
                (
                    globalThis as typeof globalThis & {
                        // 822 obf: e._qkm
                        method_5464<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 822 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7819) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8480[var5.workerId];
            method_6400(var5.workerId, field_8473);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6395(var5.workerId) && field_8480[var5.workerId]!.status === field_8473) {
                method_6398();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8480[var5.workerId];
            method_6400(var5.workerId, field_8473);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5829(var8, var5.buildLevel);
            if (!method_6395(var5.workerId) && field_8480[var5.workerId]!.status === field_8473) {
                method_6398();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6393 as ((arg0: unknown, arg1: number) => void) & typeof method_6393)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6393 as ((arg0: unknown, arg1: number) => void) & typeof method_6393)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6393 as ((arg0: unknown, arg1: number) => void) & typeof method_6393)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6393 as ((arg0: unknown, arg1: number) => void) & typeof method_6393)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6393 as ((arg0: unknown, arg1: number) => void) & typeof method_6393)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8486 += Date.now() - var6;
    }
};

// 822 obf: e.run.k
method_6393 = (arg0, arg1: number): void => {
    field_8479++;
    method_6398();
    if (field_8480[arg1] === undefined) {
        field_8480[arg1] = arg0;
        arg0.workerId = arg1;
        method_6400(arg1, field_8473);
        method_6395(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 822 obf: e.run.P
method_6394 = (arg0: number): void => {
    field_8478 = arg0;
    field_8468.threadIndex = field_8478;
    field_8469.threadIndex = field_8478;
    field_8470.threadIndex = field_8478;
    field_8471.threadIndex = field_8478;
    field_8485 = Date.now();
    field_8482 = field_8485;
    field_8488 = Math.floor(field_8485 / 1e3);
};
// 822 obf: e.run.G
field_8468 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.COMPLETE,
    // 822 obf: e.run._elk
    threadIndex: -1,
    // 822 obf: e.run._epv
    workerId: -1,
    // 822 obf: e.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 822 obf: e.run.M
method_6395 = (arg0: number): boolean => {
    const var1 = field_8480[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8473) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8468.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8468.result = (var3 as typeof var3 & { field_7631: unknown }).field_7631;
    self.postMessage(field_8468, (var3 as typeof var3 & { field_7632: string }).field_7632);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8480[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8468.result = undefined;
    if (field_8479 === 0) {
        throw new Error('1804 ');
    }
    field_8479--;
    return true;
};
// 822 obf: e.run.x
field_8469 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.field_7818,
    // 822 obf: e.run._elk
    threadIndex: -1,
    // 822 obf: e.run._eqa
    ticksPerSecond: -1,
    // 822 obf: e.run.activity
    activity: -1
};

// 822 obf: e.run.b
method_6396 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8482 < var1 - 1e3) {
            field_8483 = Math.floor((field_8484 * 1e3) / (var1 - field_8482));
            field_8484 = 0;
            field_8482 = var1;
            if (field_8488 < Math.floor(var1 / 1e3) - 10) {
                field_8485 = var1;
                field_8486 = 0;
                field_8487 = 0;
                field_8488 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8487 + field_8486;
            const var3 = Math.floor((var2 / (Date.now() - field_8485)) * 100);
            field_8469.ticksPerSecond = field_8483;
            field_8469.activity = var3;
            self.postMessage(field_8469);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8480.length; var5++) {
            var4 = method_6395(var5) && var4;
        }
        if (var4) {
            method_6397();
        }
        field_8487 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 822 obf: e.run.F
field_8470 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 822 obf: e.run._elk
    threadIndex: -1,
    // 822 obf: e.run._duj
    configGroup: -1,
    // 822 obf: e.run._eqc
    configIds: undefined,
    // 822 obf: e.run._eqd
    buildLevel: -1,
    // 822 obf: e.run._epv
    workerId: -1
};
// 822 obf: e.run.u
const field_8496 = [0];

// 822 obf: e.run.y
field_8471 = {
    // 822 obf: e.run._eat
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 822 obf: e.run._elk
    threadIndex: -1,
    // 822 obf: e.run._epv
    workerId: -1,
    // 822 obf: e.run.materialIDList
    materialIDList: undefined,
    // 822 obf: e.run._eqd
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 822 obf: e.run.J
// 822 obf: e.run
export class run {
    private constructor() {}

    // 822 obf: e.run._qf
    static service: () => void = method_6396;

    // 822 obf: e.run._gpz
    // 822 obf: e.run.n
    static method_6095(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8470.configGroup = arg0;
        field_8496[0] = arg1 as number;
        (field_8470.configIds as number[] | undefined) = field_8496;
        field_8470.buildLevel = arg3;
        field_8470.workerId = arg2;
        postMessage(field_8470);
        method_6400(arg2, field_8474);
        field_8470.configIds = undefined;
    }

    // 822 obf: e.run._gqb
    // 822 obf: e.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8470.configGroup = arg0;
        (field_8470.configIds as number[] | undefined) = arg1;
        field_8470.buildLevel = arg3;
        field_8470.workerId = arg2;
        postMessage(field_8470);
        method_6400(arg2, field_8474);
        field_8470.configIds = undefined;
    }

    // 822 obf: e.run._btp
    // 822 obf: e.run.C
    static method_5830(arg0: unknown, arg1: number, arg2: number): void {
        field_8471.workerId = arg1;
        field_8471.materialIDList = arg0;
        field_8471.buildLevel = arg2;
        postMessage(field_8471);
        method_6400(arg1, field_8475);
        field_8471.materialIDList = undefined;
    }

    // 822 obf: e.run._gqc
    // 822 obf: e.run.i
    static method_5831(): number {
        return field_8478;
    }
}
