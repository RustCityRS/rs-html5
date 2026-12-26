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

// 789 obf: e.run.k
let method_6238: (
    arg0: {
        // 789 obf: e._ene
        workerId: number;
        // 789 obf: e.status
        status: number;
    },
    arg1: number
) => void;
// 789 obf: e.run.P
let method_6239: (arg0: number) => void;
// 789 obf: e.run.G
let field_8241: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 789 obf: e.run.M
let method_6240: (arg0: number) => boolean;
// 789 obf: e.run.x
let field_8242: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 789 obf: e.run.b
let method_6241: () => void;
// 789 obf: e.run.F
let field_8243: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 789 obf: e.run.y
let field_8244: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 789 obf: e.run.B
let field_8245: number;

BufferHeap.init(0xa00000);
// 789 obf: e.run.O
const field_8246 = 0;
// 789 obf: e.run.z
const field_8247 = 1;
// 789 obf: e.run.s
const field_8248 = 2;

// 789 obf: e.run.c
const field_8250 = false;
// 789 obf: e.run.t
let field_8251: number;
// 789 obf: e.run.g
let field_8252 = 0;
// 789 obf: e.run.Q
const field_8253: ({ status: number } | undefined)[] = [];
// 789 obf: e.run.q
let field_8254: number | undefined;
// 789 obf: e.run.H
let field_8255: number;
// 789 obf: e.run.o
let field_8256 = 0;
let field_8257 = 0;
// 789 obf: e.run.r
let field_8258 = 0;
// 789 obf: e.run.e
let field_8259 = 0;
// 789 obf: e.run.v
let field_8260 = 0;
// 789 obf: e.run.h
let field_8261 = 0;
// 789 obf: e.run.B
field_8245 = 0;
// 789 obf: e.run.K
const field_8262 = 0;
// 789 obf: e.run.A
const field_8263: unknown[] = [];
// 789 obf: e.run.postMessage
self.postMessage = BrowserRuntime.method_5312(self, 'postMessage');
// 789 obf: e.run.L
const field_8264 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.LOG,
    // 789 obf: e.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 789 obf: e.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8264.logMessage = arg0;
    self.postMessage(field_8264);
};
// 789 obf: e.run.I
const field_8265 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.ERROR,
    // 789 obf: e.run.stack
    stack: null,
    // 789 obf: e.run._ene
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 789 obf: e.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 789 obf: e.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8265.stack = arg0.stack;
    field_8265.workerId = arg1!;
    self.postMessage(field_8265);
};
// 789 obf: e.run.N
let field_8266 = -1;
// 789 obf: e.run.d
let field_8267 = -1;
// 789 obf: e.run.B
field_8245 = 0;
// 789 obf: e.run.m
let field_8268 = 0;

// 789 obf: e.run.a
const method_6242 = (): void => {
    if (field_8252 === 0 && field_8266 !== -1) {
        field_8245 += Date.now() - field_8266;
        field_8266 = -1;
    } else if (field_8252 > 0) {
        field_8267 = Date.now();
    } else {
        throw new Error('1800 ' + field_8252);
    }

    clearInterval(field_8254);
    field_8254 = undefined;
};

// 789 obf: e.run.D
const method_6243 = () => {
    if (field_8252 > 0 && field_8267 !== -1) {
        field_8268 += Date.now() - field_8267;
        field_8267 = -1;
    }
    if (field_8252 > 0 && field_8266 === -1) {
        field_8266 = Date.now();
    }
    if (field_8252 < 0) {
        throw new Error('1801 ' + field_8252);
    }
    if (field_8254 !== undefined) {
        return;
    }
    field_8254 = setInterval(method_6241, 5);
};

// 789 obf: e.run.E
const method_6244 = (arg0: number): string => {
    const var1 = field_8253[arg0];
    return 'Worker ' + field_8251 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 789 obf: e.run.l
const method_6245 = (arg0: number, arg1: number): void => {
    const var1 = field_8253[arg0];
    var1!.status = arg1;
};

// 789 obf: e.run.onmessage
self.onmessage = (arg0: {
    // 789 obf: e.data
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
        if (var7 === AssetWorkerMessage.field_7590) {
            method_6239(var5.threadIndex);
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
                    field_7416: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7536: unknown;
                    field_7537: unknown;
                    field_7538: number;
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
                        // 789 obf: e._qkm
                        method_5312<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 789 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7592) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8253[var5.workerId];
            method_6245(var5.workerId, field_8246);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6240(var5.workerId) && field_8253[var5.workerId]!.status === field_8246) {
                method_6243();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8253[var5.workerId];
            method_6245(var5.workerId, field_8246);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5678(var8, var5.buildLevel);
            if (!method_6240(var5.workerId) && field_8253[var5.workerId]!.status === field_8246) {
                method_6243();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6238 as ((arg0: unknown, arg1: number) => void) & typeof method_6238)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6238 as ((arg0: unknown, arg1: number) => void) & typeof method_6238)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6238 as ((arg0: unknown, arg1: number) => void) & typeof method_6238)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6238 as ((arg0: unknown, arg1: number) => void) & typeof method_6238)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6238 as ((arg0: unknown, arg1: number) => void) & typeof method_6238)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8259 += Date.now() - var6;
    }
};

