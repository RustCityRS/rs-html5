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

// 780 obf: bootstrap.bnm.K
let method_4419: () => void;

// Candidate method: _bi = init
// Candidate method: _oy = service

// 780 obf: bootstrap.bnm.y
const field_5132 = false;
// 780 obf: bootstrap.bnm.A
const field_5133 = false;
// 780 obf: bootstrap.bnm.J
let field_5134: typeof Js5ResourceProvider;
// 780 obf: bootstrap.bnm.B
let field_5135: {
    // 780 obf: bootstrap._elu
    method_1446: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 780 obf: bootstrap.bnm.v
let field_5136 = 2;
// 780 obf: bootstrap.bnm.k
let field_5137 = 50;
// 780 obf: bootstrap.bnm.f
const field_5138 = new Array<Worker>(field_5136);
// 780 obf: bootstrap.bnm.s
let field_5139 = false;
// 780 obf: bootstrap.bnm.d
let field_5140 = false;
// 780 obf: bootstrap.bnm.p
let field_5141 = false;
// 780 obf: bootstrap.bnm.C
let field_5142 = false;
// 780 obf: bootstrap.bnm.x
let field_5143 = 0;
// 780 obf: bootstrap.bnm.z
let field_5144 = false;
// 780 obf: bootstrap.bnm.o
const field_5145 = console;
// 780 obf: bootstrap.bnm.F
const field_5146 = field_5136 * 1e4;
// 780 obf: bootstrap.bnm.e
const field_5147 = PriorityList({
    // 780 obf: bootstrap.bnm._blg
    field_732: 2,
    // 780 obf: bootstrap.bnm._bli
    field_733: field_5146
});
// 780 obf: bootstrap.bnm.g
const field_5148 = field_5136 * 1e4;
// 780 obf: bootstrap.bnm.D
const field_5149 = new IndexedList(1e3);
// 780 obf: bootstrap.bnm.u
const field_5150 = new IndexedList(50);
// 780 obf: bootstrap.bnm.G
const field_5151 = new Uint32Array(200);
// 780 obf: bootstrap.bnm.q
const field_5152 = new Uint32Array(200);
// 780 obf: bootstrap.bnm.E
const field_5153 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_5136);
// 780 obf: bootstrap.bnm.h
const field_5154 = new Array<unknown[]>(field_5136);
for (let var1 = 0; var1 < field_5136; var1++) {
    field_5153[var1] = [];
    field_5154[var1] = [];
}
// 780 obf: bootstrap.bnm.i
let field_5155: unknown;
// 780 obf: bootstrap.bnm.n
const field_5156 = {
    // 780 obf: bootstrap.bnm._dxd
    messageType: AssetWorkerMessage.field_2190,
    // 780 obf: bootstrap.bnm._bnw
    textureAtlasesInfo: null,
    // 780 obf: bootstrap.bnm._elt
    buildLevel: null,
    // 780 obf: bootstrap.bnm._elk
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 780 obf: bootstrap.bnm.b
const field_5157 = [field_5156];

// 780 obf: bootstrap.bnm.r
const method_4420 = (arg0: {
    // 780 obf: bootstrap.data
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
        field_5145.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_5155 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_665) {
        (field_5138[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_5138[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_2188) {
        if (!(method_4422 as ((arg0: typeof var2) => boolean) & typeof method_4422)(var2)) {
            field_5150.method_473(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_2190) {
        const var6 = TextureAtlasManager.method_966(var2.materialIDList);
        (field_5138[var2.threadIndex] as Worker & { field_2205: { method_1781: (arg0: unknown) => void }[] }).field_2205[
            var2.workerId
        ].method_1781(var6);
        field_5156.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_5156.buildLevel = var2.buildLevel;
        field_5156.workerId = var2.workerId;
        field_5138[var2.threadIndex].postMessage(field_5157);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_5138[var7] as Worker & { field_2205: unknown[] }).field_2205[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_1782: (arg0: unknown) => void }).method_1782(var2.result);
            (var9 as typeof var9 & { method_1772: (arg0: { readonly field_2181: true; readonly field_2185: true }) => void }).method_1772(
                AssetJobStatus.FINISHED
            );
            (field_5138[var7] as Worker & { field_2205: unknown[] }).field_2205[var8] = undefined;
            (field_5138[var7] as Worker & { field_2206: number }).field_2206--;
        } else {
            throw new Error('839 ');
        }
    } else {
        throw new Error('840 ' + var4);
    }

    field_5151[var4]++;
};

// 780 obf: bootstrap.bnm.m
const method_4421 = function method_4426(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 780 obf: bootstrap.bnm.a
const method_4422 = (arg0: {
    // 780 obf: bootstrap._dsd
    configGroup: unknown;
    // 780 obf: bootstrap._els
    configIds: unknown[];
    // 780 obf: bootstrap._egr
    threadIndex: number;
    // 780 obf: bootstrap._elt
    buildLevel: unknown;
    // 780 obf: bootstrap._elk
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_5135.method_1446(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_5152[AssetWorkerMessage.field_2188]++;
        field_5138[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_2188,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 780 obf: bootstrap.bnm.I
// 780 obf: bootstrap.bnm
export class AssetBuilder {
    private constructor() {}

    // 780 obf: bootstrap.bnm.M
    // 780 obf: bootstrap.bnm._bi
    static method_7(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 780 obf: bootstrap._elu
            method_1446: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_5134 = arg0;
        field_5135 = arg1;
        if (arg2 !== undefined) {
            field_5136 = arg2;
        }
        if (arg3 !== undefined) {
            field_5137 = arg3;
        }
        method_4419();
    }

    // 780 obf: bootstrap.bnm._oy
    static method_452(): undefined {
        if (field_5155 !== undefined) {
            throw new (Error as (new (arg0: typeof field_5155) => Error) & typeof Error)(field_5155);
        }
        if (!field_5139 && MaterialManager.method_831()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_5136; var2++) {
                field_5152[AssetWorkerMessage.field_2189]++;
                field_5138[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2189,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_608()
                    }
                ]);
            }
            field_5139 = true;
        }
        if (!field_5140 && BillboardManager.method_898()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_5136; var4++) {
                field_5152[AssetWorkerMessage.field_2191]++;
                field_5138[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2191,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_5140 = true;
        }
        if (!field_5141 && ParticleManager.method_851()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_5136; var6++) {
                field_5152[AssetWorkerMessage.field_2193]++;
                field_5138[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2193,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_5141 = true;
        }
        if (!field_5142 && TextureAtlasSettings.method_744()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_5136; var8++) {
                field_5152[AssetWorkerMessage.field_2194]++;
                field_5138[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2194,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_5142 = true;
        }
        if (!field_5139 || !field_5140 || !field_5141 || !field_5142) {
            return;
        }
        while (!field_5144 && field_5149.getSize() < field_5148 && field_5147.method_515() > 0) {
            const var9 = field_5147.method_382();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_1771: () => unknown }).method_1771() === AssetJobStatus.field_2187) {
                (var9 as { method_1772: (arg0: { readonly field_2181: true; readonly field_2185: true }) => void }).method_1772(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_5149.method_473(var9);
            (var9 as { method_1772: (arg0: { readonly field_2181: false }) => void }).method_1772(AssetJobStatus.field_2182);
        }
        for (let var10 = field_5149.method_382(); var10 !== undefined; var10 = field_5149.method_383()) {
            if (
                method_4424(
                    var10 as {
                        // 780 obf: bootstrap._dpp
                        method_1771: () => unknown;

                        // 780 obf: bootstrap._wab
                        method_1772: (arg0: unknown) => void;
                        // 780 obf: bootstrap._gve
                        field_2202: { field_2203: unknown; field_2204: { length: number } };

                        // 780 obf: bootstrap._dpz
                        method_1773: (
                            arg0: unknown,
                            arg1: {
                                // 780 obf: bootstrap._elu
                                method_1446: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 780 obf: bootstrap._vzz
                        method_1774: () => unknown;

                        // 780 obf: bootstrap._wae
                        method_1775: (arg0: number, arg1: number) => void;

                        // 780 obf: bootstrap._wal
                        method_1776: () => number;

                        // 780 obf: bootstrap._dpn
                        method_1777: () => unknown;

                        // 780 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_5149.remove();
            }
        }
        method_4425();
        for (let var11 = field_5150.method_382(); var11 !== undefined; var11 = field_5150.method_383()) {
            if (
                method_4422(
                    var11 as {
                        // 780 obf: bootstrap._dsd
                        configGroup: unknown;
                        // 780 obf: bootstrap._els
                        configIds: unknown[];
                        // 780 obf: bootstrap._egr
                        threadIndex: number;
                        // 780 obf: bootstrap._elt
                        buildLevel: unknown;
                        // 780 obf: bootstrap._elk
                        workerId: number;
                    }
                )
            ) {
                field_5150.remove();
            }
        }
        if (field_5143 % 10 === 0 && field_5159 !== null) {
            field_5159.textContent = 'Queue: ' + field_5147.method_515() + '/' + field_5149.getSize();
            for (let var12 = 0; var12 < field_5136; var12++) {
                let var13 = 'Idle';
                if ((field_5138[var12] as Worker & { field_2206: number }).field_2206 !== 0) {
                    var13 = 'In progress: ' + (field_5138[var12] as Worker & { field_2206: string }).field_2206;
                }
                if (field_5160[var12].ticksPerSecond !== null) {
                    field_5160[var12].ticksPerSecond.textContent = (
                        field_5138[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_5160[var12].field_2207.textContent = (field_5138[var12] as Worker & { activity: string }).activity + '%';
                    field_5160[var12].activity.textContent = var13;
                }
            }
        }
        if (field_5144 && field_5149.getSize() === 0) {
            method_4419();
        }
        field_5143++;
    }

    // 780 obf: bootstrap.bnm._gvr
    static method_1778(arg0: {
        // 780 obf: bootstrap._dpr
        method_1142: () => unknown;

        // 780 obf: bootstrap._wab
        method_1772: (arg0: unknown) => void;

        // 780 obf: bootstrap._dpp
        method_1771: () => unknown;
        // 780 obf: bootstrap._gve
        field_2202: { field_2203: unknown; field_2204: { length: number } };

        // 780 obf: bootstrap._dpz
        method_1773: (
            arg0: unknown,
            arg1: {
                // 780 obf: bootstrap._elu
                method_1446: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 780 obf: bootstrap._vzz
        method_1774: () => unknown;

        // 780 obf: bootstrap._wae
        method_1775: (arg0: number, arg1: number) => void;

        // 780 obf: bootstrap._wal
        method_1776: () => number;

        // 780 obf: bootstrap._dpn
        method_1777: () => unknown;

        // 780 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_5144) {
            return (field_5147.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_5147.add)(arg0, arg0.method_1142());
        }
        arg0.method_1772(AssetJobStatus.field_2182);
        if (!method_4424(arg0, false)) {
            field_5149.method_473(arg0);
        }
        return true;
    }

    // 780 obf: bootstrap.bnm._egx
    static method_1779(): number {
        return field_5147.method_515() + field_5149.getSize();
    }

    // 780 obf: bootstrap.bnm._gvs
    static method_1780(): void {
        field_5144 = true;
    }

    // 780 obf: bootstrap.bnm._gvu
    static method_546(): void {
        for (let var1 = 0; var1 < field_5136; var1++) {
            field_5152[AssetWorkerMessage.field_666]++;
            field_5138[var1].postMessage([{ messageType: AssetWorkerMessage.field_666 }]);
        }
    }

    // 780 obf: bootstrap.bnm._gvv
    static method_547(): void {
        for (let var1 = 0; var1 < field_5136; var1++) {
            field_5152[AssetWorkerMessage.field_667]++;
            field_5138[var1].postMessage([{ messageType: AssetWorkerMessage.field_667 }]);
        }
    }

    // 780 obf: bootstrap.bnm._gvw
    static method_5(): void {
        for (let var1 = 0; var1 < field_5136; var1++) {
            field_5152[AssetWorkerMessage.field_2192]++;
            field_5138[var1].postMessage([{ messageType: AssetWorkerMessage.field_2192 }]);
        }
    }
}

// 780 obf: bootstrap.bnm.K
method_4419 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('843 ');
    }
    for (let var1 = 0; var1 < field_5136; var1++) {
        if (field_5138[var1] !== undefined) {
            field_5138[var1].terminate();
        }
        field_5138[var1] = new Worker(GameShell.method_470().method_408() + 'e.js');
        field_5138[var1].postMessage = ((field_5138[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_5138[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_5138[var1].onmessage = method_4420;
        field_5138[var1].onerror = method_4421;
        (field_5138[var1] as Worker & { activity: number }).activity = 0;
        (field_5138[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_5152[AssetWorkerMessage.field_664]++;
        field_5138[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_664,
                threadIndex: var1
            }
        ]);
        (
            field_5138[var1] as Worker & {
                field_2205: ({ method_1781: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_2205 = new Array<{ method_1781: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_5137
        );
        (field_5138[var1] as Worker & { field_2206: number }).field_2206 = 0;
    }
    field_5139 = false;
    field_5144 = false;
};
// 780 obf: bootstrap.bnm.L
let field_5159: {
    // 780 obf: bootstrap.textContent
    textContent: string;
};
// 780 obf: bootstrap.bnm.c
let field_5160: { ticksPerSecond: { textContent: number }; field_2207: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_448 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_448
)((arg0): void => {
    field_5159 = arg0.getElementById('builderactivity') as {
        // 780 obf: bootstrap.textContent
        textContent: string;
    };
    field_5160 = new Array<{
        ticksPerSecond: { textContent: number };
        field_2207: { textContent: string };
        activity: { textContent: string };
    }>(field_5136);
    for (let var1 = 0; var1 < field_5136; var1++) {
        (field_5160[var1] as
            | { ticksPerSecond: { textContent: number }; field_2207: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_2207: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_2207: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 780 obf: bootstrap.bnm.H
const method_4424 = (
    arg0: {
        // 780 obf: bootstrap._dpp
        method_1771: () => unknown;

        // 780 obf: bootstrap._wab
        method_1772: (arg0: unknown) => void;
        // 780 obf: bootstrap._gve
        field_2202: { field_2203: unknown; field_2204: { length: number } };

        // 780 obf: bootstrap._dpz
        method_1773: (
            arg0: unknown,
            arg1: {
                // 780 obf: bootstrap._elu
                method_1446: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 780 obf: bootstrap._vzz
        method_1774: () => unknown;

        // 780 obf: bootstrap._wae
        method_1775: (arg0: number, arg1: number) => void;

        // 780 obf: bootstrap._wal
        method_1776: () => number;

        // 780 obf: bootstrap._dpn
        method_1777: () => unknown;

        // 780 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_1771();
    if (var1 === AssetJobStatus.field_2187) {
        arg0.method_1772(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_2182) {
        let var2 = arg0.field_2202;
        if (var2 === undefined) {
            var2 = arg0.method_1773(field_5134, field_5135) as { field_2203: unknown; field_2204: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_2202 = var2;
            if (var2 === undefined) {
                arg0.method_1772(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_5136; var5++) {
                    const var6 = field_5138[var5];
                    if ((var6 as typeof var6 & { field_2206: number }).field_2206 < field_5137 && (var4 === -1 || (var6 as typeof var6 & { field_2206: number }).field_2206 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_2206: number }).field_2206;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_5138[var3];
                    for (let var8 = 0; var8 < field_5137; var8++) {
                        if ((var7 as typeof var7 & { field_2205: unknown[] }).field_2205[var8] === undefined) {
                            field_5152[arg0.method_1774() as number]++;
                            field_5153[var3].push({
                                messageType: arg0.method_1774(),
                                workerId: var8,
                                request: var2.field_2203
                            });
                            if (var2.field_2204 !== undefined && var2.field_2204 !== null && var2.field_2204.length > 0) {
                                field_5154[var3] = field_5154[var3].concat(var2.field_2204);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_2205: Array<{
                                        // 780 obf: bootstrap._dpp
                                        method_1771: () => unknown;

                                        // 780 obf: bootstrap._wab
                                        method_1772: (arg0: unknown) => void;
                                        // 780 obf: bootstrap._gve
                                        field_2202: { field_2203: unknown; field_2204: { length: number } };

                                        // 780 obf: bootstrap._dpz
                                        method_1773: (
                                            arg0: unknown,
                                            arg1: {
                                                // 780 obf: bootstrap._elu
                                                method_1446: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 780 obf: bootstrap._vzz
                                        method_1774: () => unknown;

                                        // 780 obf: bootstrap._wae
                                        method_1775: (arg0: number, arg1: number) => void;

                                        // 780 obf: bootstrap._wal
                                        method_1776: () => number;

                                        // 780 obf: bootstrap._dpn
                                        method_1777: () => unknown;

                                        // 780 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_2205[var8] = arg0;
                            (var7 as typeof var7 & { field_2206: number }).field_2206++;
                            arg0.method_1772(AssetJobStatus.field_2183);
                            arg0.method_1775(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_2183) {
        if (arg0.method_1776() > 3e4) {
            throw new Error('844 ' + arg0.method_1777() + '844 ');
        }
    } else if (var1 === AssetJobStatus.field_2184) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('845 ' + var1);
    }

    return false;
};

// 780 obf: bootstrap.bnm.j
const method_4425 = (): void => {
    for (let var1 = 0; var1 < field_5136; var1++) {
        if (field_5153[var1].length > 0) {
            try {
                (
                    field_5138[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_5153[var1], field_5154[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_5153[var1].length; var3++) {
                    var2 += 'Mt: ' + field_5153[var1][var3].messageType + '\n';
                    const var4 = ($ex as { message: unknown }).message === undefined ? $ex : ($ex as { message: string }).message;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('846 ' + var2);
                }
            }
            field_5153[var1] = [];
            field_5154[var1] = [];
        }
    }
};
