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

// 783 obf: e.run.k
let method_6154: (
    arg0: {
        // 783 obf: e._ekt
        workerId: number;
        // 783 obf: e.status
        status: number;
    },
    arg1: number
) => void;
// 783 obf: e.run.P
let method_6155: (arg0: number) => void;
// 783 obf: e.run.G
let field_8132: { messageType: number; threadIndex: number; workerId: number; result: unknown };
// 783 obf: e.run.M
let method_6156: (arg0: number) => boolean;
// 783 obf: e.run.x
let field_8133: { messageType: 3; threadIndex: number; ticksPerSecond: number; activity: number };
// 783 obf: e.run.b
let method_6157: () => void;
// 783 obf: e.run.F
let field_8134: { messageType: 4; threadIndex: number; configGroup: number; configIds: undefined; buildLevel: number; workerId: number };
// 783 obf: e.run.y
let field_8135: { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 783 obf: e.run.B
let field_8136: number;

BufferHeap.init(0xa00000);
// 783 obf: e.run.O
const field_8137 = 0;
// 783 obf: e.run.z
const field_8138 = 1;
// 783 obf: e.run.s
const field_8139 = 2;

// 783 obf: e.run.c
const field_8141 = false;
// 783 obf: e.run.t
let field_8142: number;
// 783 obf: e.run.g
let field_8143 = 0;
// 783 obf: e.run.Q
const field_8144: ({ status: number } | undefined)[] = [];
// 783 obf: e.run.q
let field_8145: number | undefined;
// 783 obf: e.run.H
let field_8146: number;
// 783 obf: e.run.o
let field_8147 = 0;
let field_8148 = 0;
// 783 obf: e.run.r
let field_8149 = 0;
// 783 obf: e.run.e
let field_8150 = 0;
// 783 obf: e.run.v
let field_8151 = 0;
// 783 obf: e.run.h
let field_8152 = 0;
// 783 obf: e.run.B
field_8136 = 0;
// 783 obf: e.run.K
const field_8153 = 0;
// 783 obf: e.run.A
const field_8154: unknown[] = [];
// 783 obf: e.run.postMessage
self.postMessage = BrowserRuntime.method_5229(self, 'postMessage');
// 783 obf: e.run.L
const field_8155 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.LOG,
    // 783 obf: e.run.logMessage
    logMessage: null
} as { messageType: number; logMessage: unknown };

// 783 obf: e.console.log
(console as typeof console & { log: (arg0: unknown) => void }).log = (arg0: unknown): void => {
    field_8155.logMessage = arg0;
    self.postMessage(field_8155);
};
// 783 obf: e.run.I
const field_8156 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.ERROR,
    // 783 obf: e.run.stack
    stack: null,
    // 783 obf: e.run._ekt
    workerId: -1
} as { messageType: number; stack: unknown; workerId: number };

// 783 obf: e.console.error
(
    console as typeof console & {
        error: (
            arg0: {
                // 783 obf: e.stack
                stack: unknown;
            },
            arg1?: number
        ) => void;
    }
).error = (arg0, arg1?: number): void => {
    field_8156.stack = arg0.stack;
    field_8156.workerId = arg1!;
    self.postMessage(field_8156);
};
// 783 obf: e.run.N
let field_8157 = -1;
// 783 obf: e.run.d
let field_8158 = -1;
// 783 obf: e.run.B
field_8136 = 0;
// 783 obf: e.run.m
let field_8159 = 0;

// 783 obf: e.run.a
const method_6158 = (): void => {
    if (field_8143 === 0 && field_8157 !== -1) {
        field_8136 += Date.now() - field_8157;
        field_8157 = -1;
    } else if (field_8143 > 0) {
        field_8158 = Date.now();
    } else {
        throw new Error('1800 ' + field_8143);
    }

    clearInterval(field_8145);
    field_8145 = undefined;
};

// 783 obf: e.run.D
const method_6159 = () => {
    if (field_8143 > 0 && field_8158 !== -1) {
        field_8159 += Date.now() - field_8158;
        field_8158 = -1;
    }
    if (field_8143 > 0 && field_8157 === -1) {
        field_8157 = Date.now();
    }
    if (field_8143 < 0) {
        throw new Error('1801 ' + field_8143);
    }
    if (field_8145 !== undefined) {
        return;
    }
    field_8145 = setInterval(method_6157, 5);
};

// 783 obf: e.run.E
const method_6160 = (arg0: number): string => {
    const var1 = field_8144[arg0];
    return 'Worker ' + field_8142 + ': ' + (var1 as typeof var1 & { name: string }).name + ' ' + var1!.status;
};

// 783 obf: e.run.l
const method_6161 = (arg0: number, arg1: number): void => {
    const var1 = field_8144[arg0];
    var1!.status = arg1;
};

