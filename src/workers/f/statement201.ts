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

// 854 obf: f.run.k
let method_6377: (
    arg0: {
        // 854 obf: f._env
        workerId: number;
        // 854 obf: f.status
        status: number;
    },
    arg1: number
) => void;
// 854 obf: f.run.P
let method_6378: (arg0: number) => void;
// 854 obf: f.run.G
let field_8448: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 854 obf: f.run.M
let method_6379: (arg0: number) => boolean;
// 854 obf: f.run.x
let field_8449: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 854 obf: f.run.b
let method_6380: () => void;
// 854 obf: f.run.F
let field_8450: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 854 obf: f.run.y
let field_8451: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 854 obf: f.run.B
let field_8452: number;

BufferHeap.init(0xa00000);
// 854 obf: f.run.O
const field_8453 = 0;
// 854 obf: f.run.z
const field_8454 = 1;
// 854 obf: f.run.s
const field_8455 = 2;

// 854 obf: f.run.c
const field_8457 = false;
// 854 obf: f.run.t
let field_8458: number;
// 854 obf: f.run.g
let field_8459 = 0;
// 854 obf: f.run.Q
const field_8460: ({ status: number } | undefined)[] = [];
// 854 obf: f.run.q
let field_8461: number | undefined;
// 854 obf: f.run.H
let field_8462: number;
// 854 obf: f.run.o
let field_8463 = 0;
let field_8464 = 0;
// 854 obf: f.run.r
let field_8465 = 0;
// 854 obf: f.run.e
let field_8466 = 0;
// 854 obf: f.run.v
let field_8467 = 0;
// 854 obf: f.run.h
let field_8468 = 0;
// 854 obf: f.run.B
field_8452 = 0;
// 854 obf: f.run.K
const field_8469 = 0;
// 854 obf: f.run.A
const field_8470: unknown[] = [];
// 854 obf: f.run.postMessage
self.postMessage = BrowserRuntime.method_5452(self, 'postMessage');
// 854 obf: f.run.L
const field_8471 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.LOG,
    // 854 obf: f.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 854 obf: f.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8471.logMessage = arg0;
    self.postMessage(field_8471);
};
// 854 obf: f.run.I
const field_8472 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.ERROR,
    // 854 obf: f.run.stack
    stack: null,
    // 854 obf: f.run._env
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 854 obf: f.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 854 obf: f.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8472.stack = arg0.stack;
    field_8472.workerId = arg1!;
    self.postMessage(field_8472);
};
// 854 obf: f.run.N
let field_8473 = -1;
// 854 obf: f.run.d
let field_8474 = -1;
// 854 obf: f.run.B
field_8452 = 0;
// 854 obf: f.run.m
let field_8475 = 0;

// 854 obf: f.run.a
const method_6381 = (): void => {
    if (field_8459 === 0 && field_8473 !== -1) {
        field_8452 += Date.now() - field_8473;
        field_8473 = -1;
    } else if (field_8459 > 0) {
        field_8474 = Date.now();
    } else {
        throw new Error('1800 ' + field_8459);
    }

    clearInterval(field_8461);
    field_8461 = undefined;
};

// 854 obf: f.run.D
const method_6382 = () => {
    if (field_8459 > 0 && field_8474 !== -1) {
        field_8475 += Date.now() - field_8474;
        field_8474 = -1;
    }
    if (field_8459 > 0 && field_8473 === -1) {
        field_8473 = Date.now();
    }
    if (field_8459 < 0) {
        throw new Error('1801 ' + field_8459);
    }
    if (field_8461 !== undefined) {
        return;
    }
    field_8461 = setInterval(method_6380, 5);
};

// 854 obf: f.run.E
const method_6383 = (arg0: number): string => {
    const var1 = field_8460[arg0];
    return 'Worker ' + field_8458 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 854 obf: f.run.l
const method_6384 = (arg0: number, arg1: number): void => {
    const var1 = field_8460[arg0];
    var1!.status = arg1;
};

// 854 obf: f.run.onmessage
self.onmessage = (arg0: {
    // 854 obf: f.data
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
        if (var7 === AssetWorkerMessage.field_7797) {
            method_6378(var5.threadIndex);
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
                    field_7620: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7740: unknown;
                    field_7741: unknown;
                    field_7742: number;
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
                        // 854 obf: f._qkm
                        method_5452<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 854 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7799) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8460[var5.workerId];
            method_6384(var5.workerId, field_8453);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6379(var5.workerId) && field_8460[var5.workerId]!.status === field_8453) {
                method_6382();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8460[var5.workerId];
            method_6384(var5.workerId, field_8453);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5819(var8, var5.buildLevel);
            if (!method_6379(var5.workerId) && field_8460[var5.workerId]!.status === field_8453) {
                method_6382();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6377 as ((arg0: unknown, arg1: number) => void) & typeof method_6377)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6377 as ((arg0: unknown, arg1: number) => void) & typeof method_6377)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6377 as ((arg0: unknown, arg1: number) => void) & typeof method_6377)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6377 as ((arg0: unknown, arg1: number) => void) & typeof method_6377)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6377 as ((arg0: unknown, arg1: number) => void) & typeof method_6377)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8466 += Date.now() - var6;
    }
};

