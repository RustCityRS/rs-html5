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

// 783 obf: bootstrap.bpt.J
let method_5042: () => void;

// Candidate method: _bg = init
// Candidate method: _pf = service

// 783 obf: bootstrap.bpt.z
const field_6402 = false;
// 783 obf: bootstrap.bpt.B
const field_6403 = false;
// 783 obf: bootstrap.bpt.L
let field_6404: typeof Js5ResourceProvider;
// 783 obf: bootstrap.bpt.C
let field_6405: {
    // 783 obf: bootstrap._elb
    method_2019: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 783 obf: bootstrap.bpt.x
let field_6406 = 2;
// 783 obf: bootstrap.bpt.k
let field_6407 = 50;
// 783 obf: bootstrap.bpt.h
const field_6408 = new Array<Worker>(field_6406);
// 783 obf: bootstrap.bpt.t
let field_6409 = false;
// 783 obf: bootstrap.bpt.d
let field_6410 = false;
// 783 obf: bootstrap.bpt.q
let field_6411 = false;
// 783 obf: bootstrap.bpt.D
let field_6412 = false;
// 783 obf: bootstrap.bpt.y
let field_6413 = 0;
// 783 obf: bootstrap.bpt.A
let field_6414 = false;
// 783 obf: bootstrap.bpt.o
const field_6415 = console;
// 783 obf: bootstrap.bpt.F
const field_6416 = field_6406 * 1e4;
// 783 obf: bootstrap.bpt.e
const field_6417 = PriorityList({
    // 783 obf: bootstrap.bpt._bkw
    field_582: 2,
    // 783 obf: bootstrap.bpt._bky
    field_583: field_6416
});
// 783 obf: bootstrap.bpt.f
const field_6418 = field_6406 * 1e4;
// 783 obf: bootstrap.bpt.N
const field_6419 = new IndexedList(1e3);
// 783 obf: bootstrap.bpt.u
const field_6420 = new IndexedList(50);
// 783 obf: bootstrap.bpt.G
const field_6421 = new Uint32Array(200);
// 783 obf: bootstrap.bpt.r
const field_6422 = new Uint32Array(200);
// 783 obf: bootstrap.bpt.E
const field_6423 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_6406);
// 783 obf: bootstrap.bpt.g
const field_6424 = new Array<unknown[]>(field_6406);
for (let var1 = 0; var1 < field_6406; var1++) {
    field_6423[var1] = [];
    field_6424[var1] = [];
}
// 783 obf: bootstrap.bpt.i
let field_6425: unknown;
// 783 obf: bootstrap.bpt.n
const field_6426 = {
    // 783 obf: bootstrap.bpt._dwk
    messageType: AssetWorkerMessage.field_1753,
    // 783 obf: bootstrap.bpt._bnm
    textureAtlasesInfo: null,
    // 783 obf: bootstrap.bpt._ela
    buildLevel: null,
    // 783 obf: bootstrap.bpt._ekt
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 783 obf: bootstrap.bpt.b
const field_6427 = [field_6426];

// 783 obf: bootstrap.bpt.s
const method_5043 = (arg0: {
    // 783 obf: bootstrap.data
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
        field_6415.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_6425 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_594) {
        (field_6408[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_6408[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_1751) {
        if (!(method_5045 as ((arg0: typeof var2) => boolean) & typeof method_5045)(var2)) {
            field_6420.method_384(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_1753) {
        const var6 = TextureAtlasManager.method_1060(var2.materialIDList);
        (field_6408[var2.threadIndex] as Worker & { field_3947: { method_1777: (arg0: unknown) => void }[] }).field_3947[
            var2.workerId
        ].method_1777(var6);
        field_6426.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_6426.buildLevel = var2.buildLevel;
        field_6426.workerId = var2.workerId;
        field_6408[var2.threadIndex].postMessage(field_6427);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_6408[var7] as Worker & { field_3947: unknown[] }).field_3947[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_1786: (arg0: unknown) => void }).method_1786(var2.result);
            (var9 as typeof var9 & { method_1768: (arg0: { readonly field_1744: true; readonly field_1748: true }) => void }).method_1768(
                AssetJobStatus.FINISHED
            );
            (field_6408[var7] as Worker & { field_3947: unknown[] }).field_3947[var8] = undefined;
            (field_6408[var7] as Worker & { field_3948: number }).field_3948--;
        } else {
            throw new Error('1115 ');
        }
    } else {
        throw new Error('1116 ' + var4);
    }

    field_6421[var4]++;
};

// 783 obf: bootstrap.bpt.m
const method_5044 = function method_5049(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 783 obf: bootstrap.bpt.a
const method_5045 = (arg0: {
    // 783 obf: bootstrap._drh
    configGroup: unknown;
    // 783 obf: bootstrap._ekz
    configIds: unknown[];
    // 783 obf: bootstrap._egf
    threadIndex: number;
    // 783 obf: bootstrap._ela
    buildLevel: unknown;
    // 783 obf: bootstrap._ekt
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_6405.method_2019(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_6422[AssetWorkerMessage.field_1751]++;
        field_6408[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_1751,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 783 obf: bootstrap.bpt.I
// 783 obf: bootstrap.bpt
export class AssetBuilder {
    private constructor() {}

    // 783 obf: bootstrap.bpt.M
    // 783 obf: bootstrap.bpt._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 783 obf: bootstrap._elb
            method_2019: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_6404 = arg0;
        field_6405 = arg1;
        if (arg2 !== undefined) {
            field_6406 = arg2;
        }
        if (arg3 !== undefined) {
            field_6407 = arg3;
        }
        method_5042();
    }

    // 783 obf: bootstrap.bpt._pf
    static method_46(): undefined {
        if (field_6425 !== undefined) {
            throw new (Error as (new (arg0: typeof field_6425) => Error) & typeof Error)(field_6425);
        }
        if (!field_6409 && MaterialManager.method_900()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_6406; var2++) {
                field_6422[AssetWorkerMessage.field_1752]++;
                field_6408[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1752,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_173()
                    }
                ]);
            }
            field_6409 = true;
        }
        if (!field_6410 && BillboardManager.method_1156()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_6406; var4++) {
                field_6422[AssetWorkerMessage.field_1754]++;
                field_6408[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1754,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_6410 = true;
        }
        if (!field_6411 && ParticleManager.method_1266()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_6406; var6++) {
                field_6422[AssetWorkerMessage.field_1756]++;
                field_6408[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1756,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_6411 = true;
        }
        if (!field_6412 && TextureAtlasSettings.method_803()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_6406; var8++) {
                field_6422[AssetWorkerMessage.field_1757]++;
                field_6408[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1757,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_6412 = true;
        }
        if (!field_6409 || !field_6410 || !field_6411 || !field_6412) {
            return;
        }
        while (!field_6414 && field_6419.getSize() < field_6418 && field_6417.method_429() > 0) {
            const var9 = field_6417.method_386();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_1769: () => unknown }).method_1769() === AssetJobStatus.field_1750) {
                (var9 as { method_1768: (arg0: { readonly field_1744: true; readonly field_1748: true }) => void }).method_1768(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_6419.method_384(var9);
            (var9 as { method_1768: (arg0: { readonly field_1744: false }) => void }).method_1768(AssetJobStatus.field_1745);
        }
        for (let var10 = field_6419.method_386(); var10 !== undefined; var10 = field_6419.method_387()) {
            if (
                method_5047(
                    var10 as {
                        // 783 obf: bootstrap._dou
                        method_1769: () => unknown;

                        // 783 obf: bootstrap._wat
                        method_1768: (arg0: unknown) => void;
                        // 783 obf: bootstrap._guv
                        field_3946: { field_1764: unknown; field_1765: { length: number } };

                        // 783 obf: bootstrap._dpg
                        method_1785: (
                            arg0: unknown,
                            arg1: {
                                // 783 obf: bootstrap._elb
                                method_2019: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 783 obf: bootstrap._war
                        method_1767: () => unknown;

                        // 783 obf: bootstrap._waw
                        method_1771: (arg0: number, arg1: number) => void;

                        // 783 obf: bootstrap._wbd
                        method_1776: () => number;

                        // 783 obf: bootstrap._doq
                        method_1766: () => unknown;

                        // 783 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_6419.remove();
            }
        }
        method_5048();
        for (let var11 = field_6420.method_386(); var11 !== undefined; var11 = field_6420.method_387()) {
            if (
                method_5045(
                    var11 as {
                        // 783 obf: bootstrap._drh
                        configGroup: unknown;
                        // 783 obf: bootstrap._ekz
                        configIds: unknown[];
                        // 783 obf: bootstrap._egf
                        threadIndex: number;
                        // 783 obf: bootstrap._ela
                        buildLevel: unknown;
                        // 783 obf: bootstrap._ekt
                        workerId: number;
                    }
                )
            ) {
                field_6420.remove();
            }
        }
        if (field_6413 % 10 === 0 && field_6429 !== null) {
            field_6429.textContent = 'Queue: ' + field_6417.method_429() + '/' + field_6419.getSize();
            for (let var12 = 0; var12 < field_6406; var12++) {
                let var13 = 'Idle';
                if ((field_6408[var12] as Worker & { field_3948: number }).field_3948 !== 0) {
                    var13 = 'In progress: ' + (field_6408[var12] as Worker & { field_3948: string }).field_3948;
                }
                if (field_6430[var12].ticksPerSecond !== null) {
                    field_6430[var12].ticksPerSecond.textContent = (
                        field_6408[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_6430[var12].field_1856.textContent = (field_6408[var12] as Worker & { activity: string }).activity + '%';
                    field_6430[var12].activity.textContent = var13;
                }
            }
        }
        if (field_6414 && field_6419.getSize() === 0) {
            method_5042();
        }
        field_6413++;
    }

    // 783 obf: bootstrap.bpt._gvg
    static method_1834(arg0: {
        // 783 obf: bootstrap._dow
        method_1353: () => unknown;

        // 783 obf: bootstrap._wat
        method_1768: (arg0: unknown) => void;

        // 783 obf: bootstrap._dou
        method_1769: () => unknown;
        // 783 obf: bootstrap._guv
        field_3946: { field_1764: unknown; field_1765: { length: number } };

        // 783 obf: bootstrap._dpg
        method_1785: (
            arg0: unknown,
            arg1: {
                // 783 obf: bootstrap._elb
                method_2019: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 783 obf: bootstrap._war
        method_1767: () => unknown;

        // 783 obf: bootstrap._waw
        method_1771: (arg0: number, arg1: number) => void;

        // 783 obf: bootstrap._wbd
        method_1776: () => number;

        // 783 obf: bootstrap._doq
        method_1766: () => unknown;

        // 783 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_6414) {
            return (field_6417.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_6417.add)(arg0, arg0.method_1353());
        }
        arg0.method_1768(AssetJobStatus.field_1745);
        if (!method_5047(arg0, false)) {
            field_6419.method_384(arg0);
        }
        return true;
    }

    // 783 obf: bootstrap.bpt._egl
    static method_2677(): number {
        return field_6417.method_429() + field_6419.getSize();
    }

    // 783 obf: bootstrap.bpt._gvi
    static method_3792(): void {
        field_6414 = true;
    }

    // 783 obf: bootstrap.bpt._gvj
    static method_588(): void {
        for (let var1 = 0; var1 < field_6406; var1++) {
            field_6422[AssetWorkerMessage.field_595]++;
            field_6408[var1].postMessage([{ messageType: AssetWorkerMessage.field_595 }]);
        }
    }

    // 783 obf: bootstrap.bpt._gvk
    static method_589(): void {
        for (let var1 = 0; var1 < field_6406; var1++) {
            field_6422[AssetWorkerMessage.field_596]++;
            field_6408[var1].postMessage([{ messageType: AssetWorkerMessage.field_596 }]);
        }
    }

    // 783 obf: bootstrap.bpt._gvl
    static method_13(): void {
        for (let var1 = 0; var1 < field_6406; var1++) {
            field_6422[AssetWorkerMessage.field_1755]++;
            field_6408[var1].postMessage([{ messageType: AssetWorkerMessage.field_1755 }]);
        }
    }
}

// 783 obf: bootstrap.bpt.J
method_5042 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('1119 ');
    }
    for (let var1 = 0; var1 < field_6406; var1++) {
        if (field_6408[var1] !== undefined) {
            field_6408[var1].terminate();
        }
        field_6408[var1] = new Worker(GameShell.method_382().method_348() + 'e.js');
        field_6408[var1].postMessage = ((field_6408[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_6408[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_6408[var1].onmessage = method_5043;
        field_6408[var1].onerror = method_5044;
        (field_6408[var1] as Worker & { activity: number }).activity = 0;
        (field_6408[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_6422[AssetWorkerMessage.field_593]++;
        field_6408[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_593,
                threadIndex: var1
            }
        ]);
        (
            field_6408[var1] as Worker & {
                field_3947: ({ method_1777: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_3947 = new Array<{ method_1777: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_6407
        );
        (field_6408[var1] as Worker & { field_3948: number }).field_3948 = 0;
    }
    field_6409 = false;
    field_6414 = false;
};
// 783 obf: bootstrap.bpt.K
let field_6429: {
    // 783 obf: bootstrap.textContent
    textContent: string;
};
// 783 obf: bootstrap.bpt.c
let field_6430: { ticksPerSecond: { textContent: number }; field_1856: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_345 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_345
)((arg0): void => {
    field_6429 = arg0.getElementById('builderactivity') as {
        // 783 obf: bootstrap.textContent
        textContent: string;
    };
    field_6430 = new Array<{
        ticksPerSecond: { textContent: number };
        field_1856: { textContent: string };
        activity: { textContent: string };
    }>(field_6406);
    for (let var1 = 0; var1 < field_6406; var1++) {
        (field_6430[var1] as
            | { ticksPerSecond: { textContent: number }; field_1856: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_1856: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_1856: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 783 obf: bootstrap.bpt.H
const method_5047 = (
    arg0: {
        // 783 obf: bootstrap._dou
        method_1769: () => unknown;

        // 783 obf: bootstrap._wat
        method_1768: (arg0: unknown) => void;
        // 783 obf: bootstrap._guv
        field_3946: { field_1764: unknown; field_1765: { length: number } };

        // 783 obf: bootstrap._dpg
        method_1785: (
            arg0: unknown,
            arg1: {
                // 783 obf: bootstrap._elb
                method_2019: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 783 obf: bootstrap._war
        method_1767: () => unknown;

        // 783 obf: bootstrap._waw
        method_1771: (arg0: number, arg1: number) => void;

        // 783 obf: bootstrap._wbd
        method_1776: () => number;

        // 783 obf: bootstrap._doq
        method_1766: () => unknown;

        // 783 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_1769();
    if (var1 === AssetJobStatus.field_1750) {
        arg0.method_1768(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_1745) {
        let var2 = arg0.field_3946;
        if (var2 === undefined) {
            var2 = arg0.method_1785(field_6404, field_6405) as { field_1764: unknown; field_1765: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_3946 = var2;
            if (var2 === undefined) {
                arg0.method_1768(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_6406; var5++) {
                    const var6 = field_6408[var5];
                    if ((var6 as typeof var6 & { field_3948: number }).field_3948 < field_6407 && (var4 === -1 || (var6 as typeof var6 & { field_3948: number }).field_3948 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_3948: number }).field_3948;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_6408[var3];
                    for (let var8 = 0; var8 < field_6407; var8++) {
                        if ((var7 as typeof var7 & { field_3947: unknown[] }).field_3947[var8] === undefined) {
                            field_6422[arg0.method_1767() as number]++;
                            field_6423[var3].push({
                                messageType: arg0.method_1767(),
                                workerId: var8,
                                request: var2.field_1764
                            });
                            if (var2.field_1765 !== undefined && var2.field_1765 !== null && var2.field_1765.length > 0) {
                                field_6424[var3] = field_6424[var3].concat(var2.field_1765);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_3947: Array<{
                                        // 783 obf: bootstrap._dou
                                        method_1769: () => unknown;

                                        // 783 obf: bootstrap._wat
                                        method_1768: (arg0: unknown) => void;
                                        // 783 obf: bootstrap._guv
                                        field_3946: { field_1764: unknown; field_1765: { length: number } };

                                        // 783 obf: bootstrap._dpg
                                        method_1785: (
                                            arg0: unknown,
                                            arg1: {
                                                // 783 obf: bootstrap._elb
                                                method_2019: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 783 obf: bootstrap._war
                                        method_1767: () => unknown;

                                        // 783 obf: bootstrap._waw
                                        method_1771: (arg0: number, arg1: number) => void;

                                        // 783 obf: bootstrap._wbd
                                        method_1776: () => number;

                                        // 783 obf: bootstrap._doq
                                        method_1766: () => unknown;

                                        // 783 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_3947[var8] = arg0;
                            (var7 as typeof var7 & { field_3948: number }).field_3948++;
                            arg0.method_1768(AssetJobStatus.field_1746);
                            arg0.method_1771(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_1746) {
        if (arg0.method_1776() > 3e4) {
            throw new Error('1120 ' + arg0.method_1766() + '1120 ');
        }
    } else if (var1 === AssetJobStatus.field_1747) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('1121 ' + var1);
    }

    return false;
};

// 783 obf: bootstrap.bpt.j
const method_5048 = (): void => {
    for (let var1 = 0; var1 < field_6406; var1++) {
        if (field_6423[var1].length > 0) {
            try {
                (
                    field_6408[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_6423[var1], field_6424[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_6423[var1].length; var3++) {
                    var2 += 'Mt: ' + field_6423[var1][var3].messageType + '\n';
                    const var4 = ($ex as { message: unknown }).message === undefined ? $ex : ($ex as { message: string }).message;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('1122 ' + var2);
                }
            }
            field_6423[var1] = [];
            field_6424[var1] = [];
        }
    }
};
