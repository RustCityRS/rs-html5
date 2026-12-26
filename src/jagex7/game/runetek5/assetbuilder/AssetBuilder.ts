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

// 789 obf: bootstrap.brz.J
let method_5285: () => void;

// Candidate method: _bi = init
// Candidate method: _ph = service

// 789 obf: bootstrap.brz.z
const field_6873 = false;
// 789 obf: bootstrap.brz.C
const field_6874 = false;
// 789 obf: bootstrap.brz.L
let field_6875: typeof Js5ResourceProvider;
// 789 obf: bootstrap.brz.A
let field_6876: {
    // 789 obf: bootstrap._enp
    method_1493: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 789 obf: bootstrap.brz.x
let field_6877 = 0;
{
    field_6877 = 2;
}
// 789 obf: bootstrap.brz.m
let field_6878 = 50;
// 789 obf: bootstrap.brz.N
const field_6879 = new Array<Worker>(field_6877);
// 789 obf: bootstrap.brz.u
let field_6880 = false;
// 789 obf: bootstrap.brz.d
let field_6881 = false;
// 789 obf: bootstrap.brz.r
let field_6882 = false;
// 789 obf: bootstrap.brz.D
let field_6883 = false;
// 789 obf: bootstrap.brz.y
let field_6884 = 0;
// 789 obf: bootstrap.brz.B
let field_6885 = false;
// 789 obf: bootstrap.brz.q
const field_6886 = console;
// 789 obf: bootstrap.brz.F
const field_6887 = field_6877 * 1e4;
// 789 obf: bootstrap.brz.e
const field_6888 = PriorityList({
    // 789 obf: bootstrap.brz._bky
    field_1272: 2,
    // 789 obf: bootstrap.brz._bla
    field_1273: field_6887
});
// 789 obf: bootstrap.brz.f
const field_6889 = field_6877 * 1e4;
// 789 obf: bootstrap.brz.k
const field_6890 = new IndexedList(1e3);
// 789 obf: bootstrap.brz.v
const field_6891 = new IndexedList(50);
// 789 obf: bootstrap.brz.G
const field_6892 = new Uint32Array(200);
// 789 obf: bootstrap.brz.s
const field_6893 = new Uint32Array(200);
// 789 obf: bootstrap.brz.E
const field_6894 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_6877);
// 789 obf: bootstrap.brz.g
const field_6895 = new Array<unknown[]>(field_6877);
for (let var1 = 0; var1 < field_6877; var1++) {
    field_6894[var1] = [];
    field_6895[var1] = [];
}
// 789 obf: bootstrap.brz.i
let field_6896: unknown;
// 789 obf: bootstrap.brz.o
const field_6897 = {
    // 789 obf: bootstrap.brz._dyn
    messageType: AssetWorkerMessage.field_3083,
    // 789 obf: bootstrap.brz._bnm
    textureAtlasesInfo: null,
    // 789 obf: bootstrap.brz._enn
    buildLevel: null,
    // 789 obf: bootstrap.brz._ene
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 789 obf: bootstrap.brz.b
const field_6898 = [field_6897];

// 789 obf: bootstrap.brz.t
const method_5286 = (arg0: {
    // 789 obf: bootstrap.data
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
        field_6886.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_6896 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_1255) {
        (field_6879[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_6879[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_3081) {
        if (!(method_5288 as ((arg0: typeof var2) => boolean) & typeof method_5288)(var2)) {
            field_6891.method_519(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_3083) {
        const var6 = TextureAtlasManager.method_550(var2.materialIDList);
        (field_6879[var2.threadIndex] as Worker & { field_4231: { method_2685: (arg0: unknown) => void }[] }).field_4231[
            var2.workerId
        ].method_2685(var6);
        field_6897.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_6897.buildLevel = var2.buildLevel;
        field_6897.workerId = var2.workerId;
        field_6879[var2.threadIndex].postMessage(field_6898);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_6879[var7] as Worker & { field_4231: unknown[] }).field_4231[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_2898: (arg0: unknown) => void }).method_2898(var2.result);
            (var9 as typeof var9 & { method_2889: (arg0: { readonly field_3280: true; readonly field_3282: true }) => void }).method_2889(
                AssetJobStatus.FINISHED
            );
            (field_6879[var7] as Worker & { field_4231: unknown[] }).field_4231[var8] = undefined;
            (field_6879[var7] as Worker & { field_4232: number }).field_4232--;
        } else {
            throw new Error('653 ');
        }
    } else {
        throw new Error('654 ' + var4);
    }

    field_6892[var4]++;
};

// 789 obf: bootstrap.brz.n
const method_5287 = function method_5292(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 789 obf: bootstrap.brz.a
const method_5288 = (arg0: {
    // 789 obf: bootstrap._dsv
    configGroup: unknown;
    // 789 obf: bootstrap._enl
    configIds: unknown[];
    // 789 obf: bootstrap._eir
    threadIndex: number;
    // 789 obf: bootstrap._enn
    buildLevel: unknown;
    // 789 obf: bootstrap._ene
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_6876.method_1493(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_6893[AssetWorkerMessage.field_3081]++;
        field_6879[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_3081,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 789 obf: bootstrap.brz.I
// 789 obf: bootstrap.brz
export class AssetBuilder {
    private constructor() {}

    // 789 obf: bootstrap.brz.M
    // 789 obf: bootstrap.brz._bi
    static method_27(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 789 obf: bootstrap._enp
            method_1493: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_6875 = arg0;
        field_6876 = arg1;
        if (arg2 !== undefined) {
            field_6877 = arg2;
        }
        if (arg3 !== undefined) {
            field_6878 = arg3;
        }
        method_5285();
    }

    // 789 obf: bootstrap.brz._ph
    static method_138(): undefined {
        if (field_6896 !== undefined) {
            throw new (Error as (new (arg0: typeof field_6896) => Error) & typeof Error)(field_6896);
        }
        if (!field_6880 && MaterialManager.method_140()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_6877; var2++) {
                field_6893[AssetWorkerMessage.field_3082]++;
                field_6879[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_3082,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_171()
                    }
                ]);
            }
            field_6880 = true;
        }
        if (!field_6881 && BillboardManager.method_935()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_6877; var4++) {
                field_6893[AssetWorkerMessage.field_3084]++;
                field_6879[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_3084,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_6881 = true;
        }
        if (!field_6882 && ParticleManager.method_965()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_6877; var6++) {
                field_6893[AssetWorkerMessage.field_3086]++;
                field_6879[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_3086,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_6882 = true;
        }
        if (!field_6883 && TextureAtlasSettings.method_144()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_6877; var8++) {
                field_6893[AssetWorkerMessage.field_3087]++;
                field_6879[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_3087,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_6883 = true;
        }
        if (!field_6880 || !field_6881 || !field_6882 || !field_6883) {
            return;
        }
        while (!field_6885 && field_6890.getSize() < field_6889 && field_6888.method_527() > 0) {
            const var9 = field_6888.method_150();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_2213: () => unknown }).method_2213() === AssetJobStatus.field_3284) {
                (var9 as { method_2889: (arg0: { readonly field_3280: true; readonly field_3282: true }) => void }).method_2889(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_6890.method_519(var9);
            (var9 as { method_2889: (arg0: { readonly field_3280: false }) => void }).method_2889(AssetJobStatus.field_3101);
        }
        for (let var10 = field_6890.method_150(); var10 !== undefined; var10 = field_6890.method_151()) {
            if (
                method_5290(
                    var10 as {
                        // 789 obf: bootstrap._dpx
                        method_2213: () => unknown;

                        // 789 obf: bootstrap._wom
                        method_2889: (arg0: unknown) => void;
                        // 789 obf: bootstrap._gwx
                        field_4230: { field_3287: unknown; field_3288: { length: number } };

                        // 789 obf: bootstrap._dqi
                        method_2677: (
                            arg0: unknown,
                            arg1: {
                                // 789 obf: bootstrap._enp
                                method_1493: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 789 obf: bootstrap._wol
                        method_2888: () => unknown;

                        // 789 obf: bootstrap._woo
                        method_2891: (arg0: number, arg1: number) => void;

                        // 789 obf: bootstrap._wou
                        method_2896: () => number;

                        // 789 obf: bootstrap._dpt
                        method_2670: () => unknown;

                        // 789 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_6890.remove();
            }
        }
        method_5291();
        for (let var11 = field_6891.method_150(); var11 !== undefined; var11 = field_6891.method_151()) {
            if (
                method_5288(
                    var11 as {
                        // 789 obf: bootstrap._dsv
                        configGroup: unknown;
                        // 789 obf: bootstrap._enl
                        configIds: unknown[];
                        // 789 obf: bootstrap._eir
                        threadIndex: number;
                        // 789 obf: bootstrap._enn
                        buildLevel: unknown;
                        // 789 obf: bootstrap._ene
                        workerId: number;
                    }
                )
            ) {
                field_6891.remove();
            }
        }
        if (field_6884 % 10 === 0 && field_6900 !== null) {
            field_6900.textContent = 'Queue: ' + field_6888.method_527() + '/' + field_6890.getSize();
            for (let var12 = 0; var12 < field_6877; var12++) {
                let var13 = 'Idle';
                if ((field_6879[var12] as Worker & { field_4232: number }).field_4232 !== 0) {
                    var13 = 'In progress: ' + (field_6879[var12] as Worker & { field_4232: string }).field_4232;
                }
                if (field_6901[var12].ticksPerSecond !== null) {
                    field_6901[var12].ticksPerSecond.textContent = (
                        field_6879[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_6901[var12].field_3145.textContent = (field_6879[var12] as Worker & { activity: string }).activity + '%';
                    field_6901[var12].activity.textContent = var13;
                }
            }
        }
        if (field_6885 && field_6890.getSize() === 0) {
            method_5285();
        }
        field_6884++;
    }

    // 789 obf: bootstrap.brz._gxi
    static method_3157(arg0: {
        // 789 obf: bootstrap._dpz
        method_1223: () => unknown;

        // 789 obf: bootstrap._wom
        method_2889: (arg0: unknown) => void;

        // 789 obf: bootstrap._dpx
        method_2213: () => unknown;
        // 789 obf: bootstrap._gwx
        field_4230: { field_3287: unknown; field_3288: { length: number } };

        // 789 obf: bootstrap._dqi
        method_2677: (
            arg0: unknown,
            arg1: {
                // 789 obf: bootstrap._enp
                method_1493: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 789 obf: bootstrap._wol
        method_2888: () => unknown;

        // 789 obf: bootstrap._woo
        method_2891: (arg0: number, arg1: number) => void;

        // 789 obf: bootstrap._wou
        method_2896: () => number;

        // 789 obf: bootstrap._dpt
        method_2670: () => unknown;

        // 789 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_6885) {
            return (field_6888.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_6888.add)(arg0, arg0.method_1223());
        }
        arg0.method_2889(AssetJobStatus.field_3101);
        if (!method_5290(arg0, false)) {
            field_6890.method_519(arg0);
        }
        return true;
    }

    // 789 obf: bootstrap.brz._eiv
    static method_3836(): number {
        return field_6888.method_527() + field_6890.getSize();
    }

    // 789 obf: bootstrap.brz._gxk
    static method_3972(): void {
        field_6885 = true;
    }

    // 789 obf: bootstrap.brz._gxl
    static method_1187(): void {
        for (let var1 = 0; var1 < field_6877; var1++) {
            field_6893[AssetWorkerMessage.field_1256]++;
            field_6879[var1].postMessage([{ messageType: AssetWorkerMessage.field_1256 }]);
        }
    }

    // 789 obf: bootstrap.brz._gxn
    static method_1188(): void {
        for (let var1 = 0; var1 < field_6877; var1++) {
            field_6893[AssetWorkerMessage.field_1257]++;
            field_6879[var1].postMessage([{ messageType: AssetWorkerMessage.field_1257 }]);
        }
    }

    // 789 obf: bootstrap.brz._gxp
    static method_25(): void {
        for (let var1 = 0; var1 < field_6877; var1++) {
            field_6893[AssetWorkerMessage.field_3085]++;
            field_6879[var1].postMessage([{ messageType: AssetWorkerMessage.field_3085 }]);
        }
    }
}

// 789 obf: bootstrap.brz.J
method_5285 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('657 ');
    }
    for (let var1 = 0; var1 < field_6877; var1++) {
        if (field_6879[var1] !== undefined) {
            field_6879[var1].terminate();
        }
        field_6879[var1] = new Worker(GameShell.method_962().method_836() + 'e.js');
        field_6879[var1].postMessage = ((field_6879[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_6879[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_6879[var1].onmessage = method_5286;
        field_6879[var1].onerror = method_5287;
        (field_6879[var1] as Worker & { activity: number }).activity = 0;
        (field_6879[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_6893[AssetWorkerMessage.field_1254]++;
        field_6879[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_1254,
                threadIndex: var1
            }
        ]);
        (
            field_6879[var1] as Worker & {
                field_4231: ({ method_2685: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_4231 = new Array<{ method_2685: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_6878
        );
        (field_6879[var1] as Worker & { field_4232: number }).field_4232 = 0;
    }
    field_6880 = false;
    field_6885 = false;
};
// 789 obf: bootstrap.brz.K
let field_6900: {
    // 789 obf: bootstrap.textContent
    textContent: string;
};
// 789 obf: bootstrap.brz.c
let field_6901: { ticksPerSecond: { textContent: number }; field_3145: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_731 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_731
)((arg0): void => {
    field_6900 = arg0.getElementById('builderactivity') as {
        // 789 obf: bootstrap.textContent
        textContent: string;
    };
    field_6901 = new Array<{
        ticksPerSecond: { textContent: number };
        field_3145: { textContent: string };
        activity: { textContent: string };
    }>(field_6877);
    for (let var1 = 0; var1 < field_6877; var1++) {
        (field_6901[var1] as
            | { ticksPerSecond: { textContent: number }; field_3145: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_3145: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_3145: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 789 obf: bootstrap.brz.H
const method_5290 = (
    arg0: {
        // 789 obf: bootstrap._dpx
        method_2213: () => unknown;

        // 789 obf: bootstrap._wom
        method_2889: (arg0: unknown) => void;
        // 789 obf: bootstrap._gwx
        field_4230: { field_3287: unknown; field_3288: { length: number } };

        // 789 obf: bootstrap._dqi
        method_2677: (
            arg0: unknown,
            arg1: {
                // 789 obf: bootstrap._enp
                method_1493: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 789 obf: bootstrap._wol
        method_2888: () => unknown;

        // 789 obf: bootstrap._woo
        method_2891: (arg0: number, arg1: number) => void;

        // 789 obf: bootstrap._wou
        method_2896: () => number;

        // 789 obf: bootstrap._dpt
        method_2670: () => unknown;

        // 789 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_2213();
    if (var1 === AssetJobStatus.field_3284) {
        arg0.method_2889(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_3101) {
        let var2 = arg0.field_4230;
        if (var2 === undefined) {
            var2 = arg0.method_2677(field_6875, field_6876) as { field_3287: unknown; field_3288: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_4230 = var2;
            if (var2 === undefined) {
                arg0.method_2889(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_6877; var5++) {
                    const var6 = field_6879[var5];
                    if ((var6 as typeof var6 & { field_4232: number }).field_4232 < field_6878 && (var4 === -1 || (var6 as typeof var6 & { field_4232: number }).field_4232 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_4232: number }).field_4232;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_6879[var3];
                    for (let var8 = 0; var8 < field_6878; var8++) {
                        if ((var7 as typeof var7 & { field_4231: unknown[] }).field_4231[var8] === undefined) {
                            field_6893[arg0.method_2888() as number]++;
                            field_6894[var3].push({
                                messageType: arg0.method_2888(),
                                workerId: var8,
                                request: var2.field_3287
                            });
                            if (var2.field_3288 !== undefined && var2.field_3288 !== null && var2.field_3288.length > 0) {
                                field_6895[var3] = field_6895[var3].concat(var2.field_3288);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_4231: Array<{
                                        // 789 obf: bootstrap._dpx
                                        method_2213: () => unknown;

                                        // 789 obf: bootstrap._wom
                                        method_2889: (arg0: unknown) => void;
                                        // 789 obf: bootstrap._gwx
                                        field_4230: { field_3287: unknown; field_3288: { length: number } };

                                        // 789 obf: bootstrap._dqi
                                        method_2677: (
                                            arg0: unknown,
                                            arg1: {
                                                // 789 obf: bootstrap._enp
                                                method_1493: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 789 obf: bootstrap._wol
                                        method_2888: () => unknown;

                                        // 789 obf: bootstrap._woo
                                        method_2891: (arg0: number, arg1: number) => void;

                                        // 789 obf: bootstrap._wou
                                        method_2896: () => number;

                                        // 789 obf: bootstrap._dpt
                                        method_2670: () => unknown;

                                        // 789 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_4231[var8] = arg0;
                            (var7 as typeof var7 & { field_4232: number }).field_4232++;
                            arg0.method_2889(AssetJobStatus.field_3103);
                            arg0.method_2891(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_3103) {
        if (arg0.method_2896() > 3e4) {
            throw new Error('658 ' + arg0.method_2670() + '658 ');
        }
    } else if (var1 === AssetJobStatus.field_3281) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('659 ' + var1);
    }

    return false;
};

// 789 obf: bootstrap.brz.j
const method_5291 = (): void => {
    for (let var1 = 0; var1 < field_6877; var1++) {
        if (field_6894[var1].length > 0) {
            try {
                (
                    field_6879[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_6894[var1], field_6895[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_6894[var1].length; var3++) {
                    var2 += 'Mt: ' + field_6894[var1][var3].messageType + '\n';
                    const var4 = ($ex as { field_788: unknown }).field_788 === undefined ? $ex : ($ex as { field_788: string }).field_788;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('660 ' + var2);
                }
            }
            field_6894[var1] = [];
            field_6895[var1] = [];
        }
    }
};
