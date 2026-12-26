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

// 831 obf: bootstrap.bxt.L
let method_4677: () => void;

// Candidate method: _bg = init

// 831 obf: bootstrap.bxt.B
const field_5582 = false;
// 831 obf: bootstrap.bxt.D
const field_5583 = false;
// 831 obf: bootstrap.bxt.N
let field_5584: typeof Js5ResourceProvider;
// 831 obf: bootstrap.bxt.y
let field_5585: {
    // 831 obf: bootstrap._equ
    method_1483: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 831 obf: bootstrap.bxt.z
let field_5586 = 0;
{
    field_5586 = 2;
}
// 831 obf: bootstrap.bxt.n
let field_5587 = 50;
// 831 obf: bootstrap.bxt.i
const field_5588 = new Array<Worker>(field_5586);
// 831 obf: bootstrap.bxt.v
let field_5589 = false;
// 831 obf: bootstrap.bxt.d
let field_5590 = false;
// 831 obf: bootstrap.bxt.s
let field_5591 = false;
// 831 obf: bootstrap.bxt.E
let field_5592 = false;
// 831 obf: bootstrap.bxt.A
let field_5593 = 0;
// 831 obf: bootstrap.bxt.C
let field_5594 = false;
// 831 obf: bootstrap.bxt.r
const field_5595 = console;
// 831 obf: bootstrap.bxt.G
const field_5596 = field_5586 * 1e4;
// 831 obf: bootstrap.bxt.e
const field_5597 = PriorityList({
    // 831 obf: bootstrap.bxt._bme
    field_1728: 2,
    // 831 obf: bootstrap.bxt._bmg
    field_1729: field_5596
});
// 831 obf: bootstrap.bxt.g
const field_5598 = field_5586 * 1e4;
// 831 obf: bootstrap.bxt.m
const field_5599 = new IndexedList(1e3);
// 831 obf: bootstrap.bxt.x
const field_5600 = new IndexedList(50);
// 831 obf: bootstrap.bxt.H
const field_5601 = new Uint32Array(200);
// 831 obf: bootstrap.bxt.t
const field_5602 = new Uint32Array(200);
// 831 obf: bootstrap.bxt.F
const field_5603 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_5586);
// 831 obf: bootstrap.bxt.h
const field_5604 = new Array<unknown[]>(field_5586);
for (let var1 = 0; var1 < field_5586; var1++) {
    field_5603[var1] = [];
    field_5604[var1] = [];
}
// 831 obf: bootstrap.bxt.j
let field_5605: unknown;
// 831 obf: bootstrap.bxt.q
const field_5606 = {
    // 831 obf: bootstrap.bxt._eay
    messageType: AssetWorkerMessage.field_2429,
    // 831 obf: bootstrap.bxt._bot
    textureAtlasesInfo: null,
    // 831 obf: bootstrap.bxt._eqs
    buildLevel: null,
    // 831 obf: bootstrap.bxt._eqk
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 831 obf: bootstrap.bxt.b
const field_5607 = [field_5606];

// 831 obf: bootstrap.bxt.u
const method_4678 = (arg0: {
    // 831 obf: bootstrap.data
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
        field_5595.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_5605 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_1765) {
        (field_5588[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_5588[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_2427) {
        if (!(method_4680 as ((arg0: typeof var2) => boolean) & typeof method_4680)(var2)) {
            field_5600.method_979(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_2429) {
        const var6 = TextureAtlasManager.method_821(var2.materialIDList);
        (field_5588[var2.threadIndex] as Worker & { field_2454: { method_1971: (arg0: unknown) => void }[] }).field_2454[
            var2.workerId
        ].method_1971(var6);
        field_5606.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_5606.buildLevel = var2.buildLevel;
        field_5606.workerId = var2.workerId;
        field_5588[var2.threadIndex].postMessage(field_5607);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_5588[var7] as Worker & { field_2454: unknown[] }).field_2454[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_1972: (arg0: unknown) => void }).method_1972(var2.result);
            (var9 as typeof var9 & { method_1962: (arg0: { readonly field_2441: true; readonly field_2445: true }) => void }).method_1962(
                AssetJobStatus.FINISHED
            );
            (field_5588[var7] as Worker & { field_2454: unknown[] }).field_2454[var8] = undefined;
            (field_5588[var7] as Worker & { field_2455: number }).field_2455--;
        } else {
            throw new Error('224 ');
        }
    } else {
        throw new Error('225 ' + var4);
    }

    field_5601[var4]++;
};

// 831 obf: bootstrap.bxt.o
const method_4679 = function method_4684(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 831 obf: bootstrap.bxt.a
const method_4680 = (arg0: {
    // 831 obf: bootstrap._dul
    configGroup: unknown;
    // 831 obf: bootstrap._eqq
    configIds: unknown[];
    // 831 obf: bootstrap._elr
    threadIndex: number;
    // 831 obf: bootstrap._eqs
    buildLevel: unknown;
    // 831 obf: bootstrap._eqk
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_5585.method_1483(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_5602[AssetWorkerMessage.field_2427]++;
        field_5588[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_2427,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 831 obf: bootstrap.bxt.J
// 831 obf: bootstrap.bxt
export class AssetBuilder {
    private constructor() {}

    // 831 obf: bootstrap.bxt.O
    // 831 obf: bootstrap.bxt._bg
    static method_21(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 831 obf: bootstrap._equ
            method_1483: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_5584 = arg0;
        field_5585 = arg1;
        if (arg2 !== undefined) {
            field_5586 = arg2;
        }
        if (arg3 !== undefined) {
            field_5587 = arg3;
        }
        method_4677();
    }

    // 831 obf: bootstrap.bxt._pz
    static service(): undefined {
        if (field_5605 !== undefined) {
            throw new (Error as (new (arg0: typeof field_5605) => Error) & typeof Error)(field_5605);
        }
        if (!field_5589 && MaterialManager.method_755()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_5586; var2++) {
                field_5602[AssetWorkerMessage.field_2428]++;
                field_5588[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2428,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_435()
                    }
                ]);
            }
            field_5589 = true;
        }
        if (!field_5590 && BillboardManager.method_674()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_5586; var4++) {
                field_5602[AssetWorkerMessage.field_2430]++;
                field_5588[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2430,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_5590 = true;
        }
        if (!field_5591 && ParticleManager.method_981()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_5586; var6++) {
                field_5602[AssetWorkerMessage.field_2432]++;
                field_5588[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2432,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_5591 = true;
        }
        if (!field_5592 && TextureAtlasSettings.method_333()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_5586; var8++) {
                field_5602[AssetWorkerMessage.field_2433]++;
                field_5588[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2433,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_5592 = true;
        }
        if (!field_5589 || !field_5590 || !field_5591 || !field_5592) {
            return;
        }
        while (!field_5594 && field_5599.getSize() < field_5598 && field_5597.method_155() > 0) {
            const var9 = field_5597.getFirst();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_1202: () => unknown }).method_1202() === AssetJobStatus.field_2447) {
                (var9 as { method_1962: (arg0: { readonly field_2441: true; readonly field_2445: true }) => void }).method_1962(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_5599.method_979(var9);
            (var9 as { method_1962: (arg0: { readonly field_2441: false }) => void }).method_1962(AssetJobStatus.field_2442);
        }
        for (let var10 = field_5599.getFirst(); var10 !== undefined; var10 = field_5599.getNext()) {
            if (
                method_4682(
                    var10 as {
                        // 831 obf: bootstrap._drp
                        method_1202: () => unknown;

                        // 831 obf: bootstrap._qjj
                        method_1962: (arg0: unknown) => void;
                        // 831 obf: bootstrap._hdj
                        field_2451: { field_2452: unknown; field_2453: { length: number } };

                        // 831 obf: bootstrap._drz
                        method_1963: (
                            arg0: unknown,
                            arg1: {
                                // 831 obf: bootstrap._equ
                                method_1483: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 831 obf: bootstrap._xql
                        method_1964: () => unknown;

                        // 831 obf: bootstrap._xqn
                        method_1965: (arg0: number, arg1: number) => void;

                        // 831 obf: bootstrap._xqv
                        method_1966: () => number;

                        // 831 obf: bootstrap._drl
                        method_1967: () => unknown;

                        // 831 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_5599.remove();
            }
        }
        method_4683();
        for (let var11 = field_5600.getFirst(); var11 !== undefined; var11 = field_5600.getNext()) {
            if (
                method_4680(
                    var11 as {
                        // 831 obf: bootstrap._dul
                        configGroup: unknown;
                        // 831 obf: bootstrap._eqq
                        configIds: unknown[];
                        // 831 obf: bootstrap._elr
                        threadIndex: number;
                        // 831 obf: bootstrap._eqs
                        buildLevel: unknown;
                        // 831 obf: bootstrap._eqk
                        workerId: number;
                    }
                )
            ) {
                field_5600.remove();
            }
        }
        if (field_5593 % 10 === 0 && field_5609 !== null) {
            field_5609.textContent = 'Queue: ' + field_5597.method_155() + '/' + field_5599.getSize();
            for (let var12 = 0; var12 < field_5586; var12++) {
                let var13 = 'Idle';
                if ((field_5588[var12] as Worker & { field_2455: number }).field_2455 !== 0) {
                    var13 = 'In progress: ' + (field_5588[var12] as Worker & { field_2455: string }).field_2455;
                }
                if (field_5610[var12].ticksPerSecond !== null) {
                    field_5610[var12].ticksPerSecond.textContent = (
                        field_5588[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_5610[var12].field_2456.textContent = (field_5588[var12] as Worker & { activity: string }).activity + '%';
                    field_5610[var12].activity.textContent = var13;
                }
            }
        }
        if (field_5594 && field_5599.getSize() === 0) {
            method_4677();
        }
        field_5593++;
    }

    // 831 obf: bootstrap.bxt._hdv
    static method_1968(arg0: {
        // 831 obf: bootstrap._drr
        method_1227: () => unknown;

        // 831 obf: bootstrap._qjj
        method_1962: (arg0: unknown) => void;

        // 831 obf: bootstrap._drp
        method_1202: () => unknown;
        // 831 obf: bootstrap._hdj
        field_2451: { field_2452: unknown; field_2453: { length: number } };

        // 831 obf: bootstrap._drz
        method_1963: (
            arg0: unknown,
            arg1: {
                // 831 obf: bootstrap._equ
                method_1483: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 831 obf: bootstrap._xql
        method_1964: () => unknown;

        // 831 obf: bootstrap._xqn
        method_1965: (arg0: number, arg1: number) => void;

        // 831 obf: bootstrap._xqv
        method_1966: () => number;

        // 831 obf: bootstrap._drl
        method_1967: () => unknown;

        // 831 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_5594) {
            return (field_5597.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_5597.add)(arg0, arg0.method_1227());
        }
        arg0.method_1962(AssetJobStatus.field_2442);
        if (!method_4682(arg0, false)) {
            field_5599.method_979(arg0);
        }
        return true;
    }

    // 831 obf: bootstrap.bxt._elx
    static method_1969(): number {
        return field_5597.method_155() + field_5599.getSize();
    }

    // 831 obf: bootstrap.bxt._hdw
    static method_1970(): void {
        field_5594 = true;
    }

    // 831 obf: bootstrap.bxt._hdy
    static method_1447(): void {
        for (let var1 = 0; var1 < field_5586; var1++) {
            field_5602[AssetWorkerMessage.field_1766]++;
            field_5588[var1].postMessage([{ messageType: AssetWorkerMessage.field_1766 }]);
        }
    }

    // 831 obf: bootstrap.bxt._hdz
    static method_1448(): void {
        for (let var1 = 0; var1 < field_5586; var1++) {
            field_5602[AssetWorkerMessage.field_1767]++;
            field_5588[var1].postMessage([{ messageType: AssetWorkerMessage.field_1767 }]);
        }
    }

    // 831 obf: bootstrap.bxt._heb
    static method_33(): void {
        for (let var1 = 0; var1 < field_5586; var1++) {
            field_5602[AssetWorkerMessage.field_2431]++;
            field_5588[var1].postMessage([{ messageType: AssetWorkerMessage.field_2431 }]);
        }
    }
}

// 831 obf: bootstrap.bxt.L
method_4677 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('228 ');
    }
    for (let var1 = 0; var1 < field_5586; var1++) {
        if (field_5588[var1] !== undefined) {
            field_5588[var1].terminate();
        }
        field_5588[var1] = new Worker(GameShell.method_138().method_72() + 'd.js?1417682697596');
        field_5588[var1].postMessage = ((field_5588[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_5588[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_5588[var1].onmessage = method_4678;
        field_5588[var1].onerror = method_4679;
        (field_5588[var1] as Worker & { activity: number }).activity = 0;
        (field_5588[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_5602[AssetWorkerMessage.field_1764]++;
        field_5588[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_1764,
                threadIndex: var1
            }
        ]);
        (
            field_5588[var1] as Worker & {
                field_2454: ({ method_1971: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_2454 = new Array<{ method_1971: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_5587
        );
        (field_5588[var1] as Worker & { field_2455: number }).field_2455 = 0;
    }
    field_5589 = false;
    field_5594 = false;
};
// 831 obf: bootstrap.bxt.M
let field_5609: {
    // 831 obf: bootstrap.textContent
    textContent: string;
};
// 831 obf: bootstrap.bxt.c
let field_5610: { ticksPerSecond: { textContent: number }; field_2456: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_120 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_120
)((arg0): void => {
    field_5609 = arg0.getElementById('builderactivity') as {
        // 831 obf: bootstrap.textContent
        textContent: string;
    };
    field_5610 = new Array<{
        ticksPerSecond: { textContent: number };
        field_2456: { textContent: string };
        activity: { textContent: string };
    }>(field_5586);
    for (let var1 = 0; var1 < field_5586; var1++) {
        (field_5610[var1] as
            | { ticksPerSecond: { textContent: number }; field_2456: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_2456: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_2456: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 831 obf: bootstrap.bxt.I
const method_4682 = (
    arg0: {
        // 831 obf: bootstrap._drp
        method_1202: () => unknown;

        // 831 obf: bootstrap._qjj
        method_1962: (arg0: unknown) => void;
        // 831 obf: bootstrap._hdj
        field_2451: { field_2452: unknown; field_2453: { length: number } };

        // 831 obf: bootstrap._drz
        method_1963: (
            arg0: unknown,
            arg1: {
                // 831 obf: bootstrap._equ
                method_1483: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 831 obf: bootstrap._xql
        method_1964: () => unknown;

        // 831 obf: bootstrap._xqn
        method_1965: (arg0: number, arg1: number) => void;

        // 831 obf: bootstrap._xqv
        method_1966: () => number;

        // 831 obf: bootstrap._drl
        method_1967: () => unknown;

        // 831 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_1202();
    if (var1 === AssetJobStatus.field_2447) {
        arg0.method_1962(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_2442) {
        let var2 = arg0.field_2451;
        if (var2 === undefined) {
            var2 = arg0.method_1963(field_5584, field_5585) as { field_2452: unknown; field_2453: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_2451 = var2;
            if (var2 === undefined) {
                arg0.method_1962(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_5586; var5++) {
                    const var6 = field_5588[var5];
                    if ((var6 as typeof var6 & { field_2455: number }).field_2455 < field_5587 && (var4 === -1 || (var6 as typeof var6 & { field_2455: number }).field_2455 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_2455: number }).field_2455;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_5588[var3];
                    for (let var8 = 0; var8 < field_5587; var8++) {
                        if ((var7 as typeof var7 & { field_2454: unknown[] }).field_2454[var8] === undefined) {
                            field_5602[arg0.method_1964() as number]++;
                            field_5603[var3].push({
                                messageType: arg0.method_1964(),
                                workerId: var8,
                                request: var2.field_2452
                            });
                            if (var2.field_2453 !== undefined && var2.field_2453 !== null && var2.field_2453.length > 0) {
                                field_5604[var3] = field_5604[var3].concat(var2.field_2453);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_2454: Array<{
                                        // 831 obf: bootstrap._drp
                                        method_1202: () => unknown;

                                        // 831 obf: bootstrap._qjj
                                        method_1962: (arg0: unknown) => void;
                                        // 831 obf: bootstrap._hdj
                                        field_2451: { field_2452: unknown; field_2453: { length: number } };

                                        // 831 obf: bootstrap._drz
                                        method_1963: (
                                            arg0: unknown,
                                            arg1: {
                                                // 831 obf: bootstrap._equ
                                                method_1483: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 831 obf: bootstrap._xql
                                        method_1964: () => unknown;

                                        // 831 obf: bootstrap._xqn
                                        method_1965: (arg0: number, arg1: number) => void;

                                        // 831 obf: bootstrap._xqv
                                        method_1966: () => number;

                                        // 831 obf: bootstrap._drl
                                        method_1967: () => unknown;

                                        // 831 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_2454[var8] = arg0;
                            (var7 as typeof var7 & { field_2455: number }).field_2455++;
                            arg0.method_1962(AssetJobStatus.field_2443);
                            arg0.method_1965(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_2443) {
        if (arg0.method_1966() > 3e4) {
            throw new Error('229 ' + arg0.method_1967() + '229 ');
        }
    } else if (var1 === AssetJobStatus.field_2444) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('230 ' + var1);
    }

    return false;
};

// 831 obf: bootstrap.bxt.k
const method_4683 = (): void => {
    for (let var1 = 0; var1 < field_5586; var1++) {
        if (field_5603[var1].length > 0) {
            try {
                (
                    field_5588[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_5603[var1], field_5604[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_5603[var1].length; var3++) {
                    var2 += 'Mt: ' + field_5603[var1][var3].messageType + '\n';
                    const var4 = ($ex as { field_387: unknown }).field_387 === undefined ? $ex : ($ex as { field_387: string }).field_387;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('231 ' + var2);
                }
            }
            field_5603[var1] = [];
            field_5604[var1] = [];
        }
    }
};
