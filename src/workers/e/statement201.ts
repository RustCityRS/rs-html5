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

// 780 obf: e.run.k
let method_6127: (
    arg0: {
        // 780 obf: e._elk
        workerId: number;
        // 780 obf: e.status
        status: number;
    },
    arg1: number
) => void;
// 780 obf: e.run.P
let method_6128: (arg0: number) => void;
// 780 obf: e.run.G
let field_8104: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 780 obf: e.run.M
let method_6129: (arg0: number) => boolean;
// 780 obf: e.run.x
let field_8105: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 780 obf: e.run.b
let method_6130: () => void;
// 780 obf: e.run.F
let field_8106: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 780 obf: e.run.y
let field_8107: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 780 obf: e.run.B
let field_8108: number;

BufferHeap.init(0xa00000);
// 780 obf: e.run.O
const field_8109 = 0;
// 780 obf: e.run.z
const field_8110 = 1;
// 780 obf: e.run.s
const field_8111 = 2;

// 780 obf: e.run.c
const field_8113 = false;
// 780 obf: e.run.t
let field_8114: number;
// 780 obf: e.run.g
let field_8115 = 0;
// 780 obf: e.run.Q
const field_8116: ({ status: number } | undefined)[] = [];
// 780 obf: e.run.q
let field_8117: number | undefined;
// 780 obf: e.run.H
let field_8118: number;
// 780 obf: e.run.o
let field_8119 = 0;
let field_8120 = 0;
// 780 obf: e.run.r
let field_8121 = 0;
// 780 obf: e.run.e
let field_8122 = 0;
// 780 obf: e.run.v
let field_8123 = 0;
// 780 obf: e.run.h
let field_8124 = 0;
// 780 obf: e.run.B
field_8108 = 0;
// 780 obf: e.run.K
const field_8125 = 0;
// 780 obf: e.run.A
const field_8126: unknown[] = [];
// 780 obf: e.run.postMessage
self.postMessage = BrowserRuntime.method_5199(self, 'postMessage');
// 780 obf: e.run.L
const field_8127 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.LOG,
    // 780 obf: e.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 780 obf: e.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8127.logMessage = arg0;
    self.postMessage(field_8127);
};
// 780 obf: e.run.I
const field_8128 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.ERROR,
    // 780 obf: e.run.stack
    stack: null,
    // 780 obf: e.run._elk
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 780 obf: e.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 780 obf: e.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8128.stack = arg0.stack;
    field_8128.workerId = arg1!;
    self.postMessage(field_8128);
};
// 780 obf: e.run.N
let field_8129 = -1;
// 780 obf: e.run.d
let field_8130 = -1;
// 780 obf: e.run.B
field_8108 = 0;
// 780 obf: e.run.m
let field_8131 = 0;

// 780 obf: e.run.a
const method_6131 = (): void => {
    if (field_8115 === 0 && field_8129 !== -1) {
        field_8108 += Date.now() - field_8129;
        field_8129 = -1;
    } else if (field_8115 > 0) {
        field_8130 = Date.now();
    } else {
        throw new Error('1800 ' + field_8115);
    }

    clearInterval(field_8117);
    field_8117 = undefined;
};

// 780 obf: e.run.D
const method_6132 = () => {
    if (field_8115 > 0 && field_8130 !== -1) {
        field_8131 += Date.now() - field_8130;
        field_8130 = -1;
    }
    if (field_8115 > 0 && field_8129 === -1) {
        field_8129 = Date.now();
    }
    if (field_8115 < 0) {
        throw new Error('1801 ' + field_8115);
    }
    if (field_8117 !== undefined) {
        return;
    }
    field_8117 = setInterval(method_6130, 5);
};

// 780 obf: e.run.E
const method_6133 = (arg0: number): string => {
    const var1 = field_8116[arg0];
    return 'Worker ' + field_8114 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 780 obf: e.run.l
const method_6134 = (arg0: number, arg1: number): void => {
    const var1 = field_8116[arg0];
    var1!.status = arg1;
};

// 780 obf: e.run.onmessage
self.onmessage = (arg0: {
    // 780 obf: e.data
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
        if (var7 === AssetWorkerMessage.field_7453) {
            method_6128(var5.threadIndex);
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
                    field_7277: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7398: unknown;
                    field_7399: unknown;
                    field_7400: number;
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
                        // 780 obf: e._qkm
                        method_5199<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 780 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7455) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8116[var5.workerId];
            method_6134(var5.workerId, field_8109);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6129(var5.workerId) && field_8116[var5.workerId]!.status === field_8109) {
                method_6132();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8116[var5.workerId];
            method_6134(var5.workerId, field_8109);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5566(var8, var5.buildLevel);
            if (!method_6129(var5.workerId) && field_8116[var5.workerId]!.status === field_8109) {
                method_6132();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6127 as ((arg0: unknown, arg1: number) => void) & typeof method_6127)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6127 as ((arg0: unknown, arg1: number) => void) & typeof method_6127)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6127 as ((arg0: unknown, arg1: number) => void) & typeof method_6127)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6127 as ((arg0: unknown, arg1: number) => void) & typeof method_6127)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6127 as ((arg0: unknown, arg1: number) => void) & typeof method_6127)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8122 += Date.now() - var6;
    }
};