// 789 obf: e.run.k
method_6238 = (arg0, arg1: number): void => {
    field_8252++;
    method_6243();
    if (field_8253[arg1] === undefined) {
        field_8253[arg1] = arg0;
        arg0.workerId = arg1;
        method_6245(arg1, field_8246);
        method_6240(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 789 obf: e.run.P
method_6239 = (arg0: number): void => {
    field_8251 = arg0;
    field_8241.threadIndex = field_8251;
    field_8242.threadIndex = field_8251;
    field_8243.threadIndex = field_8251;
    field_8244.threadIndex = field_8251;
    field_8258 = Date.now();
    field_8255 = field_8258;
    field_8261 = Math.floor(field_8258 / 1e3);
};
// 789 obf: e.run.G
field_8241 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.COMPLETE,
    // 789 obf: e.run._eir
    threadIndex: -1,
    // 789 obf: e.run._ene
    workerId: -1,
    // 789 obf: e.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 789 obf: e.run.M
method_6240 = (arg0: number): boolean => {
    const var1 = field_8253[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8246) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8241.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8241.result = (var3 as typeof var3 & { field_7408: unknown }).field_7408;
    self.postMessage(field_8241, (var3 as typeof var3 & { field_7409: string }).field_7409);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8253[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8241.result = undefined;
    if (field_8252 === 0) {
        throw new Error('1804 ');
    }
    field_8252--;
    return true;
};
// 789 obf: e.run.x
field_8242 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.field_7591,
    // 789 obf: e.run._eir
    threadIndex: -1,
    // 789 obf: e.run._enj
    ticksPerSecond: -1,
    // 789 obf: e.run.activity
    activity: -1
};

// 789 obf: e.run.b
method_6241 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8255 < var1 - 1e3) {
            field_8256 = Math.floor((field_8257 * 1e3) / (var1 - field_8255));
            field_8257 = 0;
            field_8255 = var1;
            if (field_8261 < Math.floor(var1 / 1e3) - 10) {
                field_8258 = var1;
                field_8259 = 0;
                field_8260 = 0;
                field_8261 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8260 + field_8259;
            const var3 = Math.floor((var2 / (Date.now() - field_8258)) * 100);
            field_8242.ticksPerSecond = field_8256;
            field_8242.activity = var3;
            self.postMessage(field_8242);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8253.length; var5++) {
            var4 = method_6240(var5) && var4;
        }
        if (var4) {
            method_6242();
        }
        field_8260 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 789 obf: e.run.F
field_8243 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 789 obf: e.run._eir
    threadIndex: -1,
    // 789 obf: e.run._dsv
    configGroup: -1,
    // 789 obf: e.run._enl
    configIds: undefined,
    // 789 obf: e.run._enn
    buildLevel: -1,
    // 789 obf: e.run._ene
    workerId: -1
};
// 789 obf: e.run.u
const field_8269 = [0];

// 789 obf: e.run.y
field_8244 = {
    // 789 obf: e.run._dyn
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 789 obf: e.run._eir
    threadIndex: -1,
    // 789 obf: e.run._ene
    workerId: -1,
    // 789 obf: e.run.materialIDList
    materialIDList: undefined,
    // 789 obf: e.run._enn
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 789 obf: e.run.J
// 789 obf: e.run
export class run {
    private constructor() {}

    // 789 obf: e.run._qf
    static service: () => void = method_6241;

    // 789 obf: e.run._gpz
    // 789 obf: e.run.n
    static method_5940(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8243.configGroup = arg0;
        field_8269[0] = arg1 as number;
        (field_8243.configIds as number[] | undefined) = field_8269;
        field_8243.buildLevel = arg3;
        field_8243.workerId = arg2;
        postMessage(field_8243);
        method_6245(arg2, field_8247);
        field_8243.configIds = undefined;
    }

    // 789 obf: e.run._gqb
    // 789 obf: e.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8243.configGroup = arg0;
        (field_8243.configIds as number[] | undefined) = arg1;
        field_8243.buildLevel = arg3;
        field_8243.workerId = arg2;
        postMessage(field_8243);
        method_6245(arg2, field_8247);
        field_8243.configIds = undefined;
    }

    // 789 obf: e.run._btp
    // 789 obf: e.run.C
    static method_5679(arg0: unknown, arg1: number, arg2: number): void {
        field_8244.workerId = arg1;
        field_8244.materialIDList = arg0;
        field_8244.buildLevel = arg2;
        postMessage(field_8244);
        method_6245(arg1, field_8248);
        field_8244.materialIDList = undefined;
    }

    // 789 obf: e.run._gqc
    // 789 obf: e.run.i
    static method_5680(): number {
        return field_8251;
    }
}
