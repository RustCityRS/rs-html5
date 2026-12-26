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

// 858 obf: f.run.k
let method_5194: (
    arg0: {
        // 858 obf: f._gpr
        workerId: number;
        // 858 obf: f.status
        status: number;
    },
    arg1: number
) => void;
// 858 obf: f.run.P
let method_5195: (arg0: number) => void;
// 858 obf: f.run.G
let field_6724: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 858 obf: f.run.M
let method_5196: (arg0: number) => boolean;
// 858 obf: f.run.x
let field_6725: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 858 obf: f.run.b
let method_5197: () => void;
// 858 obf: f.run.F
let field_6726: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 858 obf: f.run.y
let field_6727: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 858 obf: f.run.B
let field_6728: number;

BufferHeap.init(0xa00000);
// 858 obf: f.run.O
const field_6729 = 0;
// 858 obf: f.run.z
const field_6730 = 1;
// 858 obf: f.run.s
const field_6731 = 2;

// 858 obf: f.run.c
const field_6733 = false;
// 858 obf: f.run.t
let field_6734: number;
// 858 obf: f.run.g
let field_6735 = 0;
// 858 obf: f.run.Q
const field_6736: ({ status: number } | undefined)[] = [];
// 858 obf: f.run.q
let field_6737: number | undefined;
// 858 obf: f.run.H
let field_6738: number;
// 858 obf: f.run.o
let field_6739 = 0;
let field_6740 = 0;
// 858 obf: f.run.r
let field_6741 = 0;
// 858 obf: f.run.e
let field_6742 = 0;
// 858 obf: f.run.v
let field_6743 = 0;
// 858 obf: f.run.h
let field_6744 = 0;
// 858 obf: f.run.B
field_6728 = 0;
// 858 obf: f.run.K
const field_6745 = 0;
// 858 obf: f.run.A
const field_6746: unknown[] = [];
// 858 obf: f.run.postMessage
self.postMessage = BrowserRuntime.method_4259(self, 'postMessage');
// 858 obf: f.run.L
const field_6747 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.LOG,
    // 858 obf: f.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 858 obf: f.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_6747.logMessage = arg0;
    self.postMessage(field_6747);
};
// 858 obf: f.run.I
const field_6748 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.ERROR,
    // 858 obf: f.run.stack
    stack: null,
    // 858 obf: f.run._gpr
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 858 obf: f.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 858 obf: f.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_6748.stack = arg0.stack;
    field_6748.workerId = arg1!;
    self.postMessage(field_6748);
};
// 858 obf: f.run.N
let field_6749 = -1;
// 858 obf: f.run.d
let field_6750 = -1;
// 858 obf: f.run.B
field_6728 = 0;
// 858 obf: f.run.m
let field_6751 = 0;

// 858 obf: f.run.a
const method_5198 = (): void => {
    if (field_6735 === 0 && field_6749 !== -1) {
        field_6728 += Date.now() - field_6749;
        field_6749 = -1;
    } else if (field_6735 > 0) {
        field_6750 = Date.now();
    } else {
        throw new Error('1800 ' + field_6735);
    }

    clearInterval(field_6737);
    field_6737 = undefined;
};

// 858 obf: f.run.D
const method_5199 = () => {
    if (field_6735 > 0 && field_6750 !== -1) {
        field_6751 += Date.now() - field_6750;
        field_6750 = -1;
    }
    if (field_6735 > 0 && field_6749 === -1) {
        field_6749 = Date.now();
    }
    if (field_6735 < 0) {
        throw new Error('1801 ' + field_6735);
    }
    if (field_6737 !== undefined) {
        return;
    }
    field_6737 = setInterval(method_5197, 5);
};

// 858 obf: f.run.E
const method_5200 = (arg0: number): string => {
    const var1 = field_6736[arg0];
    return 'Worker ' + field_6734 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 858 obf: f.run.l
const method_5201 = (arg0: number, arg1: number): void => {
    const var1 = field_6736[arg0];
    var1!.status = arg1;
};

// 858 obf: f.run.onmessage
self.onmessage = (arg0: {
    // 858 obf: f.data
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
        if (var7 === AssetWorkerMessage.field_6073) {
            method_5195(var5.threadIndex);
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
                    field_5895: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_6016: unknown;
                    field_6017: unknown;
                    field_6018: number;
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
                        // 858 obf: f._qkm
                        method_4259<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 858 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_6075) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_6736[var5.workerId];
            method_5201(var5.workerId, field_6729);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_5196(var5.workerId) && field_6736[var5.workerId]!.status === field_6729) {
                method_5199();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_6736[var5.workerId];
            method_5201(var5.workerId, field_6729);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_4628(var8, var5.buildLevel);
            if (!method_5196(var5.workerId) && field_6736[var5.workerId]!.status === field_6729) {
                method_5199();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_5194 as ((arg0: unknown, arg1: number) => void) & typeof method_5194)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_5194 as ((arg0: unknown, arg1: number) => void) & typeof method_5194)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_5194 as ((arg0: unknown, arg1: number) => void) & typeof method_5194)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_5194 as ((arg0: unknown, arg1: number) => void) & typeof method_5194)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_5194 as ((arg0: unknown, arg1: number) => void) & typeof method_5194)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_6742 += Date.now() - var6;
    }
};

