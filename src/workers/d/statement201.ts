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

// 831 obf: d.run.k
let method_6370: (
    arg0: {
        // 831 obf: d._eqk
        workerId: number;
        // 831 obf: d.status
        status: number;
    },
    arg1: number
) => void;
// 831 obf: d.run.P
let method_6371: (arg0: number) => void;
// 831 obf: d.run.G
let field_8512: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 831 obf: d.run.M
let method_6372: (arg0: number) => boolean;
// 831 obf: d.run.x
let field_8513: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 831 obf: d.run.b
let method_6373: () => void;
// 831 obf: d.run.F
let field_8514: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 831 obf: d.run.y
let field_8515: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 831 obf: d.run.B
let field_8516: number;

BufferHeap.init(0xa00000);
// 831 obf: d.run.O
const field_8517 = 0;
// 831 obf: d.run.z
const field_8518 = 1;
// 831 obf: d.run.s
const field_8519 = 2;

// 831 obf: d.run.c
const field_8521 = false;
// 831 obf: d.run.t
let field_8522: number;
// 831 obf: d.run.g
let field_8523 = 0;
// 831 obf: d.run.Q
const field_8524: ({ status: number } | undefined)[] = [];
// 831 obf: d.run.q
let field_8525: number | undefined;
// 831 obf: d.run.H
let field_8526: number;
// 831 obf: d.run.o
let field_8527 = 0;
let field_8528 = 0;
// 831 obf: d.run.r
let field_8529 = 0;
// 831 obf: d.run.e
let field_8530 = 0;
// 831 obf: d.run.v
let field_8531 = 0;
// 831 obf: d.run.h
let field_8532 = 0;
// 831 obf: d.run.B
field_8516 = 0;
// 831 obf: d.run.K
const field_8533 = 0;
// 831 obf: d.run.A
const field_8534: unknown[] = [];
// 831 obf: d.run.postMessage
self.postMessage = BrowserRuntime.method_5443(self, 'postMessage');
// 831 obf: d.run.L
const field_8535 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.LOG,
    // 831 obf: d.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 831 obf: d.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8535.logMessage = arg0;
    self.postMessage(field_8535);
};
// 831 obf: d.run.I
const field_8536 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.ERROR,
    // 831 obf: d.run.stack
    stack: null,
    // 831 obf: d.run._eqk
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 831 obf: d.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 831 obf: d.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8536.stack = arg0.stack;
    field_8536.workerId = arg1!;
    self.postMessage(field_8536);
};
// 831 obf: d.run.N
let field_8537 = -1;
// 831 obf: d.run.d
let field_8538 = -1;
// 831 obf: d.run.B
field_8516 = 0;
// 831 obf: d.run.m
let field_8539 = 0;

// 831 obf: d.run.a
const method_6374 = (): void => {
    if (field_8523 === 0 && field_8537 !== -1) {
        field_8516 += Date.now() - field_8537;
        field_8537 = -1;
    } else if (field_8523 > 0) {
        field_8538 = Date.now();
    } else {
        throw new Error('1800 ' + field_8523);
    }

    clearInterval(field_8525);
    field_8525 = undefined;
};

// 831 obf: d.run.D
const method_6375 = () => {
    if (field_8523 > 0 && field_8538 !== -1) {
        field_8539 += Date.now() - field_8538;
        field_8538 = -1;
    }
    if (field_8523 > 0 && field_8537 === -1) {
        field_8537 = Date.now();
    }
    if (field_8523 < 0) {
        throw new Error('1801 ' + field_8523);
    }
    if (field_8525 !== undefined) {
        return;
    }
    field_8525 = setInterval(method_6373, 5);
};

// 831 obf: d.run.E
const method_6376 = (arg0: number): string => {
    const var1 = field_8524[arg0];
    return 'Worker ' + field_8522 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 831 obf: d.run.l
const method_6377 = (arg0: number, arg1: number): void => {
    const var1 = field_8524[arg0];
    var1!.status = arg1;
};

// 831 obf: d.run.onmessage
self.onmessage = (arg0: {
    // 831 obf: d.data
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
        if (var7 === AssetWorkerMessage.field_7861) {
            method_6371(var5.threadIndex);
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
                    field_7683: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7804: unknown;
                    field_7805: unknown;
                    field_7806: number;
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
                        // 831 obf: d._qkm
                        method_5443<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 831 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7863) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8524[var5.workerId];
            method_6377(var5.workerId, field_8517);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6372(var5.workerId) && field_8524[var5.workerId]!.status === field_8517) {
                method_6375();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8524[var5.workerId];
            method_6377(var5.workerId, field_8517);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5804(var8, var5.buildLevel);
            if (!method_6372(var5.workerId) && field_8524[var5.workerId]!.status === field_8517) {
                method_6375();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6370 as ((arg0: unknown, arg1: number) => void) & typeof method_6370)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6370 as ((arg0: unknown, arg1: number) => void) & typeof method_6370)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6370 as ((arg0: unknown, arg1: number) => void) & typeof method_6370)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6370 as ((arg0: unknown, arg1: number) => void) & typeof method_6370)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6370 as ((arg0: unknown, arg1: number) => void) & typeof method_6370)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8530 += Date.now() - var6;
    }
};