// 854 obf: f.run.k
method_6377 = (arg0, arg1: number): void => {
    field_8459++;
    method_6382();
    if (field_8460[arg1] === undefined) {
        field_8460[arg1] = arg0;
        arg0.workerId = arg1;
        method_6384(arg1, field_8453);
        method_6379(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 854 obf: f.run.P
method_6378 = (arg0: number): void => {
    field_8458 = arg0;
    field_8448.threadIndex = field_8458;
    field_8449.threadIndex = field_8458;
    field_8450.threadIndex = field_8458;
    field_8451.threadIndex = field_8458;
    field_8465 = Date.now();
    field_8462 = field_8465;
    field_8468 = Math.floor(field_8465 / 1e3);
};
// 854 obf: f.run.G
field_8448 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.COMPLETE,
    // 854 obf: f.run._eja
    threadIndex: -1,
    // 854 obf: f.run._env
    workerId: -1,
    // 854 obf: f.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 854 obf: f.run.M
method_6379 = (arg0: number): boolean => {
    const var1 = field_8460[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8453) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8448.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8448.result = (var3 as typeof var3 & { field_7612: unknown }).field_7612;
    self.postMessage(field_8448, (var3 as typeof var3 & { field_7613: string }).field_7613);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8460[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8448.result = undefined;
    if (field_8459 === 0) {
        throw new Error('1804 ');
    }
    field_8459--;
    return true;
};
// 854 obf: f.run.x
field_8449 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.field_7798,
    // 854 obf: f.run._eja
    threadIndex: -1,
    // 854 obf: f.run._eoa
    ticksPerSecond: -1,
    // 854 obf: f.run.activity
    activity: -1
};

// 854 obf: f.run.b
method_6380 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8462 < var1 - 1e3) {
            field_8463 = Math.floor((field_8464 * 1e3) / (var1 - field_8462));
            field_8464 = 0;
            field_8462 = var1;
            if (field_8468 < Math.floor(var1 / 1e3) - 10) {
                field_8465 = var1;
                field_8466 = 0;
                field_8467 = 0;
                field_8468 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8467 + field_8466;
            const var3 = Math.floor((var2 / (Date.now() - field_8465)) * 100);
            field_8449.ticksPerSecond = field_8463;
            field_8449.activity = var3;
            self.postMessage(field_8449);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8460.length; var5++) {
            var4 = method_6379(var5) && var4;
        }
        if (var4) {
            method_6381();
        }
        field_8467 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 854 obf: f.run.F
field_8450 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 854 obf: f.run._eja
    threadIndex: -1,
    // 854 obf: f.run._drz
    configGroup: -1,
    // 854 obf: f.run._eoc
    configIds: undefined,
    // 854 obf: f.run._eoe
    buildLevel: -1,
    // 854 obf: f.run._env
    workerId: -1
};
// 854 obf: f.run.u
const field_8476 = [0];

// 854 obf: f.run.y
field_8451 = {
    // 854 obf: f.run._dyd
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 854 obf: f.run._eja
    threadIndex: -1,
    // 854 obf: f.run._env
    workerId: -1,
    // 854 obf: f.run.materialIDList
    materialIDList: undefined,
    // 854 obf: f.run._eoe
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 854 obf: f.run.J
// 854 obf: f.run
export class run {
    private constructor() {}

    // 854 obf: f.run._qf
    static service: () => void = method_6380;

    // 854 obf: f.run._gpz
    // 854 obf: f.run.n
    static method_6079(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8450.configGroup = arg0;
        field_8476[0] = arg1 as number;
        (field_8450.configIds as number[] | undefined) = field_8476;
        field_8450.buildLevel = arg3;
        field_8450.workerId = arg2;
        postMessage(field_8450);
        method_6384(arg2, field_8454);
        field_8450.configIds = undefined;
    }

    // 854 obf: f.run._gqb
    // 854 obf: f.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8450.configGroup = arg0;
        (field_8450.configIds as number[] | undefined) = arg1;
        field_8450.buildLevel = arg3;
        field_8450.workerId = arg2;
        postMessage(field_8450);
        method_6384(arg2, field_8454);
        field_8450.configIds = undefined;
    }

    // 854 obf: f.run._btp
    // 854 obf: f.run.C
    static method_5820(arg0: unknown, arg1: number, arg2: number): void {
        field_8451.workerId = arg1;
        field_8451.materialIDList = arg0;
        field_8451.buildLevel = arg2;
        postMessage(field_8451);
        method_6384(arg1, field_8455);
        field_8451.materialIDList = undefined;
    }

    // 854 obf: f.run._gqc
    // 854 obf: f.run.i
    static method_5821(): number {
        return field_8458;
    }
}