// 858 obf: f.run.k
method_5194 = (arg0, arg1: number): void => {
    field_6735++;
    method_5199();
    if (field_6736[arg1] === undefined) {
        field_6736[arg1] = arg0;
        arg0.workerId = arg1;
        method_5201(arg1, field_6729);
        method_5196(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 858 obf: f.run.P
method_5195 = (arg0: number): void => {
    field_6734 = arg0;
    field_6724.threadIndex = field_6734;
    field_6725.threadIndex = field_6734;
    field_6726.threadIndex = field_6734;
    field_6727.threadIndex = field_6734;
    field_6741 = Date.now();
    field_6738 = field_6741;
    field_6744 = Math.floor(field_6741 / 1e3);
};
// 858 obf: f.run.G
field_6724 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.COMPLETE,
    // 858 obf: f.run._gge
    threadIndex: -1,
    // 858 obf: f.run._gpr
    workerId: -1,
    // 858 obf: f.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 858 obf: f.run.M
method_5196 = (arg0: number): boolean => {
    const var1 = field_6736[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_6729) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_6724.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_6724.result = (var3 as typeof var3 & { field_5887: unknown }).field_5887;
    self.postMessage(field_6724, (var3 as typeof var3 & { field_5888: string }).field_5888);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_6736[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_6724.result = undefined;
    if (field_6735 === 0) {
        throw new Error('1804 ');
    }
    field_6735--;
    return true;
};
// 858 obf: f.run.x
field_6725 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.field_6074,
    // 858 obf: f.run._gge
    threadIndex: -1,
    // 858 obf: f.run._gpv
    ticksPerSecond: -1,
    // 858 obf: f.run.activity
    activity: -1
};

// 858 obf: f.run.b
method_5197 = (): void => {
    try {
        const var1 = Date.now();
        if (field_6738 < var1 - 1e3) {
            field_6739 = Math.floor((field_6740 * 1e3) / (var1 - field_6738));
            field_6740 = 0;
            field_6738 = var1;
            if (field_6744 < Math.floor(var1 / 1e3) - 10) {
                field_6741 = var1;
                field_6742 = 0;
                field_6743 = 0;
                field_6744 = Math.floor(var1 / 1e3);
            }
            const var2 = field_6743 + field_6742;
            const var3 = Math.floor((var2 / (Date.now() - field_6741)) * 100);
            field_6725.ticksPerSecond = field_6739;
            field_6725.activity = var3;
            self.postMessage(field_6725);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_6736.length; var5++) {
            var4 = method_5196(var5) && var4;
        }
        if (var4) {
            method_5198();
        }
        field_6743 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 858 obf: f.run.F
field_6726 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 858 obf: f.run._gge
    threadIndex: -1,
    // 858 obf: f.run._ero
    configGroup: -1,
    // 858 obf: f.run._gpw
    configIds: undefined,
    // 858 obf: f.run._gpy
    buildLevel: -1,
    // 858 obf: f.run._gpr
    workerId: -1
};
// 858 obf: f.run.u
const field_6752 = [0];

// 858 obf: f.run.y
field_6727 = {
    // 858 obf: f.run._cr
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 858 obf: f.run._gge
    threadIndex: -1,
    // 858 obf: f.run._gpr
    workerId: -1,
    // 858 obf: f.run.materialIDList
    materialIDList: undefined,
    // 858 obf: f.run._gpy
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 858 obf: f.run.J
// 858 obf: f.run
export class run {
    private constructor() {}

    // 858 obf: f.run._qf
    static service: () => void = method_5197;

    // 858 obf: f.run._gpz
    // 858 obf: f.run.n
    static method_4896(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_6726.configGroup = arg0;
        field_6752[0] = arg1 as number;
        (field_6726.configIds as number[] | undefined) = field_6752;
        field_6726.buildLevel = arg3;
        field_6726.workerId = arg2;
        postMessage(field_6726);
        method_5201(arg2, field_6730);
        field_6726.configIds = undefined;
    }

    // 858 obf: f.run._gqb
    // 858 obf: f.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_6726.configGroup = arg0;
        (field_6726.configIds as number[] | undefined) = arg1;
        field_6726.buildLevel = arg3;
        field_6726.workerId = arg2;
        postMessage(field_6726);
        method_5201(arg2, field_6730);
        field_6726.configIds = undefined;
    }

    // 858 obf: f.run._btp
    // 858 obf: f.run.C
    static method_4629(arg0: unknown, arg1: number, arg2: number): void {
        field_6727.workerId = arg1;
        field_6727.materialIDList = arg0;
        field_6727.buildLevel = arg2;
        postMessage(field_6727);
        method_5201(arg1, field_6731);
        field_6727.materialIDList = undefined;
    }

    // 858 obf: f.run._gqc
    // 858 obf: f.run.i
    static method_4630(): number {
        return field_6734;
    }
}
