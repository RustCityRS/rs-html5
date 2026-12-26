import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { DebugMonitor } from '../../../core/debug/DebugMonitor';
import { IndexedList } from '../../../datastructure/IndexedList';
import { PriorityList } from '../../../datastructure/PriorityList';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { MaterialManager } from '../../../graphics/runetek7/materials/MaterialManager';
import { TextureAtlasManager } from '../../../graphics/runetek7/materials/textures/TextureAtlasManager';
import { TextureAtlasSettings } from '../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
import { TextureManager } from '../../../graphics/runetek7/materials/textures/TextureManager';
import { BillboardManager } from '../../../graphics/runetek7/model/billboards/BillboardManager';
import { ParticleManager } from '../../../graphics/runetek7/particles/ParticleManager';
import { WebGLSupportQuery } from '../../../hal/render/WebGLSupportQuery';
import { AssetJobStatus } from './AssetJobStatus';
import { AssetWorkerMessage } from './AssetWorkerMessage';

// 858 obf: bootstrap.pw.J
let method_4150: () => void;

// Candidate method: _bf = init

// 858 obf: bootstrap.pw.y
const field_5151 = false;
// 858 obf: bootstrap.pw.A
const field_5152 = false;
// 858 obf: bootstrap.pw.L
let field_5153: typeof Js5ResourceProvider;
// 858 obf: bootstrap.pw.B
let field_5154: {
    // 858 obf: bootstrap._enn
    getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 858 obf: bootstrap.pw.v
let field_5155 = 0;
{
    field_5155 = 2;
}
// 858 obf: bootstrap.pw.k
let field_5156 = 50;
// 858 obf: bootstrap.pw.O
const field_5157 = new Array<Worker>(field_5155);
// 858 obf: bootstrap.pw.t
let field_5158 = false;
// 858 obf: bootstrap.pw.d
let field_5159 = false;
// 858 obf: bootstrap.pw.q
let field_5160 = false;
// 858 obf: bootstrap.pw.C
let field_5161 = false;
// 858 obf: bootstrap.pw.x
let field_5162 = 0;
// 858 obf: bootstrap.pw.z
let field_5163 = false;
// 858 obf: bootstrap.pw.o
const field_5164 = console;
// 858 obf: bootstrap.pw.E
const field_5165 = field_5155 * 1e4;
// 858 obf: bootstrap.pw.e
const field_5166 = PriorityList({
    // 858 obf: bootstrap.pw._bmb
    field_1028: 2,
    // 858 obf: bootstrap.pw._bmc
    field_1029: field_5165
});
// 858 obf: bootstrap.pw.g
const field_5167 = field_5155 * 1e4;
// 858 obf: bootstrap.pw.I
const field_5168 = new IndexedList(1e3);
// 858 obf: bootstrap.pw.u
const field_5169 = new IndexedList(50);
// 858 obf: bootstrap.pw.F
const field_5170 = new Uint32Array(200);
// 858 obf: bootstrap.pw.r
const field_5171 = new Uint32Array(200);
// 858 obf: bootstrap.pw.D
const field_5172 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_5155);
// 858 obf: bootstrap.pw.h
const field_5173 = new Array<unknown[]>(field_5155);
for (let var1 = 0; var1 < field_5155; var1++) {
    field_5172[var1] = [];
    field_5173[var1] = [];
}
// 858 obf: bootstrap.pw.i
let field_5174: unknown;
// 858 obf: bootstrap.pw.n
const field_5175 = {
    // 858 obf: bootstrap.pw._dyc
    messageType: AssetWorkerMessage.TEXTURE_ATLASES,
    // 858 obf: bootstrap.pw._bol
    textureAtlasesInfo: null,
    // 858 obf: bootstrap.pw._enm
    buildLevel: null,
    // 858 obf: bootstrap.pw._eng
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 858 obf: bootstrap.pw.b
const field_5176 = [field_5175];

// 858 obf: bootstrap.pw.s
const method_4151 = (arg0: {
    // 858 obf: bootstrap.data
    data: {
        messageType: number;
        logMessage: string;
        stack: unknown;
        threadIndex: number;
        activity: number;
        ticksPerSecond: number;
        materialIDList: number[];
        workerId: number;
        buildLevel: unknown;
        result: unknown;
    };
}): void => {
    const var1 = Date.now();
    const var2 = arg0.data;
    const var3 = Date.now() - var1;
    const var4 = var2.messageType;
    const var5 = Date.now();
    if (var4 === AssetWorkerMessage.LOG) {
        field_5164.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_5174 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_604) {
        (field_5157[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_5157[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.CONFIG_LIST) {
        if (!(method_4153 as ((arg0: typeof var2) => boolean) & typeof method_4153)(var2)) {
            field_5169.method_499(var2);
        }
    } else if (var4 === AssetWorkerMessage.TEXTURE_ATLASES) {
        const var6 = TextureAtlasManager.createTextureAtlasesInfoFromMaterialIDList(var2.materialIDList);
        (field_5157[var2.threadIndex] as Worker & { field_2450: { method_602: (arg0: unknown) => void }[] }).field_2450[
            var2.workerId
        ].method_602(var6);
        field_5175.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_5175.buildLevel = var2.buildLevel;
        field_5175.workerId = var2.workerId;
        field_5157[var2.threadIndex].postMessage(field_5176);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_5157[var7] as Worker & { field_2450: unknown[] }).field_2450[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_613: (arg0: unknown) => void }).method_613(var2.result);
            (var9 as typeof var9 & { method_595: (arg0: { readonly completed: true; readonly successful: true }) => void }).method_595(
                AssetJobStatus.FINISHED
            );
            (field_5157[var7] as Worker & { field_2450: unknown[] }).field_2450[var8] = undefined;
            (field_5157[var7] as Worker & { field_2451: number }).field_2451--;
        } else {
            throw new Error('1088 ');
        }
    } else {
        throw new Error('1089 ' + var4);
    }

    field_5170[var4]++;
};

// 858 obf: bootstrap.pw.m
const method_4152 = function method_4157(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 858 obf: bootstrap.pw.a
const method_4153 = (arg0: {
    // 858 obf: bootstrap._dsd
    configGroup: unknown;
    // 858 obf: bootstrap._enk
    configIds: unknown[];
    // 858 obf: bootstrap._eis
    threadIndex: number;
    // 858 obf: bootstrap._enm
    buildLevel: unknown;
    // 858 obf: bootstrap._eng
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_5154.getConfigType(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_5171[AssetWorkerMessage.CONFIG_LIST]++;
        field_5157[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.CONFIG_LIST,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 858 obf: bootstrap.pw.H
// 858 obf: bootstrap.pw
export class AssetBuilder {
    private constructor() {}

    // 858 obf: bootstrap.pw.M
    // 858 obf: bootstrap.pw._bf
    static method_7(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 858 obf: bootstrap._enn
            getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_5153 = arg0;
        field_5154 = arg1;
        if (arg2 !== undefined) {
            field_5155 = arg2;
        }
        if (arg3 !== undefined) {
            field_5156 = arg3;
        }
        method_4150();
    }

    // 858 obf: bootstrap.pw._pk
    static service(): undefined {
        if (field_5174 !== undefined) {
            throw new (Error as (new (arg0: typeof field_5174) => Error) & typeof Error)(field_5174);
        }
        if (!field_5158 && MaterialManager.hasMaterials()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_5155; var2++) {
                field_5171[AssetWorkerMessage.MATERIALS]++;
                field_5157[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.MATERIALS,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.isTextureFloatSupported()
                    }
                ]);
            }
            field_5158 = true;
        }
        if (!field_5159 && BillboardManager.method_97()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_5155; var4++) {
                field_5171[AssetWorkerMessage.BILLBOARDS]++;
                field_5157[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.BILLBOARDS,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_5159 = true;
        }
        if (!field_5160 && ParticleManager.method_501()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_5155; var6++) {
                field_5171[AssetWorkerMessage.PARTICLES]++;
                field_5157[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.PARTICLES,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_5160 = true;
        }
        if (!field_5161 && TextureAtlasSettings.isConfigured()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_5155; var8++) {
                field_5171[AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS]++;
                field_5157[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.TEXTURE_ATLAS_SETTINGS,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_5161 = true;
        }
        if (!field_5158 || !field_5159 || !field_5160 || !field_5161) {
            return;
        }
        while (!field_5163 && field_5168.getSize() < field_5167 && field_5166.getLength() > 0) {
            const var9 = field_5166.getFirst();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { getStatus: () => unknown }).getStatus() === AssetJobStatus.field_466) {
                (var9 as { method_595: (arg0: { readonly completed: true; readonly successful: true }) => void }).method_595(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_5168.method_499(var9);
            (var9 as { method_595: (arg0: { readonly completed: false }) => void }).method_595(AssetJobStatus.field_464);
        }
        for (let var10 = field_5168.getFirst(); var10 !== undefined; var10 = field_5168.getNext()) {
            if (
                method_4155(
                    var10 as {
                        // 858 obf: bootstrap._dpm
                        getStatus: () => unknown;

                        // 858 obf: bootstrap._qkd
                        method_595: (arg0: unknown) => void;
                        // 858 obf: bootstrap._hak
                        field_2449: { field_608: unknown; field_609: { length: number } };

                        // 858 obf: bootstrap._dpv
                        runFirst: (
                            arg0: unknown,
                            arg1: {
                                // 858 obf: bootstrap._enn
                                getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 858 obf: bootstrap._xuq
                        method_594: () => unknown;

                        // 858 obf: bootstrap._xut
                        method_596: (arg0: number, arg1: number) => void;

                        // 858 obf: bootstrap._xva
                        method_601: () => number;

                        // 858 obf: bootstrap._dpk
                        getAssetJobType: () => unknown;

                        // 858 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_5168.remove();
            }
        }
        method_4156();
        for (let var11 = field_5169.getFirst(); var11 !== undefined; var11 = field_5169.getNext()) {
            if (
                method_4153(
                    var11 as {
                        // 858 obf: bootstrap._dsd
                        configGroup: unknown;
                        // 858 obf: bootstrap._enk
                        configIds: unknown[];
                        // 858 obf: bootstrap._eis
                        threadIndex: number;
                        // 858 obf: bootstrap._enm
                        buildLevel: unknown;
                        // 858 obf: bootstrap._eng
                        workerId: number;
                    }
                )
            ) {
                field_5169.remove();
            }
        }
        if (field_5162 % 10 === 0 && field_5178 !== null) {
            field_5178.textContent = 'Queue: ' + field_5166.getLength() + '/' + field_5168.getSize();
            for (let var12 = 0; var12 < field_5155; var12++) {
                let var13 = 'Idle';
                if ((field_5157[var12] as Worker & { field_2451: number }).field_2451 !== 0) {
                    var13 = 'In progress: ' + (field_5157[var12] as Worker & { field_2451: string }).field_2451;
                }
                if (field_5179[var12].ticksPerSecond !== null) {
                    field_5179[var12].ticksPerSecond.textContent = (
                        field_5157[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_5179[var12].active.textContent = (field_5157[var12] as Worker & { activity: string }).activity + '%';
                    field_5179[var12].activity.textContent = var13;
                }
            }
        }
        if (field_5163 && field_5168.getSize() === 0) {
            method_4150();
        }
        field_5162++;
    }

    // 858 obf: bootstrap.pw._hav
    static method_636(arg0: {
        // 858 obf: bootstrap._dpn
        getPriority: () => unknown;

        // 858 obf: bootstrap._qkd
        method_595: (arg0: unknown) => void;

        // 858 obf: bootstrap._dpm
        getStatus: () => unknown;
        // 858 obf: bootstrap._hak
        field_2449: { field_608: unknown; field_609: { length: number } };

        // 858 obf: bootstrap._dpv
        runFirst: (
            arg0: unknown,
            arg1: {
                // 858 obf: bootstrap._enn
                getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 858 obf: bootstrap._xuq
        method_594: () => unknown;

        // 858 obf: bootstrap._xut
        method_596: (arg0: number, arg1: number) => void;

        // 858 obf: bootstrap._xva
        method_601: () => number;

        // 858 obf: bootstrap._dpk
        getAssetJobType: () => unknown;

        // 858 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_5163) {
            return (field_5166.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_5166.add)(arg0, arg0.getPriority());
        }
        arg0.method_595(AssetJobStatus.field_464);
        if (!method_4155(arg0, false)) {
            field_5168.method_499(arg0);
        }
        return true;
    }

    // 858 obf: bootstrap.pw._eiv
    static method_2616(): number {
        return field_5166.getLength() + field_5168.getSize();
    }

    // 858 obf: bootstrap.pw._hax
    static method_2829(): void {
        field_5163 = true;
    }

    // 858 obf: bootstrap.pw._hay
    static method_1052(): void {
        for (let var1 = 0; var1 < field_5155; var1++) {
            field_5171[AssetWorkerMessage.COLLECT_GARBAGE]++;
            field_5157[var1].postMessage([{ messageType: AssetWorkerMessage.COLLECT_GARBAGE }]);
        }
    }

    // 858 obf: bootstrap.pw._haz
    static method_1053(): void {
        for (let var1 = 0; var1 < field_5155; var1++) {
            field_5171[AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS]++;
            field_5157[var1].postMessage([{ messageType: AssetWorkerMessage.LOG_CONSTRUCTION_COUNTS }]);
        }
    }

    // 858 obf: bootstrap.pw._hbb
    static method_5(): void {
        for (let var1 = 0; var1 < field_5155; var1++) {
            field_5171[AssetWorkerMessage.field_605]++;
            field_5157[var1].postMessage([{ messageType: AssetWorkerMessage.field_605 }]);
        }
    }
}

// 858 obf: bootstrap.pw.J
method_4150 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('1092 ');
    }
    for (let var1 = 0; var1 < field_5155; var1++) {
        if (field_5157[var1] !== undefined) {
            field_5157[var1].terminate();
        }
        field_5157[var1] = new Worker(GameShell.method_874().getWorkerPrefix() + 'f.js?1445359120652');
        field_5157[var1].postMessage = ((field_5157[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_5157[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_5157[var1].onmessage = method_4151;
        field_5157[var1].onerror = method_4152;
        (field_5157[var1] as Worker & { activity: number }).activity = 0;
        (field_5157[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_5171[AssetWorkerMessage.field_603]++;
        field_5157[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_603,
                threadIndex: var1
            }
        ]);
        (
            field_5157[var1] as Worker & {
                field_2450: ({ method_602: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_2450 = new Array<{ method_602: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_5156
        );
        (field_5157[var1] as Worker & { field_2451: number }).field_2451 = 0;
    }
    field_5158 = false;
    field_5163 = false;
};
// 858 obf: bootstrap.pw.K
let field_5178: {
    // 858 obf: bootstrap.textContent
    textContent: string;
};
// 858 obf: bootstrap.pw.c
let field_5179: { ticksPerSecond: { textContent: number }; active: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_840 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_840
)((arg0): void => {
    field_5178 = arg0.getElementById('builderactivity') as {
        // 858 obf: bootstrap.textContent
        textContent: string;
    };
    field_5179 = new Array<{ ticksPerSecond: { textContent: number }; active: { textContent: string }; activity: { textContent: string } }>(
        field_5155
    );
    for (let var1 = 0; var1 < field_5155; var1++) {
        (field_5179[var1] as
            | { ticksPerSecond: { textContent: number }; active: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  active: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            active: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 858 obf: bootstrap.pw.G
const method_4155 = (
    arg0: {
        // 858 obf: bootstrap._dpm
        getStatus: () => unknown;

        // 858 obf: bootstrap._qkd
        method_595: (arg0: unknown) => void;
        // 858 obf: bootstrap._hak
        field_2449: { field_608: unknown; field_609: { length: number } };

        // 858 obf: bootstrap._dpv
        runFirst: (
            arg0: unknown,
            arg1: {
                // 858 obf: bootstrap._enn
                getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 858 obf: bootstrap._xuq
        method_594: () => unknown;

        // 858 obf: bootstrap._xut
        method_596: (arg0: number, arg1: number) => void;

        // 858 obf: bootstrap._xva
        method_601: () => number;

        // 858 obf: bootstrap._dpk
        getAssetJobType: () => unknown;

        // 858 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.getStatus();
    if (var1 === AssetJobStatus.field_466) {
        arg0.method_595(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_464) {
        let var2 = arg0.field_2449;
        if (var2 === undefined) {
            var2 = arg0.runFirst(field_5153, field_5154) as { field_608: unknown; field_609: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_2449 = var2;
            if (var2 === undefined) {
                arg0.method_595(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_5155; var5++) {
                    const var6 = field_5157[var5];
                    if ((var6 as typeof var6 & { field_2451: number }).field_2451 < field_5156 && (var4 === -1 || (var6 as typeof var6 & { field_2451: number }).field_2451 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_2451: number }).field_2451;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_5157[var3];
                    for (let var8 = 0; var8 < field_5156; var8++) {
                        if ((var7 as typeof var7 & { field_2450: unknown[] }).field_2450[var8] === undefined) {
                            field_5171[arg0.method_594() as number]++;
                            field_5172[var3].push({
                                messageType: arg0.method_594(),
                                workerId: var8,
                                request: var2.field_608
                            });
                            if (var2.field_609 !== undefined && var2.field_609 !== null && var2.field_609.length > 0) {
                                field_5173[var3] = field_5173[var3].concat(var2.field_609);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_2450: Array<{
                                        // 858 obf: bootstrap._dpm
                                        getStatus: () => unknown;

                                        // 858 obf: bootstrap._qkd
                                        method_595: (arg0: unknown) => void;
                                        // 858 obf: bootstrap._hak
                                        field_2449: { field_608: unknown; field_609: { length: number } };

                                        // 858 obf: bootstrap._dpv
                                        runFirst: (
                                            arg0: unknown,
                                            arg1: {
                                                // 858 obf: bootstrap._enn
                                                getConfigType: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 858 obf: bootstrap._xuq
                                        method_594: () => unknown;

                                        // 858 obf: bootstrap._xut
                                        method_596: (arg0: number, arg1: number) => void;

                                        // 858 obf: bootstrap._xva
                                        method_601: () => number;

                                        // 858 obf: bootstrap._dpk
                                        getAssetJobType: () => unknown;

                                        // 858 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_2450[var8] = arg0;
                            (var7 as typeof var7 & { field_2451: number }).field_2451++;
                            arg0.method_595(AssetJobStatus.RUNNING);
                            arg0.method_596(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.RUNNING) {
        if (arg0.method_601() > 3e4) {
            throw new Error('1093 ' + arg0.getAssetJobType() + '1093 ');
        }
    } else if (var1 === AssetJobStatus.field_465) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('1094 ' + var1);
    }

    return false;
};

// 858 obf: bootstrap.pw.j
const method_4156 = (): void => {
    for (let var1 = 0; var1 < field_5155; var1++) {
        if (field_5172[var1].length > 0) {
            try {
                (
                    field_5157[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_5172[var1], field_5173[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_5172[var1].length; var3++) {
                    var2 += 'Mt: ' + field_5172[var1][var3].messageType + '\n';
                    const var4 = ($ex as { field_860: unknown }).field_860 === undefined ? $ex : ($ex as { field_860: string }).field_860;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('1095 ' + var2);
                }
            }
            field_5172[var1] = [];
            field_5173[var1] = [];
        }
    }
};
