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

// 855 obf: f.run.k
let method_6382: (
    arg0: {
        // 855 obf: f._emr
        workerId: number;
        // 855 obf: f.status
        status: number;
    },
    arg1: number
) => void;
// 855 obf: f.run.P
let method_6383: (arg0: number) => void;
// 855 obf: f.run.G
let field_8440: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 855 obf: f.run.M
let method_6384: (arg0: number) => boolean;
// 855 obf: f.run.x
let field_8441: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 855 obf: f.run.b
let method_6385: () => void;
// 855 obf: f.run.F
let field_8442: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 855 obf: f.run.y
let field_8443: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 855 obf: f.run.B
let field_8444: number;

BufferHeap.init(0xa00000);
// 855 obf: f.run.O
const field_8445 = 0;
// 855 obf: f.run.z
const field_8446 = 1;
// 855 obf: f.run.s
const field_8447 = 2;

// 855 obf: f.run.c
const field_8449 = false;
// 855 obf: f.run.t
let field_8450: number;
// 855 obf: f.run.g
let field_8451 = 0;
// 855 obf: f.run.Q
const field_8452: ({ status: number } | undefined)[] = [];
// 855 obf: f.run.q
let field_8453: number | undefined;
// 855 obf: f.run.H
let field_8454: number;
// 855 obf: f.run.o
let field_8455 = 0;
let field_8456 = 0;
// 855 obf: f.run.r
let field_8457 = 0;
// 855 obf: f.run.e
let field_8458 = 0;
// 855 obf: f.run.v
let field_8459 = 0;
// 855 obf: f.run.h
let field_8460 = 0;
// 855 obf: f.run.B
field_8444 = 0;
// 855 obf: f.run.K
const field_8461 = 0;
// 855 obf: f.run.A
const field_8462: unknown[] = [];
// 855 obf: f.run.postMessage
self.postMessage = BrowserRuntime.method_5460(self, 'postMessage');
// 855 obf: f.run.L
const field_8463 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.LOG,
    // 855 obf: f.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 855 obf: f.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8463.logMessage = arg0;
    self.postMessage(field_8463);
};
// 855 obf: f.run.I
const field_8464 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.ERROR,
    // 855 obf: f.run.stack
    stack: null,
    // 855 obf: f.run._emr
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 855 obf: f.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 855 obf: f.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8464.stack = arg0.stack;
    field_8464.workerId = arg1!;
    self.postMessage(field_8464);
};
// 855 obf: f.run.N
let field_8465 = -1;
// 855 obf: f.run.d
let field_8466 = -1;
// 855 obf: f.run.B
field_8444 = 0;
// 855 obf: f.run.m
let field_8467 = 0;

// 855 obf: f.run.a
const method_6386 = (): void => {
    if (field_8451 === 0 && field_8465 !== -1) {
        field_8444 += Date.now() - field_8465;
        field_8465 = -1;
    } else if (field_8451 > 0) {
        field_8466 = Date.now();
    } else {
        throw new Error('1800 ' + field_8451);
    }

    clearInterval(field_8453);
    field_8453 = undefined;
};

// 855 obf: f.run.D
const method_6387 = () => {
    if (field_8451 > 0 && field_8466 !== -1) {
        field_8467 += Date.now() - field_8466;
        field_8466 = -1;
    }
    if (field_8451 > 0 && field_8465 === -1) {
        field_8465 = Date.now();
    }
    if (field_8451 < 0) {
        throw new Error('1801 ' + field_8451);
    }
    if (field_8453 !== undefined) {
        return;
    }
    field_8453 = setInterval(method_6385, 5);
};

// 855 obf: f.run.E
const method_6388 = (arg0: number): string => {
    const var1 = field_8452[arg0];
    return 'Worker ' + field_8450 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 855 obf: f.run.l
const method_6389 = (arg0: number, arg1: number): void => {
    const var1 = field_8452[arg0];
    var1!.status = arg1;
};

// 855 obf: f.run.onmessage
self.onmessage = (arg0: {
    // 855 obf: f.data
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
        if (var7 === AssetWorkerMessage.field_7789) {
            method_6383(var5.threadIndex);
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
                    field_7612: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7732: unknown;
                    field_7733: unknown;
                    field_7734: number;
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
                        // 855 obf: f._qkm
                        method_5460<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 855 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7791) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8452[var5.workerId];
            method_6389(var5.workerId, field_8445);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6384(var5.workerId) && field_8452[var5.workerId]!.status === field_8445) {
                method_6387();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8452[var5.workerId];
            method_6389(var5.workerId, field_8445);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5826(var8, var5.buildLevel);
            if (!method_6384(var5.workerId) && field_8452[var5.workerId]!.status === field_8445) {
                method_6387();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6382 as ((arg0: unknown, arg1: number) => void) & typeof method_6382)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6382 as ((arg0: unknown, arg1: number) => void) & typeof method_6382)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6382 as ((arg0: unknown, arg1: number) => void) & typeof method_6382)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6382 as ((arg0: unknown, arg1: number) => void) & typeof method_6382)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6382 as ((arg0: unknown, arg1: number) => void) & typeof method_6382)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8458 += Date.now() - var6;
    }
};