// 831 obf: d.run.k
method_6370 = (arg0, arg1: number): void => {
    field_8523++;
    method_6375();
    if (field_8524[arg1] === undefined) {
        field_8524[arg1] = arg0;
        arg0.workerId = arg1;
        method_6377(arg1, field_8517);
        method_6372(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 831 obf: d.run.P
method_6371 = (arg0: number): void => {
    field_8522 = arg0;
    field_8512.threadIndex = field_8522;
    field_8513.threadIndex = field_8522;
    field_8514.threadIndex = field_8522;
    field_8515.threadIndex = field_8522;
    field_8529 = Date.now();
    field_8526 = field_8529;
    field_8532 = Math.floor(field_8529 / 1e3);
};
// 831 obf: d.run.G
field_8512 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.COMPLETE,
    // 831 obf: d.run._elr
    threadIndex: -1,
    // 831 obf: d.run._eqk
    workerId: -1,
    // 831 obf: d.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 831 obf: d.run.M
method_6372 = (arg0: number): boolean => {
    const var1 = field_8524[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8517) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8512.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8512.result = (var3 as typeof var3 & { field_7675: unknown }).field_7675;
    self.postMessage(field_8512, (var3 as typeof var3 & { field_7676: string }).field_7676);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8524[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8512.result = undefined;
    if (field_8523 === 0) {
        throw new Error('1804 ');
    }
    field_8523--;
    return true;
};
// 831 obf: d.run.x
field_8513 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.field_7862,
    // 831 obf: d.run._elr
    threadIndex: -1,
    // 831 obf: d.run._eqo
    ticksPerSecond: -1,
    // 831 obf: d.run.activity
    activity: -1
};

// 831 obf: d.run.b
method_6373 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8526 < var1 - 1e3) {
            field_8527 = Math.floor((field_8528 * 1e3) / (var1 - field_8526));
            field_8528 = 0;
            field_8526 = var1;
            if (field_8532 < Math.floor(var1 / 1e3) - 10) {
                field_8529 = var1;
                field_8530 = 0;
                field_8531 = 0;
                field_8532 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8531 + field_8530;
            const var3 = Math.floor((var2 / (Date.now() - field_8529)) * 100);
            field_8513.ticksPerSecond = field_8527;
            field_8513.activity = var3;
            self.postMessage(field_8513);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8524.length; var5++) {
            var4 = method_6372(var5) && var4;
        }
        if (var4) {
            method_6374();
        }
        field_8531 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 831 obf: d.run.F
field_8514 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 831 obf: d.run._elr
    threadIndex: -1,
    // 831 obf: d.run._dul
    configGroup: -1,
    // 831 obf: d.run._eqq
    configIds: undefined,
    // 831 obf: d.run._eqs
    buildLevel: -1,
    // 831 obf: d.run._eqk
    workerId: -1
};
// 831 obf: d.run.u
const field_8540 = [0];

// 831 obf: d.run.y
field_8515 = {
    // 831 obf: d.run._eay
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 831 obf: d.run._elr
    threadIndex: -1,
    // 831 obf: d.run._eqk
    workerId: -1,
    // 831 obf: d.run.materialIDList
    materialIDList: undefined,
    // 831 obf: d.run._eqs
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 831 obf: d.run.J
// 831 obf: d.run
export class run {
    private constructor() {}

    // 831 obf: d.run._qf
    static service: () => void = method_6373;

    // 831 obf: d.run._gpz
    // 831 obf: d.run.n
    static method_6072(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8514.configGroup = arg0;
        field_8540[0] = arg1 as number;
        (field_8514.configIds as number[] | undefined) = field_8540;
        field_8514.buildLevel = arg3;
        field_8514.workerId = arg2;
        postMessage(field_8514);
        method_6377(arg2, field_8518);
        field_8514.configIds = undefined;
    }

    // 831 obf: d.run._gqb
    // 831 obf: d.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8514.configGroup = arg0;
        (field_8514.configIds as number[] | undefined) = arg1;
        field_8514.buildLevel = arg3;
        field_8514.workerId = arg2;
        postMessage(field_8514);
        method_6377(arg2, field_8518);
        field_8514.configIds = undefined;
    }

    // 831 obf: d.run._btp
    // 831 obf: d.run.C
    static method_5805(arg0: unknown, arg1: number, arg2: number): void {
        field_8515.workerId = arg1;
        field_8515.materialIDList = arg0;
        field_8515.buildLevel = arg2;
        postMessage(field_8515);
        method_6377(arg1, field_8519);
        field_8515.materialIDList = undefined;
    }

    // 831 obf: d.run._gqc
    // 831 obf: d.run.i
    static method_5806(): number {
        return field_8522;
    }
}
