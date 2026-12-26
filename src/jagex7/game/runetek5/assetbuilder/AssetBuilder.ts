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

// 822 obf: bootstrap.cbh.L
let method_5321: () => void;

// Candidate method: _bg = init

// 822 obf: bootstrap.cbh.C
const field_6860 = false;
// 822 obf: bootstrap.cbh.E
const field_6861 = false;
// 822 obf: bootstrap.cbh.N
let field_6862: typeof Js5ResourceProvider;
// 822 obf: bootstrap.cbh.x
let field_6863: {
    // 822 obf: bootstrap._eqe
    method_1505: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 822 obf: bootstrap.cbh.A
let field_6864 = 0;
{
    field_6864 = 2;
}
// 822 obf: bootstrap.cbh.n
let field_6865 = 50;
// 822 obf: bootstrap.cbh.j
const field_6866 = new Array<Worker>(field_6864);
// 822 obf: bootstrap.cbh.v
let field_6867 = false;
// 822 obf: bootstrap.cbh.d
let field_6868 = false;
// 822 obf: bootstrap.cbh.s
let field_6869 = false;
// 822 obf: bootstrap.cbh.F
let field_6870 = false;
// 822 obf: bootstrap.cbh.B
let field_6871 = 0;
// 822 obf: bootstrap.cbh.D
let field_6872 = false;
// 822 obf: bootstrap.cbh.r
const field_6873 = console;
// 822 obf: bootstrap.cbh.H
const field_6874 = field_6864 * 1e4;
// 822 obf: bootstrap.cbh.e
const field_6875 = PriorityList({
    // 822 obf: bootstrap.cbh._blk
    field_1356: 2,
    // 822 obf: bootstrap.cbh._bll
    field_1357: field_6874
});
// 822 obf: bootstrap.cbh.h
const field_6876 = field_6864 * 1e4;
// 822 obf: bootstrap.cbh.y
const field_6877 = new IndexedList(1e3);
// 822 obf: bootstrap.cbh.z
const field_6878 = new IndexedList(50);
// 822 obf: bootstrap.cbh.I
const field_6879 = new Uint32Array(200);
// 822 obf: bootstrap.cbh.t
const field_6880 = new Uint32Array(200);
// 822 obf: bootstrap.cbh.G
const field_6881 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_6864);
// 822 obf: bootstrap.cbh.i
const field_6882 = new Array<unknown[]>(field_6864);
for (let var1 = 0; var1 < field_6864; var1++) {
    field_6881[var1] = [];
    field_6882[var1] = [];
}
// 822 obf: bootstrap.cbh.k
let field_6883: unknown;
// 822 obf: bootstrap.cbh.q
const field_6884 = {
    // 822 obf: bootstrap.cbh._eat
    messageType: AssetWorkerMessage.field_2031,
    // 822 obf: bootstrap.cbh._bnr
    textureAtlasesInfo: null,
    // 822 obf: bootstrap.cbh._eqd
    buildLevel: null,
    // 822 obf: bootstrap.cbh._epv
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 822 obf: bootstrap.cbh.b
const field_6885 = [field_6884];

// 822 obf: bootstrap.cbh.u
const method_5322 = (arg0: {
    // 822 obf: bootstrap.data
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
        field_6873.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_6883 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_1247) {
        (field_6866[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_6866[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_2029) {
        if (!(method_5324 as ((arg0: typeof var2) => boolean) & typeof method_5324)(var2)) {
            field_6878.method_914(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_2031) {
        const var6 = TextureAtlasManager.method_203(var2.materialIDList);
        (field_6866[var2.threadIndex] as Worker & { field_4194: { method_1987: (arg0: unknown) => void }[] }).field_4194[
            var2.workerId
        ].method_1987(var6);
        field_6884.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_6884.buildLevel = var2.buildLevel;
        field_6884.workerId = var2.workerId;
        field_6866[var2.threadIndex].postMessage(field_6885);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_6866[var7] as Worker & { field_4194: unknown[] }).field_4194[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_1990: (arg0: unknown) => void }).method_1990(var2.result);
            (var9 as typeof var9 & { method_1979: (arg0: { readonly field_2024: true; readonly field_2026: true }) => void }).method_1979(
                AssetJobStatus.FINISHED
            );
            (field_6866[var7] as Worker & { field_4194: unknown[] }).field_4194[var8] = undefined;
            (field_6866[var7] as Worker & { field_4195: number }).field_4195--;
        } else {
            throw new Error('961 ');
        }
    } else {
        throw new Error('962 ' + var4);
    }

    field_6879[var4]++;
};

// 822 obf: bootstrap.cbh.o
const method_5323 = function method_5328(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 822 obf: bootstrap.cbh.a
const method_5324 = (arg0: {
    // 822 obf: bootstrap._duj
    configGroup: unknown;
    // 822 obf: bootstrap._eqc
    configIds: unknown[];
    // 822 obf: bootstrap._elk
    threadIndex: number;
    // 822 obf: bootstrap._eqd
    buildLevel: unknown;
    // 822 obf: bootstrap._epv
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_6863.method_1505(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_6880[AssetWorkerMessage.field_2029]++;
        field_6866[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_2029,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 822 obf: bootstrap.cbh.K
// 822 obf: bootstrap.cbh
export class AssetBuilder {
    private constructor() {}

    // 822 obf: bootstrap.cbh.O
    // 822 obf: bootstrap.cbh._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 822 obf: bootstrap._eqe
            method_1505: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_6862 = arg0;
        field_6863 = arg1;
        if (arg2 !== undefined) {
            field_6864 = arg2;
        }
        if (arg3 !== undefined) {
            field_6865 = arg3;
        }
        method_5321();
    }

    // 822 obf: bootstrap.cbh._pj
    static service(): undefined {
        if (field_6883 !== undefined) {
            throw new (Error as (new (arg0: typeof field_6883) => Error) & typeof Error)(field_6883);
        }
        if (!field_6867 && MaterialManager.method_194()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_6864; var2++) {
                field_6880[AssetWorkerMessage.field_2030]++;
                field_6866[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2030,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_158()
                    }
                ]);
            }
            field_6867 = true;
        }
        if (!field_6868 && BillboardManager.method_801()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_6864; var4++) {
                field_6880[AssetWorkerMessage.field_2032]++;
                field_6866[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2032,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_6868 = true;
        }
        if (!field_6869 && ParticleManager.method_918()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_6864; var6++) {
                field_6880[AssetWorkerMessage.field_2034]++;
                field_6866[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2034,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_6869 = true;
        }
        if (!field_6870 && TextureAtlasSettings.method_154()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_6864; var8++) {
                field_6880[AssetWorkerMessage.field_2035]++;
                field_6866[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2035,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_6870 = true;
        }
        if (!field_6867 || !field_6868 || !field_6869 || !field_6870) {
            return;
        }
        while (!field_6872 && field_6877.getSize() < field_6876 && field_6875.method_481() > 0) {
            const var9 = field_6875.method_474();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_1420: () => unknown }).method_1420() === AssetJobStatus.field_2028) {
                (var9 as { method_1979: (arg0: { readonly field_2024: true; readonly field_2026: true }) => void }).method_1979(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_6877.method_914(var9);
            (var9 as { method_1979: (arg0: { readonly field_2024: false }) => void }).method_1979(AssetJobStatus.field_1840);
        }
        for (let var10 = field_6877.method_474(); var10 !== undefined; var10 = field_6877.method_475()) {
            if (
                method_5326(
                    var10 as {
                        // 822 obf: bootstrap._drm
                        method_1420: () => unknown;

                        // 822 obf: bootstrap._qcc
                        method_1979: (arg0: unknown) => void;
                        // 822 obf: bootstrap._hbd
                        field_4193: { field_2042: unknown; field_2043: { length: number } };

                        // 822 obf: bootstrap._dry
                        method_1989: (
                            arg0: unknown,
                            arg1: {
                                // 822 obf: bootstrap._eqe
                                method_1505: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 822 obf: bootstrap._xge
                        method_1978: () => unknown;

                        // 822 obf: bootstrap._xgh
                        method_1981: (arg0: number, arg1: number) => void;

                        // 822 obf: bootstrap._xgo
                        method_1986: () => number;

                        // 822 obf: bootstrap._drk
                        method_1977: () => unknown;

                        // 822 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_6877.remove();
            }
        }
        method_5327();
        for (let var11 = field_6878.method_474(); var11 !== undefined; var11 = field_6878.method_475()) {
            if (
                method_5324(
                    var11 as {
                        // 822 obf: bootstrap._duj
                        configGroup: unknown;
                        // 822 obf: bootstrap._eqc
                        configIds: unknown[];
                        // 822 obf: bootstrap._elk
                        threadIndex: number;
                        // 822 obf: bootstrap._eqd
                        buildLevel: unknown;
                        // 822 obf: bootstrap._epv
                        workerId: number;
                    }
                )
            ) {
                field_6878.remove();
            }
        }
        if (field_6871 % 10 === 0 && field_6887 !== null) {
            field_6887.textContent = 'Queue: ' + field_6875.method_481() + '/' + field_6877.getSize();
            for (let var12 = 0; var12 < field_6864; var12++) {
                let var13 = 'Idle';
                if ((field_6866[var12] as Worker & { field_4195: number }).field_4195 !== 0) {
                    var13 = 'In progress: ' + (field_6866[var12] as Worker & { field_4195: string }).field_4195;
                }
                if (field_6888[var12].ticksPerSecond !== null) {
                    field_6888[var12].ticksPerSecond.textContent = (
                        field_6866[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_6888[var12].field_2106.textContent = (field_6866[var12] as Worker & { activity: string }).activity + '%';
                    field_6888[var12].activity.textContent = var13;
                }
            }
        }
        if (field_6872 && field_6877.getSize() === 0) {
            method_5321();
        }
        field_6871++;
    }

    // 822 obf: bootstrap.cbh._hbq
    static method_1994(arg0: {
        // 822 obf: bootstrap._dro
        method_1058: () => unknown;

        // 822 obf: bootstrap._qcc
        method_1979: (arg0: unknown) => void;

        // 822 obf: bootstrap._drm
        method_1420: () => unknown;
        // 822 obf: bootstrap._hbd
        field_4193: { field_2042: unknown; field_2043: { length: number } };

        // 822 obf: bootstrap._dry
        method_1989: (
            arg0: unknown,
            arg1: {
                // 822 obf: bootstrap._eqe
                method_1505: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 822 obf: bootstrap._xge
        method_1978: () => unknown;

        // 822 obf: bootstrap._xgh
        method_1981: (arg0: number, arg1: number) => void;

        // 822 obf: bootstrap._xgo
        method_1986: () => number;

        // 822 obf: bootstrap._drk
        method_1977: () => unknown;

        // 822 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_6872) {
            return (field_6875.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_6875.add)(arg0, arg0.method_1058());
        }
        arg0.method_1979(AssetJobStatus.field_1840);
        if (!method_5326(arg0, false)) {
            field_6877.method_914(arg0);
        }
        return true;
    }

    // 822 obf: bootstrap.cbh._eln
    static method_2478(): number {
        return field_6875.method_481() + field_6877.getSize();
    }

    // 822 obf: bootstrap.cbh._hbs
    static method_4027(): void {
        field_6872 = true;
    }

    // 822 obf: bootstrap.cbh._hbu
    static method_1467(): void {
        for (let var1 = 0; var1 < field_6864; var1++) {
            field_6880[AssetWorkerMessage.field_1248]++;
            field_6866[var1].postMessage([{ messageType: AssetWorkerMessage.field_1248 }]);
        }
    }

    // 822 obf: bootstrap.cbh._hbv
    static method_1468(): void {
        for (let var1 = 0; var1 < field_6864; var1++) {
            field_6880[AssetWorkerMessage.field_1249]++;
            field_6866[var1].postMessage([{ messageType: AssetWorkerMessage.field_1249 }]);
        }
    }

    // 822 obf: bootstrap.cbh._hbw
    static method_13(): void {
        for (let var1 = 0; var1 < field_6864; var1++) {
            field_6880[AssetWorkerMessage.field_2033]++;
            field_6866[var1].postMessage([{ messageType: AssetWorkerMessage.field_2033 }]);
        }
    }
}

// 822 obf: bootstrap.cbh.L
method_5321 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('965 ');
    }
    for (let var1 = 0; var1 < field_6864; var1++) {
        if (field_6866[var1] !== undefined) {
            field_6866[var1].terminate();
        }
        field_6866[var1] = new Worker(GameShell.method_1013().method_970() + 'e.js?1410195012754');
        field_6866[var1].postMessage = ((field_6866[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_6866[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_6866[var1].onmessage = method_5322;
        field_6866[var1].onerror = method_5323;
        (field_6866[var1] as Worker & { activity: number }).activity = 0;
        (field_6866[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_6880[AssetWorkerMessage.field_1246]++;
        field_6866[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_1246,
                threadIndex: var1
            }
        ]);
        (
            field_6866[var1] as Worker & {
                field_4194: ({ method_1987: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_4194 = new Array<{ method_1987: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_6865
        );
        (field_6866[var1] as Worker & { field_4195: number }).field_4195 = 0;
    }
    field_6867 = false;
    field_6872 = false;
};
// 822 obf: bootstrap.cbh.M
let field_6887: {
    // 822 obf: bootstrap.textContent
    textContent: string;
};
// 822 obf: bootstrap.cbh.c
let field_6888: { ticksPerSecond: { textContent: number }; field_2106: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_219 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_219
)((arg0): void => {
    field_6887 = arg0.getElementById('builderactivity') as {
        // 822 obf: bootstrap.textContent
        textContent: string;
    };
    field_6888 = new Array<{
        ticksPerSecond: { textContent: number };
        field_2106: { textContent: string };
        activity: { textContent: string };
    }>(field_6864);
    for (let var1 = 0; var1 < field_6864; var1++) {
        (field_6888[var1] as
            | { ticksPerSecond: { textContent: number }; field_2106: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_2106: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_2106: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 822 obf: bootstrap.cbh.J
const method_5326 = (
    arg0: {
        // 822 obf: bootstrap._drm
        method_1420: () => unknown;

        // 822 obf: bootstrap._qcc
        method_1979: (arg0: unknown) => void;
        // 822 obf: bootstrap._hbd
        field_4193: { field_2042: unknown; field_2043: { length: number } };

        // 822 obf: bootstrap._dry
        method_1989: (
            arg0: unknown,
            arg1: {
                // 822 obf: bootstrap._eqe
                method_1505: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 822 obf: bootstrap._xge
        method_1978: () => unknown;

        // 822 obf: bootstrap._xgh
        method_1981: (arg0: number, arg1: number) => void;

        // 822 obf: bootstrap._xgo
        method_1986: () => number;

        // 822 obf: bootstrap._drk
        method_1977: () => unknown;

        // 822 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_1420();
    if (var1 === AssetJobStatus.field_2028) {
        arg0.method_1979(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_1840) {
        let var2 = arg0.field_4193;
        if (var2 === undefined) {
            var2 = arg0.method_1989(field_6862, field_6863) as { field_2042: unknown; field_2043: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_4193 = var2;
            if (var2 === undefined) {
                arg0.method_1979(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_6864; var5++) {
                    const var6 = field_6866[var5];
                    if ((var6 as typeof var6 & { field_4195: number }).field_4195 < field_6865 && (var4 === -1 || (var6 as typeof var6 & { field_4195: number }).field_4195 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_4195: number }).field_4195;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_6866[var3];
                    for (let var8 = 0; var8 < field_6865; var8++) {
                        if ((var7 as typeof var7 & { field_4194: unknown[] }).field_4194[var8] === undefined) {
                            field_6880[arg0.method_1978() as number]++;
                            field_6881[var3].push({
                                messageType: arg0.method_1978(),
                                workerId: var8,
                                request: var2.field_2042
                            });
                            if (var2.field_2043 !== undefined && var2.field_2043 !== null && var2.field_2043.length > 0) {
                                field_6882[var3] = field_6882[var3].concat(var2.field_2043);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_4194: Array<{
                                        // 822 obf: bootstrap._drm
                                        method_1420: () => unknown;

                                        // 822 obf: bootstrap._qcc
                                        method_1979: (arg0: unknown) => void;
                                        // 822 obf: bootstrap._hbd
                                        field_4193: { field_2042: unknown; field_2043: { length: number } };

                                        // 822 obf: bootstrap._dry
                                        method_1989: (
                                            arg0: unknown,
                                            arg1: {
                                                // 822 obf: bootstrap._eqe
                                                method_1505: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 822 obf: bootstrap._xge
                                        method_1978: () => unknown;

                                        // 822 obf: bootstrap._xgh
                                        method_1981: (arg0: number, arg1: number) => void;

                                        // 822 obf: bootstrap._xgo
                                        method_1986: () => number;

                                        // 822 obf: bootstrap._drk
                                        method_1977: () => unknown;

                                        // 822 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_4194[var8] = arg0;
                            (var7 as typeof var7 & { field_4195: number }).field_4195++;
                            arg0.method_1979(AssetJobStatus.field_1842);
                            arg0.method_1981(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_1842) {
        if (arg0.method_1986() > 3e4) {
            throw new Error('966 ' + arg0.method_1977() + '966 ');
        }
    } else if (var1 === AssetJobStatus.field_2025) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('967 ' + var1);
    }

    return false;
};

// 822 obf: bootstrap.cbh.m
const method_5327 = (): void => {
    for (let var1 = 0; var1 < field_6864; var1++) {
        if (field_6881[var1].length > 0) {
            try {
                (
                    field_6866[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_6881[var1], field_6882[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_6881[var1].length; var3++) {
                    var2 += 'Mt: ' + field_6881[var1][var3].messageType + '\n';
                    const var4 = ($ex as { field_970: unknown }).field_970 === undefined ? $ex : ($ex as { field_970: string }).field_970;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('968 ' + var2);
                }
            }
            field_6881[var1] = [];
            field_6882[var1] = [];
        }
    }
};