// 855 obf: f.run.k
method_6382 = (arg0, arg1: number): void => {
    field_8451++;
    method_6387();
    if (field_8452[arg1] === undefined) {
        field_8452[arg1] = arg0;
        arg0.workerId = arg1;
        method_6389(arg1, field_8445);
        method_6384(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 855 obf: f.run.P
method_6383 = (arg0: number): void => {
    field_8450 = arg0;
    field_8440.threadIndex = field_8450;
    field_8441.threadIndex = field_8450;
    field_8442.threadIndex = field_8450;
    field_8443.threadIndex = field_8450;
    field_8457 = Date.now();
    field_8454 = field_8457;
    field_8460 = Math.floor(field_8457 / 1e3);
};
// 855 obf: f.run.G
field_8440 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.COMPLETE,
    // 855 obf: f.run._eic
    threadIndex: -1,
    // 855 obf: f.run._emr
    workerId: -1,
    // 855 obf: f.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 855 obf: f.run.M
method_6384 = (arg0: number): boolean => {
    const var1 = field_8452[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8445) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8440.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8440.result = (var3 as typeof var3 & { field_7604: unknown }).field_7604;
    self.postMessage(field_8440, (var3 as typeof var3 & { field_7605: string }).field_7605);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8452[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8440.result = undefined;
    if (field_8451 === 0) {
        throw new Error('1804 ');
    }
    field_8451--;
    return true;
};
// 855 obf: f.run.x
field_8441 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.field_7790,
    // 855 obf: f.run._eic
    threadIndex: -1,
    // 855 obf: f.run._emw
    ticksPerSecond: -1,
    // 855 obf: f.run.activity
    activity: -1
};

// 855 obf: f.run.b
method_6385 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8454 < var1 - 1e3) {
            field_8455 = Math.floor((field_8456 * 1e3) / (var1 - field_8454));
            field_8456 = 0;
            field_8454 = var1;
            if (field_8460 < Math.floor(var1 / 1e3) - 10) {
                field_8457 = var1;
                field_8458 = 0;
                field_8459 = 0;
                field_8460 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8459 + field_8458;
            const var3 = Math.floor((var2 / (Date.now() - field_8457)) * 100);
            field_8441.ticksPerSecond = field_8455;
            field_8441.activity = var3;
            self.postMessage(field_8441);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8452.length; var5++) {
            var4 = method_6384(var5) && var4;
        }
        if (var4) {
            method_6386();
        }
        field_8459 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 855 obf: f.run.F
field_8442 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 855 obf: f.run._eic
    threadIndex: -1,
    // 855 obf: f.run._dro
    configGroup: -1,
    // 855 obf: f.run._emy
    configIds: undefined,
    // 855 obf: f.run._emz
    buildLevel: -1,
    // 855 obf: f.run._emr
    workerId: -1
};
// 855 obf: f.run.u
const field_8468 = [0];

// 855 obf: f.run.y
field_8443 = {
    // 855 obf: f.run._dxo
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 855 obf: f.run._eic
    threadIndex: -1,
    // 855 obf: f.run._emr
    workerId: -1,
    // 855 obf: f.run.materialIDList
    materialIDList: undefined,
    // 855 obf: f.run._emz
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 855 obf: f.run.J
// 855 obf: f.run
export class run {
    private constructor() {}

    // 855 obf: f.run._qf
    static service: () => void = method_6385;

    // 855 obf: f.run._gpz
    // 855 obf: f.run.n
    static method_6084(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8442.configGroup = arg0;
        field_8468[0] = arg1 as number;
        (field_8442.configIds as number[] | undefined) = field_8468;
        field_8442.buildLevel = arg3;
        field_8442.workerId = arg2;
        postMessage(field_8442);
        method_6389(arg2, field_8446);
        field_8442.configIds = undefined;
    }

    // 855 obf: f.run._gqb
    // 855 obf: f.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8442.configGroup = arg0;
        (field_8442.configIds as number[] | undefined) = arg1;
        field_8442.buildLevel = arg3;
        field_8442.workerId = arg2;
        postMessage(field_8442);
        method_6389(arg2, field_8446);
        field_8442.configIds = undefined;
    }

    // 855 obf: f.run._btp
    // 855 obf: f.run.C
    static method_5827(arg0: unknown, arg1: number, arg2: number): void {
        field_8443.workerId = arg1;
        field_8443.materialIDList = arg0;
        field_8443.buildLevel = arg2;
        postMessage(field_8443);
        method_6389(arg1, field_8447);
        field_8443.materialIDList = undefined;
    }

    // 855 obf: f.run._gqc
    // 855 obf: f.run.i
    static method_5828(): number {
        return field_8450;
    }
}