// 783 obf: e.run.onmessage
self.onmessage = (arg0: {
    // 783 obf: e.data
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
        if (var7 === AssetWorkerMessage.field_7481) {
            method_6155(var5.threadIndex);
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
                    field_7308: unknown;
                    billboardCount: number;
                    billboardTypes: unknown;
                }
            );
        } else if (var7 === AssetWorkerMessage.PARTICLES) {
            ParticleManager.init(
                var5.particleSnapshot as {
                    js5ResourceProvider: unknown;
                    configParticleJs5: unknown;
                    field_7428: unknown;
                    field_7429: unknown;
                    field_7430: number;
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
                        // 783 obf: e._qkm
                        method_5229<T extends object, K extends keyof T>(target: T, key: K): T[K];

                        // 783 mapped synthetic member
                        requireJS_logConstructionCounts: () => string;
                    }
                ).requireJS_logConstructionCounts()
            );
        } else if (var7 === AssetWorkerMessage.field_7483) {
        } else if (var7 === AssetWorkerMessage.CONFIG_LIST) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8144[var5.workerId];
            method_6161(var5.workerId, field_8137);
            var1!.receiveConfigList(run, var5.buildLevel, var5.configList);
            if (!method_6156(var5.workerId) && field_8144[var5.workerId]!.status === field_8137) {
                method_6159();
            }
        } else if (var7 === AssetWorkerMessage.TEXTURE_ATLASES) {
            (var1 as BuildNPCWorker | { status: number } | undefined) = field_8144[var5.workerId];
            method_6161(var5.workerId, field_8137);
            const var8 = (TextureAtlasesInfo as ((arg0: unknown) => TextureAtlasesInfo) & typeof TextureAtlasesInfo)(
                var5.textureAtlasesInfo
            );
            var1!.method_5594(var8, var5.buildLevel);
            if (!method_6156(var5.workerId) && field_8144[var5.workerId]!.status === field_8137) {
                method_6159();
            }
        } else if (var7 === AssetWorkerMessage.BUILD_SINGLE_LOCATION) {
            (method_6154 as ((arg0: unknown, arg1: number) => void) & typeof method_6154)(
                (
                    BuildSingleLocationWorker as ((arg0: { request: unknown }) => BuildSingleLocationWorker) &
                        typeof BuildSingleLocationWorker
                )({ request: var5.request }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_TERRAIN) {
            (method_6154 as ((arg0: unknown, arg1: number) => void) & typeof method_6154)(
                (BuildTerrainWorker as ((arg0: { request: unknown }) => BuildTerrainWorker) & typeof BuildTerrainWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_ANIMATION) {
            (method_6154 as ((arg0: unknown, arg1: number) => void) & typeof method_6154)(
                (BuildAnimationWorker as ((arg0: { request: unknown }) => BuildAnimationWorker) & typeof BuildAnimationWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_WATER) {
            (method_6154 as ((arg0: unknown, arg1: number) => void) & typeof method_6154)(
                (BuildWaterWorker as ((arg0: { request: unknown }) => BuildWaterWorker) & typeof BuildWaterWorker)({
                    request: var5.request
                }),
                var5.workerId
            );
        } else if (var7 === AssetWorkerMessage.BUILD_NPC_MODEL) {
            (method_6154 as ((arg0: unknown, arg1: number) => void) & typeof method_6154)(
                (BuildNPCWorker as ((arg0: { request: unknown }) => BuildNPCWorker) & typeof BuildNPCWorker)({ request: var5.request }),
                var5.workerId
            );
        } else {
            throw new Error('1802 ' + var7);
        }

        field_8150 += Date.now() - var6;
    }
};

// 783 obf: e.run.k
method_6154 = (arg0, arg1: number): void => {
    field_8143++;
    method_6159();
    if (field_8144[arg1] === undefined) {
        field_8144[arg1] = arg0;
        arg0.workerId = arg1;
        method_6161(arg1, field_8137);
        method_6156(arg1);
    } else {
        throw new Error('1803 ');
    }
};

// 783 obf: e.run.P
method_6155 = (arg0: number): void => {
    field_8142 = arg0;
    field_8132.threadIndex = field_8142;
    field_8133.threadIndex = field_8142;
    field_8134.threadIndex = field_8142;
    field_8135.threadIndex = field_8142;
    field_8149 = Date.now();
    field_8146 = field_8149;
    field_8152 = Math.floor(field_8149 / 1e3);
};
// 783 obf: e.run.G
field_8132 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.COMPLETE,
    // 783 obf: e.run._egf
    threadIndex: -1,
    // 783 obf: e.run._ekt
    workerId: -1,
    // 783 obf: e.run.result
    result: undefined
} as { messageType: number; threadIndex: number; workerId: number; result: unknown };

// 783 obf: e.run.M
method_6156 = (arg0: number): boolean => {
    const var1 = field_8144[arg0];
    if (var1 === undefined) {
        return true;
    }
    if (var1.status !== field_8137) {
        return true;
    }
    const var2 = (var1 as typeof var1 & { name: unknown }).name;
    const var3 = (var1 as typeof var1 & { service: (arg0: typeof run, arg1: number) => unknown }).service(run, arg0);
    if (var3 === null) {
        return false;
    }
    field_8132.workerId = (var1 as typeof var1 & { workerId: number }).workerId;
    field_8132.result = (var3 as typeof var3 & { field_7300: unknown }).field_7300;
    self.postMessage(field_8132, (var3 as typeof var3 & { field_7301: string }).field_7301);
    if ((var1 as typeof var1 & { tidyup: unknown }).tidyup !== undefined) {
        (var1 as typeof var1 & { tidyup: () => void }).tidyup();
    }
    field_8144[(var1 as typeof var1 & { workerId: number }).workerId] = undefined;
    field_8132.result = undefined;
    if (field_8143 === 0) {
        throw new Error('1804 ');
    }
    field_8143--;
    return true;
};
// 783 obf: e.run.x
field_8133 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.field_7482,
    // 783 obf: e.run._egf
    threadIndex: -1,
    // 783 obf: e.run._ekx
    ticksPerSecond: -1,
    // 783 obf: e.run.activity
    activity: -1
};

// 783 obf: e.run.b
method_6157 = (): void => {
    try {
        const var1 = Date.now();
        if (field_8146 < var1 - 1e3) {
            field_8147 = Math.floor((field_8148 * 1e3) / (var1 - field_8146));
            field_8148 = 0;
            field_8146 = var1;
            if (field_8152 < Math.floor(var1 / 1e3) - 10) {
                field_8149 = var1;
                field_8150 = 0;
                field_8151 = 0;
                field_8152 = Math.floor(var1 / 1e3);
            }
            const var2 = field_8151 + field_8150;
            const var3 = Math.floor((var2 / (Date.now() - field_8149)) * 100);
            field_8133.ticksPerSecond = field_8147;
            field_8133.activity = var3;
            self.postMessage(field_8133);
        }
        let var4 = true;
        for (let var5 = 0; var5 < field_8144.length; var5++) {
            var4 = method_6156(var5) && var4;
        }
        if (var4) {
            method_6158();
        }
        field_8151 += Date.now() - var1;
    } catch ($ex) {
        (console as typeof console & { error: (arg0: unknown) => void }).error($ex);
    }
};

// 783 obf: e.run.F
field_8134 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.CONFIG_LIST,
    // 783 obf: e.run._egf
    threadIndex: -1,
    // 783 obf: e.run._drh
    configGroup: -1,
    // 783 obf: e.run._ekz
    configIds: undefined,
    // 783 obf: e.run._ela
    buildLevel: -1,
    // 783 obf: e.run._ekt
    workerId: -1
};
// 783 obf: e.run.u
const field_8160 = [0];

// 783 obf: e.run.y
field_8135 = {
    // 783 obf: e.run._dwk
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 783 obf: e.run._egf
    threadIndex: -1,
    // 783 obf: e.run._ekt
    workerId: -1,
    // 783 obf: e.run.materialIDList
    materialIDList: undefined,
    // 783 obf: e.run._ela
    buildLevel: -1
} as { messageType: number; threadIndex: number; workerId: number; materialIDList: unknown; buildLevel: number };

// 783 obf: e.run.J
// 783 obf: e.run
export class run {
    private constructor() {}

    // 783 obf: e.run._qf
    static service: () => void = method_6157;

    // 783 obf: e.run._gpz
    // 783 obf: e.run.n
    static method_5856(arg0: number, arg1: unknown, arg2: number, arg3: number): void {
        field_8134.configGroup = arg0;
        field_8160[0] = arg1 as number;
        (field_8134.configIds as number[] | undefined) = field_8160;
        field_8134.buildLevel = arg3;
        field_8134.workerId = arg2;
        postMessage(field_8134);
        method_6161(arg2, field_8138);
        field_8134.configIds = undefined;
    }

    // 783 obf: e.run._gqb
    // 783 obf: e.run.j
    static requestConfigList(arg0: number, arg1: number[], arg2: number, arg3: number): void {
        field_8134.configGroup = arg0;
        (field_8134.configIds as number[] | undefined) = arg1;
        field_8134.buildLevel = arg3;
        field_8134.workerId = arg2;
        postMessage(field_8134);
        method_6161(arg2, field_8138);
        field_8134.configIds = undefined;
    }

    // 783 obf: e.run._btp
    // 783 obf: e.run.C
    static method_5595(arg0: unknown, arg1: number, arg2: number): void {
        field_8135.workerId = arg1;
        field_8135.materialIDList = arg0;
        field_8135.buildLevel = arg2;
        postMessage(field_8135);
        method_6161(arg1, field_8139);
        field_8135.materialIDList = undefined;
    }

    // 783 obf: e.run._gqc
    // 783 obf: e.run.i
    static method_5596(): number {
        return field_8142;
    }
}