// 780 obf: e.run.k
method_6127 = (arg0, arg1: number): void => {
    field_8115++;
    method_6132();
    if (field_8116[arg1] === undefined) {
        field_8116[arg1] = arg0;
        arg0.workerId = arg1;
        method_6134(arg1, field_8109);
        method_6129(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 780 obf: e.run.P
method_6128 = (arg0: number): void => {
    field_8114 = arg0;
    field_8104.threadIndex = field_8114;
    field_8105.threadIndex = field_8114;
    field_8106.threadIndex = field_8114;
    field_8107.threadIndex = field_8114;
    field_8121 = Date.now();
    field_8118 = field_8121;
    field_8124 = Math.floor(field_8121 / 1e3);
};
// 780 obf: e.run.G
field_8104 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.COMPLETE,
    // 780 obf: e.run._egr
    threadIndex: -1,
    // 780 obf: e.run._elk
    workerId: -1,
    // 780 obf: e.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 780 obf: e.run.M
method_6129 = (arg0: number): boolean => {
    const var1 = field_8116[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8109) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8104.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8104.result = (var3 as typeof var3 & { field_7269: unknown }).field_7269;
    self.postMessage(field_8104, (var3 as typeof var3 & { field_7270: string }).field_7270);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8116[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8104.result = undefined;
    if (field_8115 === 0) {
        throw new Error('1804 ');
    }
    field_8115--;
    return true;
};
// 780 obf: e.run.x
field_8105 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.field_7454,
    // 780 obf: e.run._egr
    threadIndex: -1,
    // 780 obf: e.run._elq
    ticksPerSecond: -1,
    // 780 obf: e.run.activity
    activity: -1
};

// 780 obf: e.run.b
method_6130 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8118 < var1 - 1e3) {
            field_8119 = Math.floor((field_8120 * 1e3) / (var1 - field_8118));
            field_8120 = 0;
            field_8118 = var1;
            if (field_8124 < Math.floor(var1 / 1e3) - 10) {
                field_8121 = var1;
                field_8122 = 0;
                field_8123 = 0;
                field_8124 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8123 + field_8122;
            const var3 = Math.floor((var2 / (Date.now() - field_8121)) * 100);
            field_8105.ticksPerSecond = field_8119;
            field_8105.activity = var3;
            self.postMessage(field_8105);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8116.length; var5++) {
            var4 = method_6129(var5) && var4;
        }
        if (var4) {
            method_6131();
        }
        field_8123 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 780 obf: e.run.F
field_8106 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 780 obf: e.run._egr
    threadIndex: -1,
    // 780 obf: e.run._dsd
    configGroup: -1,
    // 780 obf: e.run._els
    configIds: undefined,
    // 780 obf: e.run._elt
    buildLevel: -1,
    // 780 obf: e.run._elk
    workerId: -1
};
// 780 obf: e.run.u
const field_8132 = [0];

// 780 obf: e.run.y
field_8107 = {
    // 780 obf: e.run._dxd
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 780 obf: e.run._egr
    threadIndex: -1,
    // 780 obf: e.run._elk
    workerId: -1,
    // 780 obf: e.run.materialIDList
    materialIDList: undefined,
    // 780 obf: e.run._elt
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 780 obf: e.run.J
// 780 obf: e.run
export class run {
    private constructor() {}

    // 780 obf: e.run._qf
    static service: () => void = method_6130;

    // 780 obf: e.run._gpz
    // 780 obf: e.run.n
    static method_5829(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8106.configGroup = arg0;
        field_8132[0] = arg1 as number;
        (field_8106.configIds as number[] | undefined) = field_8132;
        field_8106.buildLevel = arg3;
        field_8106.workerId = arg2;
        postMessage(field_8106);
        method_6134(arg2, field_8110);
        field_8106.configIds = undefined;
    }

    // 780 obf: e.run._gqb
    // 780 obf: e.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8106.configGroup = arg0;
        (field_8106.configIds as number[] | undefined) = arg1;
        field_8106.buildLevel = arg3;
        field_8106.workerId = arg2;
        postMessage(field_8106);
        method_6134(arg2, field_8110);
        field_8106.configIds = undefined;
    }

    // 780 obf: e.run._btp
    // 780 obf: e.run.C
    static method_5567(arg0: unknown, arg1: number, arg2: number): void {
        field_8107.workerId = arg1;
        field_8107.materialIDList = arg0;
        field_8107.buildLevel = arg2;
        postMessage(field_8107);
        method_6134(arg1, field_8111);
        field_8107.materialIDList = undefined;
    }

    // 780 obf: e.run._gqc
    // 780 obf: e.run.i
    static method_5568(): number {
        return field_8114;
    }
}
