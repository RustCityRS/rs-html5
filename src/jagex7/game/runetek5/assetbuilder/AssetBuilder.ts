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

// 855 obf: bootstrap.nk.L
let method_5354: () => void;

// Candidate method: _bg = init

// 855 obf: bootstrap.nk.B
const field_6885 = false;
// 855 obf: bootstrap.nk.E
const field_6886 = false;
// 855 obf: bootstrap.nk.N
let field_6887: typeof Js5ResourceProvider;
// 855 obf: bootstrap.nk.y
let field_6888: {
    // 855 obf: bootstrap._enb
    method_1317: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 855 obf: bootstrap.nk.z
let field_6889 = 0;
{
    field_6889 = 2;
}
// 855 obf: bootstrap.nk.n
let field_6890 = 50;
// 855 obf: bootstrap.nk.b
const field_6891 = new Array<Worker>(field_6889);
// 855 obf: bootstrap.nk.v
let field_6892 = false;
// 855 obf: bootstrap.nk.e
let field_6893 = false;
// 855 obf: bootstrap.nk.s
let field_6894 = false;
// 855 obf: bootstrap.nk.F
let field_6895 = false;
// 855 obf: bootstrap.nk.A
let field_6896 = 0;
// 855 obf: bootstrap.nk.C
let field_6897 = false;
// 855 obf: bootstrap.nk.r
const field_6898 = console;
// 855 obf: bootstrap.nk.H
const field_6899 = field_6889 * 1e4;
// 855 obf: bootstrap.nk.g
const field_6900 = PriorityList({
    // 855 obf: bootstrap.nk._bld
    field_1770: 2,
    // 855 obf: bootstrap.nk._blf
    field_1771: field_6899
});
// 855 obf: bootstrap.nk.h
const field_6901 = field_6889 * 1e4;
// 855 obf: bootstrap.nk.D
const field_6902 = new IndexedList(1e3);
// 855 obf: bootstrap.nk.x
const field_6903 = new IndexedList(50);
// 855 obf: bootstrap.nk.I
const field_6904 = new Uint32Array(200);
// 855 obf: bootstrap.nk.t
const field_6905 = new Uint32Array(200);
// 855 obf: bootstrap.nk.G
const field_6906 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_6889);
// 855 obf: bootstrap.nk.i
const field_6907 = new Array<unknown[]>(field_6889);
for (let var1 = 0; var1 < field_6889; var1++) {
    field_6906[var1] = [];
    field_6907[var1] = [];
}
// 855 obf: bootstrap.nk.k
let field_6908: unknown;
// 855 obf: bootstrap.nk.q
const field_6909 = {
    // 855 obf: bootstrap.nk._dxo
    messageType: AssetWorkerMessage.field_2083,
    // 855 obf: bootstrap.nk._bns
    textureAtlasesInfo: null,
    // 855 obf: bootstrap.nk._emz
    buildLevel: null,
    // 855 obf: bootstrap.nk._emr
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 855 obf: bootstrap.nk.c
const field_6910 = [field_6909];

// 855 obf: bootstrap.nk.u
const method_5355 = (arg0: {
    // 855 obf: bootstrap.data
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
        field_6898.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_6908 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_1234) {
        (field_6891[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_6891[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_2081) {
        if (!(method_5357 as ((arg0: typeof var2) => boolean) & typeof method_5357)(var2)) {
            field_6903.method_872(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_2083) {
        const var6 = TextureAtlasManager.method_765(var2.materialIDList);
        (field_6891[var2.threadIndex] as Worker & { field_4138: { method_1794: (arg0: unknown) => void }[] }).field_4138[
            var2.workerId
        ].method_1794(var6);
        field_6909.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_6909.buildLevel = var2.buildLevel;
        field_6909.workerId = var2.workerId;
        field_6891[var2.threadIndex].postMessage(field_6910);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_6891[var7] as Worker & { field_4138: unknown[] }).field_4138[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_1805: (arg0: unknown) => void }).method_1805(var2.result);
            (var9 as typeof var9 & { method_1786: (arg0: { readonly field_2071: true; readonly field_2075: true }) => void }).method_1786(
                AssetJobStatus.FINISHED
            );
            (field_6891[var7] as Worker & { field_4138: unknown[] }).field_4138[var8] = undefined;
            (field_6891[var7] as Worker & { field_4139: number }).field_4139--;
        } else {
            throw new Error('1015 ');
        }
    } else {
        throw new Error('1016 ' + var4);
    }

    field_6904[var4]++;
};

// 855 obf: bootstrap.nk.o
const method_5356 = function method_5361(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 855 obf: bootstrap.nk.a
const method_5357 = (arg0: {
    // 855 obf: bootstrap._dro
    configGroup: unknown;
    // 855 obf: bootstrap._emy
    configIds: unknown[];
    // 855 obf: bootstrap._eic
    threadIndex: number;
    // 855 obf: bootstrap._emz
    buildLevel: unknown;
    // 855 obf: bootstrap._emr
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_6888.method_1317(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_6905[AssetWorkerMessage.field_2081]++;
        field_6891[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_2081,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 855 obf: bootstrap.nk.K
// 855 obf: bootstrap.nk
export class AssetBuilder {
    private constructor() {}

    // 855 obf: bootstrap.nk.O
    // 855 obf: bootstrap.nk._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 855 obf: bootstrap._enb
            method_1317: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_6887 = arg0;
        field_6888 = arg1;
        if (arg2 !== undefined) {
            field_6889 = arg2;
        }
        if (arg3 !== undefined) {
            field_6890 = arg3;
        }
        method_5354();
    }

    // 855 obf: bootstrap.nk._pn
    static service(): undefined {
        if (field_6908 !== undefined) {
            throw new (Error as (new (arg0: typeof field_6908) => Error) & typeof Error)(field_6908);
        }
        if (!field_6892 && MaterialManager.method_176()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_6889; var2++) {
                field_6905[AssetWorkerMessage.field_2082]++;
                field_6891[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2082,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_94()
                    }
                ]);
            }
            field_6892 = true;
        }
        if (!field_6893 && BillboardManager.method_756()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_6889; var4++) {
                field_6905[AssetWorkerMessage.field_2084]++;
                field_6891[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2084,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_6893 = true;
        }
        if (!field_6894 && ParticleManager.method_888()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_6889; var6++) {
                field_6905[AssetWorkerMessage.field_2086]++;
                field_6891[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2086,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_6894 = true;
        }
        if (!field_6895 && TextureAtlasSettings.method_78()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_6889; var8++) {
                field_6905[AssetWorkerMessage.field_2087]++;
                field_6891[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_2087,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_6895 = true;
        }
        if (!field_6892 || !field_6893 || !field_6894 || !field_6895) {
            return;
        }
        while (!field_6897 && field_6902.getSize() < field_6901 && field_6900.method_449() > 0) {
            const var9 = field_6900.getFirst();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_1507: () => unknown }).method_1507() === AssetJobStatus.field_2077) {
                (var9 as { method_1786: (arg0: { readonly field_2071: true; readonly field_2075: true }) => void }).method_1786(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_6902.method_872(var9);
            (var9 as { method_1786: (arg0: { readonly field_2071: false }) => void }).method_1786(AssetJobStatus.field_2072);
        }
        for (let var10 = field_6902.getFirst(); var10 !== undefined; var10 = field_6902.getNext()) {
            if (
                method_5359(
                    var10 as {
                        // 855 obf: bootstrap._dor
                        method_1507: () => unknown;

                        // 855 obf: bootstrap._qle
                        method_1786: (arg0: unknown) => void;
                        // 855 obf: bootstrap._hbs
                        field_4137: { field_2092: unknown; field_2093: { length: number } };

                        // 855 obf: bootstrap._dpb
                        method_1804: (
                            arg0: unknown,
                            arg1: {
                                // 855 obf: bootstrap._enb
                                method_1317: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 855 obf: bootstrap._xvb
                        method_1785: () => unknown;

                        // 855 obf: bootstrap._xvf
                        method_1788: (arg0: number, arg1: number) => void;

                        // 855 obf: bootstrap._xvl
                        method_1793: () => number;

                        // 855 obf: bootstrap._don
                        method_1784: () => unknown;

                        // 855 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_6902.remove();
            }
        }
        method_5360();
        for (let var11 = field_6903.getFirst(); var11 !== undefined; var11 = field_6903.getNext()) {
            if (
                method_5357(
                    var11 as {
                        // 855 obf: bootstrap._dro
                        configGroup: unknown;
                        // 855 obf: bootstrap._emy
                        configIds: unknown[];
                        // 855 obf: bootstrap._eic
                        threadIndex: number;
                        // 855 obf: bootstrap._emz
                        buildLevel: unknown;
                        // 855 obf: bootstrap._emr
                        workerId: number;
                    }
                )
            ) {
                field_6903.remove();
            }
        }
        if (field_6896 % 10 === 0 && field_6912 !== null) {
            field_6912.textContent = 'Queue: ' + field_6900.method_449() + '/' + field_6902.getSize();
            for (let var12 = 0; var12 < field_6889; var12++) {
                let var13 = 'Idle';
                if ((field_6891[var12] as Worker & { field_4139: number }).field_4139 !== 0) {
                    var13 = 'In progress: ' + (field_6891[var12] as Worker & { field_4139: string }).field_4139;
                }
                if (field_6913[var12].ticksPerSecond !== null) {
                    field_6913[var12].ticksPerSecond.textContent = (
                        field_6891[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_6913[var12].field_2278.textContent = (field_6891[var12] as Worker & { activity: string }).activity + '%';
                    field_6913[var12].activity.textContent = var13;
                }
            }
        }
        if (field_6897 && field_6902.getSize() === 0) {
            method_5354();
        }
        field_6896++;
    }

    // 855 obf: bootstrap.nk._hce
    static method_1851(arg0: {
        // 855 obf: bootstrap._dos
        method_235: () => unknown;

        // 855 obf: bootstrap._qle
        method_1786: (arg0: unknown) => void;

        // 855 obf: bootstrap._dor
        method_1507: () => unknown;
        // 855 obf: bootstrap._hbs
        field_4137: { field_2092: unknown; field_2093: { length: number } };

        // 855 obf: bootstrap._dpb
        method_1804: (
            arg0: unknown,
            arg1: {
                // 855 obf: bootstrap._enb
                method_1317: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 855 obf: bootstrap._xvb
        method_1785: () => unknown;

        // 855 obf: bootstrap._xvf
        method_1788: (arg0: number, arg1: number) => void;

        // 855 obf: bootstrap._xvl
        method_1793: () => number;

        // 855 obf: bootstrap._don
        method_1784: () => unknown;

        // 855 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_6897) {
            return (field_6900.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_6900.add)(arg0, arg0.method_235());
        }
        arg0.method_1786(AssetJobStatus.field_2072);
        if (!method_5359(arg0, false)) {
            field_6902.method_872(arg0);
        }
        return true;
    }

    // 855 obf: bootstrap.nk._eii
    static method_2803(): number {
        return field_6900.method_449() + field_6902.getSize();
    }

    // 855 obf: bootstrap.nk._hcf
    static method_3981(): void {
        field_6897 = true;
    }

    // 855 obf: bootstrap.nk._hcg
    static method_1617(): void {
        for (let var1 = 0; var1 < field_6889; var1++) {
            field_6905[AssetWorkerMessage.field_1783]++;
            field_6891[var1].postMessage([{ messageType: AssetWorkerMessage.field_1783 }]);
        }
    }

    // 855 obf: bootstrap.nk._hch
    static method_1618(): void {
        for (let var1 = 0; var1 < field_6889; var1++) {
            field_6905[AssetWorkerMessage.field_1784]++;
            field_6891[var1].postMessage([{ messageType: AssetWorkerMessage.field_1784 }]);
        }
    }

    // 855 obf: bootstrap.nk._hcj
    static method_13(): void {
        for (let var1 = 0; var1 < field_6889; var1++) {
            field_6905[AssetWorkerMessage.field_2085]++;
            field_6891[var1].postMessage([{ messageType: AssetWorkerMessage.field_2085 }]);
        }
    }
}

// 855 obf: bootstrap.nk.L
method_5354 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('1019 ');
    }
    for (let var1 = 0; var1 < field_6889; var1++) {
        if (field_6891[var1] !== undefined) {
            field_6891[var1].terminate();
        }
        field_6891[var1] = new Worker(GameShell.method_307().method_258() + 'f.js?1441641582487');
        field_6891[var1].postMessage = ((field_6891[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_6891[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_6891[var1].onmessage = method_5355;
        field_6891[var1].onerror = method_5356;
        (field_6891[var1] as Worker & { activity: number }).activity = 0;
        (field_6891[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_6905[AssetWorkerMessage.field_1782]++;
        field_6891[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_1782,
                threadIndex: var1
            }
        ]);
        (
            field_6891[var1] as Worker & {
                field_4138: ({ method_1794: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_4138 = new Array<{ method_1794: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_6890
        );
        (field_6891[var1] as Worker & { field_4139: number }).field_4139 = 0;
    }
    field_6892 = false;
    field_6897 = false;
};
// 855 obf: bootstrap.nk.M
let field_6912: {
    // 855 obf: bootstrap.textContent
    textContent: string;
};
// 855 obf: bootstrap.nk.d
let field_6913: { ticksPerSecond: { textContent: number }; field_2278: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_255 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_255
)((arg0): void => {
    field_6912 = arg0.getElementById('builderactivity') as {
        // 855 obf: bootstrap.textContent
        textContent: string;
    };
    field_6913 = new Array<{
        ticksPerSecond: { textContent: number };
        field_2278: { textContent: string };
        activity: { textContent: string };
    }>(field_6889);
    for (let var1 = 0; var1 < field_6889; var1++) {
        (field_6913[var1] as
            | { ticksPerSecond: { textContent: number }; field_2278: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_2278: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_2278: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 855 obf: bootstrap.nk.J
const method_5359 = (
    arg0: {
        // 855 obf: bootstrap._dor
        method_1507: () => unknown;

        // 855 obf: bootstrap._qle
        method_1786: (arg0: unknown) => void;
        // 855 obf: bootstrap._hbs
        field_4137: { field_2092: unknown; field_2093: { length: number } };

        // 855 obf: bootstrap._dpb
        method_1804: (
            arg0: unknown,
            arg1: {
                // 855 obf: bootstrap._enb
                method_1317: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 855 obf: bootstrap._xvb
        method_1785: () => unknown;

        // 855 obf: bootstrap._xvf
        method_1788: (arg0: number, arg1: number) => void;

        // 855 obf: bootstrap._xvl
        method_1793: () => number;

        // 855 obf: bootstrap._don
        method_1784: () => unknown;

        // 855 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_1507();
    if (var1 === AssetJobStatus.field_2077) {
        arg0.method_1786(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_2072) {
        let var2 = arg0.field_4137;
        if (var2 === undefined) {
            var2 = arg0.method_1804(field_6887, field_6888) as { field_2092: unknown; field_2093: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_4137 = var2;
            if (var2 === undefined) {
                arg0.method_1786(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_6889; var5++) {
                    const var6 = field_6891[var5];
                    if ((var6 as typeof var6 & { field_4139: number }).field_4139 < field_6890 && (var4 === -1 || (var6 as typeof var6 & { field_4139: number }).field_4139 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_4139: number }).field_4139;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_6891[var3];
                    for (let var8 = 0; var8 < field_6890; var8++) {
                        if ((var7 as typeof var7 & { field_4138: unknown[] }).field_4138[var8] === undefined) {
                            field_6905[arg0.method_1785() as number]++;
                            field_6906[var3].push({
                                messageType: arg0.method_1785(),
                                workerId: var8,
                                request: var2.field_2092
                            });
                            if (var2.field_2093 !== undefined && var2.field_2093 !== null && var2.field_2093.length > 0) {
                                field_6907[var3] = field_6907[var3].concat(var2.field_2093);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_4138: Array<{
                                        // 855 obf: bootstrap._dor
                                        method_1507: () => unknown;

                                        // 855 obf: bootstrap._qle
                                        method_1786: (arg0: unknown) => void;
                                        // 855 obf: bootstrap._hbs
                                        field_4137: { field_2092: unknown; field_2093: { length: number } };

                                        // 855 obf: bootstrap._dpb
                                        method_1804: (
                                            arg0: unknown,
                                            arg1: {
                                                // 855 obf: bootstrap._enb
                                                method_1317: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 855 obf: bootstrap._xvb
                                        method_1785: () => unknown;

                                        // 855 obf: bootstrap._xvf
                                        method_1788: (arg0: number, arg1: number) => void;

                                        // 855 obf: bootstrap._xvl
                                        method_1793: () => number;

                                        // 855 obf: bootstrap._don
                                        method_1784: () => unknown;

                                        // 855 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_4138[var8] = arg0;
                            (var7 as typeof var7 & { field_4139: number }).field_4139++;
                            arg0.method_1786(AssetJobStatus.field_2073);
                            arg0.method_1788(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_2073) {
        if (arg0.method_1793() > 3e4) {
            throw new Error('1020 ' + arg0.method_1784() + '1020 ');
        }
    } else if (var1 === AssetJobStatus.field_2074) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('1021 ' + var1);
    }

    return false;
};

// 855 obf: bootstrap.nk.m
const method_5360 = (): void => {
    for (let var1 = 0; var1 < field_6889; var1++) {
        if (field_6906[var1].length > 0) {
            try {
                (
                    field_6891[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_6906[var1], field_6907[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_6906[var1].length; var3++) {
                    var2 += 'Mt: ' + field_6906[var1][var3].messageType + '\n';
                    const var4 = ($ex as { field_581: unknown }).field_581 === undefined ? $ex : ($ex as { field_581: string }).field_581;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('1022 ' + var2);
                }
            }
            field_6906[var1] = [];
            field_6907[var1] = [];
        }
    }
};
