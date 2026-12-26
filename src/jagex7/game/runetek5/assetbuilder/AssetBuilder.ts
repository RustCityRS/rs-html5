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

// 854 obf: bootstrap.po.L
let method_5360: () => void;

// Candidate method: _bg = init

// 854 obf: bootstrap.po.C
const field_6984 = false;
// 854 obf: bootstrap.po.E
const field_6985 = false;
// 854 obf: bootstrap.po.N
let field_6986: typeof Js5ResourceProvider;
// 854 obf: bootstrap.po.u
let field_6987: {
    // 854 obf: bootstrap._eog
    method_1522: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
};
// 854 obf: bootstrap.po.z
let field_6988 = 0;
{
    field_6988 = 2;
}
// 854 obf: bootstrap.po.n
let field_6989 = 50;
// 854 obf: bootstrap.po.b
const field_6990 = new Array<Worker>(field_6988);
// 854 obf: bootstrap.po.x
let field_6991 = false;
// 854 obf: bootstrap.po.g
let field_6992 = false;
// 854 obf: bootstrap.po.s
let field_6993 = false;
// 854 obf: bootstrap.po.F
let field_6994 = false;
// 854 obf: bootstrap.po.A
let field_6995 = 0;
// 854 obf: bootstrap.po.D
let field_6996 = false;
// 854 obf: bootstrap.po.r
const field_6997 = console;
// 854 obf: bootstrap.po.H
const field_6998 = field_6988 * 1e4;
// 854 obf: bootstrap.po.h
const field_6999 = PriorityList({
    // 854 obf: bootstrap.po._blh
    field_1151: 2,
    // 854 obf: bootstrap.po._bli
    field_1152: field_6998
});
// 854 obf: bootstrap.po.i
const field_7000 = field_6988 * 1e4;
// 854 obf: bootstrap.po.B
const field_7001 = new IndexedList(1e3);
// 854 obf: bootstrap.po.y
const field_7002 = new IndexedList(50);
// 854 obf: bootstrap.po.I
const field_7003 = new Uint32Array(200);
// 854 obf: bootstrap.po.t
const field_7004 = new Uint32Array(200);
// 854 obf: bootstrap.po.G
const field_7005 = new Array<{ messageType: unknown; workerId: number; request: unknown }[]>(field_6988);
// 854 obf: bootstrap.po.j
const field_7006 = new Array<unknown[]>(field_6988);
for (let var1 = 0; var1 < field_6988; var1++) {
    field_7005[var1] = [];
    field_7006[var1] = [];
}
// 854 obf: bootstrap.po.k
let field_7007: unknown;
// 854 obf: bootstrap.po.q
const field_7008 = {
    // 854 obf: bootstrap.po._dyd
    messageType: AssetWorkerMessage.field_1012,
    // 854 obf: bootstrap.po._boa
    textureAtlasesInfo: null,
    // 854 obf: bootstrap.po._eoe
    buildLevel: null,
    // 854 obf: bootstrap.po._env
    workerId: null as number | null
} as { messageType: number; textureAtlasesInfo: unknown; buildLevel: unknown; workerId: number };
// 854 obf: bootstrap.po.c
const field_7009 = [field_7008];

// 854 obf: bootstrap.po.v
const method_5361 = (arg0: {
    // 854 obf: bootstrap.data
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
        field_6997.log('%c' + var2.logMessage, 'color:#bada55');
    } else if (var4 === AssetWorkerMessage.ERROR) {
        field_7007 = var2.stack;
    } else if (var4 === AssetWorkerMessage.field_1009) {
        (field_6990[var2.threadIndex] as Worker & { activity: number }).activity = var2.activity;
        (field_6990[var2.threadIndex] as Worker & { ticksPerSecond: number }).ticksPerSecond = var2.ticksPerSecond;
    } else if (var4 === AssetWorkerMessage.field_1010) {
        if (!(method_5363 as ((arg0: typeof var2) => boolean) & typeof method_5363)(var2)) {
            field_7002.method_842(var2);
        }
    } else if (var4 === AssetWorkerMessage.field_1012) {
        const var6 = TextureAtlasManager.method_454(var2.materialIDList);
        (field_6990[var2.threadIndex] as Worker & { field_4203: { method_983: (arg0: unknown) => void }[] }).field_4203[
            var2.workerId
        ].method_983(var6);
        field_7008.textureAtlasesInfo = (var6 as { serialize: (arg0: boolean, arg1: boolean) => unknown }).serialize(true, true);
        field_7008.buildLevel = var2.buildLevel;
        field_7008.workerId = var2.workerId;
        field_6990[var2.threadIndex].postMessage(field_7009);
    } else if (var4 === AssetWorkerMessage.COMPLETE) {
        const var7 = var2.threadIndex;
        const var8 = var2.workerId;
        const var9 = (field_6990[var7] as Worker & { field_4203: unknown[] }).field_4203[var8];
        if (var9 !== undefined) {
            (var9 as typeof var9 & { method_987: (arg0: unknown) => void }).method_987(var2.result);
            (var9 as typeof var9 & { method_973: (arg0: { readonly field_998: true; readonly field_1002: true }) => void }).method_973(
                AssetJobStatus.FINISHED
            );
            (field_6990[var7] as Worker & { field_4203: unknown[] }).field_4203[var8] = undefined;
            (field_6990[var7] as Worker & { field_4204: number }).field_4204--;
        } else {
            throw new Error('1224 ');
        }
    } else {
        throw new Error('1225 ' + var4);
    }

    field_7003[var4]++;
};

// 854 obf: bootstrap.po.o
const method_5362 = function method_5367(): void {
    {
        throw new (Error as (new (arg0: typeof arguments) => Error) & typeof Error)(arguments);
    }
};

// 854 obf: bootstrap.po.a
const method_5363 = (arg0: {
    // 854 obf: bootstrap._drz
    configGroup: unknown;
    // 854 obf: bootstrap._eoc
    configIds: unknown[];
    // 854 obf: bootstrap._eja
    threadIndex: number;
    // 854 obf: bootstrap._eoe
    buildLevel: unknown;
    // 854 obf: bootstrap._env
    workerId: number;
}): boolean => {
    const var1 = arg0.configGroup;
    const var2 = arg0.configIds;
    const var3 = new Array<unknown>(var2.length);
    let var4 = true;
    for (let var5 = 0; var5 < var2.length; var5++) {
        const var6 = field_6987.method_1522(var1, var2[var5]);
        if (var6 === null) {
            var4 = false;
        } else {
            var3[var5] = var6.serialize();
        }
    }
    if (var4) {
        field_7004[AssetWorkerMessage.field_1010]++;
        field_6990[arg0.threadIndex].postMessage([
            {
                messageType: AssetWorkerMessage.field_1010,
                configList: var3,
                buildLevel: arg0.buildLevel,
                workerId: arg0.workerId
            }
        ]);
    }
    return var4;
};

// 854 obf: bootstrap.po.K
// 854 obf: bootstrap.po
export class AssetBuilder {
    private constructor() {}

    // 854 obf: bootstrap.po.O
    // 854 obf: bootstrap.po._bg
    static method_1(
        arg0: typeof Js5ResourceProvider,
        arg1: {
            // 854 obf: bootstrap._eog
            method_1522: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
        },
        arg2?: number,
        arg3?: number
    ): void {
        field_6986 = arg0;
        field_6987 = arg1;
        if (arg2 !== undefined) {
            field_6988 = arg2;
        }
        if (arg3 !== undefined) {
            field_6989 = arg3;
        }
        method_5360();
    }

    // 854 obf: bootstrap.po._pu
    static service(): undefined {
        if (field_7007 !== undefined) {
            throw new (Error as (new (arg0: typeof field_7007) => Error) & typeof Error)(field_7007);
        }
        if (!field_6991 && MaterialManager.method_448()) {
            const var1 = MaterialManager.serialize();
            for (let var2 = 0; var2 < field_6988; var2++) {
                field_7004[AssetWorkerMessage.field_1011]++;
                field_6990[var2].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1011,
                        materialSnapshot: var1,
                        textureFloatSupported: TextureManager.method_305()
                    }
                ]);
            }
            field_6991 = true;
        }
        if (!field_6992 && BillboardManager.method_883()) {
            const var3 = BillboardManager.serialize();
            for (let var4 = 0; var4 < field_6988; var4++) {
                field_7004[AssetWorkerMessage.field_1014]++;
                field_6990[var4].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1014,
                        billboardSnapshot: var3
                    }
                ]);
            }
            field_6992 = true;
        }
        if (!field_6993 && ParticleManager.method_844()) {
            const var5 = ParticleManager.serialize();
            for (let var6 = 0; var6 < field_6988; var6++) {
                field_7004[AssetWorkerMessage.field_1017]++;
                field_6990[var6].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1017,
                        particleSnapshot: var5
                    }
                ]);
            }
            field_6993 = true;
        }
        if (!field_6994 && TextureAtlasSettings.method_356()) {
            const var7 = TextureAtlasSettings.serialize();
            for (let var8 = 0; var8 < field_6988; var8++) {
                field_7004[AssetWorkerMessage.field_1018]++;
                field_6990[var8].postMessage([
                    {
                        messageType: AssetWorkerMessage.field_1018,
                        textureAtlasSettings: var7
                    }
                ]);
            }
            field_6994 = true;
        }
        if (!field_6991 || !field_6992 || !field_6993 || !field_6994) {
            return;
        }
        while (!field_6996 && field_7001.getSize() < field_7000 && field_6999.method_68() > 0) {
            const var9 = field_6999.method_517();
            (var9 as { unlink2: () => void }).unlink2();
            if ((var9 as { method_974: () => unknown }).method_974() === AssetJobStatus.field_1004) {
                (var9 as { method_973: (arg0: { readonly field_998: true; readonly field_1002: true }) => void }).method_973(
                    AssetJobStatus.FINISHED
                );
                continue;
            }
            field_7001.method_842(var9);
            (var9 as { method_973: (arg0: { readonly field_998: false }) => void }).method_973(AssetJobStatus.field_999);
        }
        for (let var10 = field_7001.method_517(); var10 !== undefined; var10 = field_7001.method_518()) {
            if (
                method_5365(
                    var10 as {
                        // 854 obf: bootstrap._dpl
                        method_974: () => unknown;

                        // 854 obf: bootstrap._qlc
                        method_973: (arg0: unknown) => void;
                        // 854 obf: bootstrap._hbh
                        field_4202: { field_1038: unknown; field_1039: { length: number } };

                        // 854 obf: bootstrap._dpx
                        method_985: (
                            arg0: unknown,
                            arg1: {
                                // 854 obf: bootstrap._eog
                                method_1522: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                            }
                        ) => unknown;

                        // 854 obf: bootstrap._xum
                        method_972: () => unknown;

                        // 854 obf: bootstrap._xup
                        method_977: (arg0: number, arg1: number) => void;

                        // 854 obf: bootstrap._xuu
                        method_982: () => number;

                        // 854 obf: bootstrap._dpi
                        method_971: () => unknown;

                        // 854 obf: bootstrap.tidyup
                        tidyup: () => void;
                    },
                    true
                )
            ) {
                field_7001.remove();
            }
        }
        method_5366();
        for (let var11 = field_7002.method_517(); var11 !== undefined; var11 = field_7002.method_518()) {
            if (
                method_5363(
                    var11 as {
                        // 854 obf: bootstrap._drz
                        configGroup: unknown;
                        // 854 obf: bootstrap._eoc
                        configIds: unknown[];
                        // 854 obf: bootstrap._eja
                        threadIndex: number;
                        // 854 obf: bootstrap._eoe
                        buildLevel: unknown;
                        // 854 obf: bootstrap._env
                        workerId: number;
                    }
                )
            ) {
                field_7002.remove();
            }
        }
        if (field_6995 % 10 === 0 && field_7011 !== null) {
            field_7011.textContent = 'Queue: ' + field_6999.method_68() + '/' + field_7001.getSize();
            for (let var12 = 0; var12 < field_6988; var12++) {
                let var13 = 'Idle';
                if ((field_6990[var12] as Worker & { field_4204: number }).field_4204 !== 0) {
                    var13 = 'In progress: ' + (field_6990[var12] as Worker & { field_4204: string }).field_4204;
                }
                if (field_7012[var12].ticksPerSecond !== null) {
                    field_7012[var12].ticksPerSecond.textContent = (
                        field_6990[var12] as Worker & { ticksPerSecond: number }
                    ).ticksPerSecond;
                    field_7012[var12].field_1746.textContent = (field_6990[var12] as Worker & { activity: string }).activity + '%';
                    field_7012[var12].activity.textContent = var13;
                }
            }
        }
        if (field_6996 && field_7001.getSize() === 0) {
            method_5360();
        }
        field_6995++;
    }

    // 854 obf: bootstrap.po._hbs
    static method_1665(arg0: {
        // 854 obf: bootstrap._dpn
        method_976: () => unknown;

        // 854 obf: bootstrap._qlc
        method_973: (arg0: unknown) => void;

        // 854 obf: bootstrap._dpl
        method_974: () => unknown;
        // 854 obf: bootstrap._hbh
        field_4202: { field_1038: unknown; field_1039: { length: number } };

        // 854 obf: bootstrap._dpx
        method_985: (
            arg0: unknown,
            arg1: {
                // 854 obf: bootstrap._eog
                method_1522: (arg0: number, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 854 obf: bootstrap._xum
        method_972: () => unknown;

        // 854 obf: bootstrap._xup
        method_977: (arg0: number, arg1: number) => void;

        // 854 obf: bootstrap._xuu
        method_982: () => number;

        // 854 obf: bootstrap._dpi
        method_971: () => unknown;

        // 854 obf: bootstrap.tidyup
        tidyup: () => void;
    }): boolean {
        if (field_6996) {
            return (field_6999.add as ((arg0_2: typeof arg0, arg1: unknown) => boolean) & typeof field_6999.add)(arg0, arg0.method_976());
        }
        arg0.method_973(AssetJobStatus.field_999);
        if (!method_5365(arg0, false)) {
            field_7001.method_842(arg0);
        }
        return true;
    }

    // 854 obf: bootstrap.po._ejf
    static method_2000(): number {
        return field_6999.method_68() + field_7001.getSize();
    }

    // 854 obf: bootstrap.po._hbu
    static method_4010(): void {
        field_6996 = true;
    }

    // 854 obf: bootstrap.po._hbv
    static method_1235(): void {
        for (let var1 = 0; var1 < field_6988; var1++) {
            field_7004[AssetWorkerMessage.field_1013]++;
            field_6990[var1].postMessage([{ messageType: AssetWorkerMessage.field_1013 }]);
        }
    }

    // 854 obf: bootstrap.po._hbw
    static method_1236(): void {
        for (let var1 = 0; var1 < field_6988; var1++) {
            field_7004[AssetWorkerMessage.field_1015]++;
            field_6990[var1].postMessage([{ messageType: AssetWorkerMessage.field_1015 }]);
        }
    }

    // 854 obf: bootstrap.po._hbx
    static method_13(): void {
        for (let var1 = 0; var1 < field_6988; var1++) {
            field_7004[AssetWorkerMessage.field_1016]++;
            field_6990[var1].postMessage([{ messageType: AssetWorkerMessage.field_1016 }]);
        }
    }
}

// 854 obf: bootstrap.po.L
method_5360 = (): void => {
    if (!(WebGLSupportQuery as typeof WebGLSupportQuery & { isWebWorkersSupported: () => unknown }).isWebWorkersSupported()) {
        throw new Error('1228 ');
    }
    for (let var1 = 0; var1 < field_6988; var1++) {
        if (field_6990[var1] !== undefined) {
            field_6990[var1].terminate();
        }
        field_6990[var1] = new Worker(GameShell.method_1219().method_1186() + 'f.js?1441211939198');
        field_6990[var1].postMessage = ((field_6990[var1] as Worker & { webkitPostMessage: unknown }).webkitPostMessage ||
            field_6990[var1].postMessage) as typeof Worker.prototype.postMessage;
        field_6990[var1].onmessage = method_5361;
        field_6990[var1].onerror = method_5362;
        (field_6990[var1] as Worker & { activity: number }).activity = 0;
        (field_6990[var1] as Worker & { ticksPerSecond: number }).ticksPerSecond = 0;
        field_7004[AssetWorkerMessage.field_1008]++;
        field_6990[var1].postMessage([
            {
                messageType: AssetWorkerMessage.field_1008,
                threadIndex: var1
            }
        ]);
        (
            field_6990[var1] as Worker & {
                field_4203: ({ method_983: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined)[];
            }
        ).field_4203 = new Array<{ method_983: (arg0: { serialize: (arg0: boolean, arg1: boolean) => unknown }) => void } | undefined>(
            field_6989
        );
        (field_6990[var1] as Worker & { field_4204: number }).field_4204 = 0;
    }
    field_6991 = false;
    field_6996 = false;
};
// 854 obf: bootstrap.po.M
let field_7011: {
    // 854 obf: bootstrap.textContent
    textContent: string;
};
// 854 obf: bootstrap.po.e
let field_7012: { ticksPerSecond: { textContent: number }; field_1746: { textContent: string }; activity: { textContent: string } }[];
(
    DebugMonitor.method_1175 as ((
        arg0: (arg0: { getElementById: (arg0: string) => { textContent: string } | { textContent: number } }) => void
    ) => void) &
        typeof DebugMonitor.method_1175
)((arg0): void => {
    field_7011 = arg0.getElementById('builderactivity') as {
        // 854 obf: bootstrap.textContent
        textContent: string;
    };
    field_7012 = new Array<{
        ticksPerSecond: { textContent: number };
        field_1746: { textContent: string };
        activity: { textContent: string };
    }>(field_6988);
    for (let var1 = 0; var1 < field_6988; var1++) {
        (field_7012[var1] as
            | { ticksPerSecond: { textContent: number }; field_1746: { textContent: string }; activity: { textContent: string } }
            | {
                  ticksPerSecond: { textContent: string } | { textContent: number };
                  field_1746: { textContent: string } | { textContent: number };
                  activity: { textContent: string } | { textContent: number };
              }) = {
            ticksPerSecond: arg0.getElementById('w' + var1 + 'lps'),
            field_1746: arg0.getElementById('w' + var1 + 'active'),
            activity: arg0.getElementById('w' + var1 + 'activity')
        };
    }
});

// 854 obf: bootstrap.po.J
const method_5365 = (
    arg0: {
        // 854 obf: bootstrap._dpl
        method_974: () => unknown;

        // 854 obf: bootstrap._qlc
        method_973: (arg0: unknown) => void;
        // 854 obf: bootstrap._hbh
        field_4202: { field_1038: unknown; field_1039: { length: number } };

        // 854 obf: bootstrap._dpx
        method_985: (
            arg0: unknown,
            arg1: {
                // 854 obf: bootstrap._eog
                method_1522: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
            }
        ) => unknown;

        // 854 obf: bootstrap._xum
        method_972: () => unknown;

        // 854 obf: bootstrap._xup
        method_977: (arg0: number, arg1: number) => void;

        // 854 obf: bootstrap._xuu
        method_982: () => number;

        // 854 obf: bootstrap._dpi
        method_971: () => unknown;

        // 854 obf: bootstrap.tidyup
        tidyup: () => void;
    },
    arg1?: boolean
): boolean => {
    let var1 = arg0.method_974();
    if (var1 === AssetJobStatus.field_1004) {
        arg0.method_973(AssetJobStatus.FINISHED);
        var1 = AssetJobStatus.FINISHED;
    }
    if (var1 === AssetJobStatus.field_999) {
        let var2 = arg0.field_4202;
        if (var2 === undefined) {
            var2 = arg0.method_985(field_6986, field_6987) as { field_1038: unknown; field_1039: { length: number } };
        }
        if (var2 !== null) {
            arg0.field_4202 = var2;
            if (var2 === undefined) {
                arg0.method_973(AssetJobStatus.FINISHED);
            } else {
                let var3: number | undefined;
                let var4 = -1;
                for (let var5 = 0; var5 < field_6988; var5++) {
                    const var6 = field_6990[var5];
                    if ((var6 as typeof var6 & { field_4204: number }).field_4204 < field_6989 && (var4 === -1 || (var6 as typeof var6 & { field_4204: number }).field_4204 < var4)) {
                        var3 = var5;
                        var4 = (var6 as typeof var6 & { field_4204: number }).field_4204;
                    }
                }
                if (var3 !== undefined) {
                    const var7 = field_6990[var3];
                    for (let var8 = 0; var8 < field_6989; var8++) {
                        if ((var7 as typeof var7 & { field_4203: unknown[] }).field_4203[var8] === undefined) {
                            field_7004[arg0.method_972() as number]++;
                            field_7005[var3].push({
                                messageType: arg0.method_972(),
                                workerId: var8,
                                request: var2.field_1038
                            });
                            if (var2.field_1039 !== undefined && var2.field_1039 !== null && var2.field_1039.length > 0) {
                                field_7006[var3] = field_7006[var3].concat(var2.field_1039);
                            }
                            (
                                var7 as typeof var7 & {
                                    field_4203: Array<{
                                        // 854 obf: bootstrap._dpl
                                        method_974: () => unknown;

                                        // 854 obf: bootstrap._qlc
                                        method_973: (arg0: unknown) => void;
                                        // 854 obf: bootstrap._hbh
                                        field_4202: { field_1038: unknown; field_1039: { length: number } };

                                        // 854 obf: bootstrap._dpx
                                        method_985: (
                                            arg0: unknown,
                                            arg1: {
                                                // 854 obf: bootstrap._eog
                                                method_1522: (arg0: unknown, arg1: unknown) => { serialize: () => unknown };
                                            }
                                        ) => unknown;

                                        // 854 obf: bootstrap._xum
                                        method_972: () => unknown;

                                        // 854 obf: bootstrap._xup
                                        method_977: (arg0: number, arg1: number) => void;

                                        // 854 obf: bootstrap._xuu
                                        method_982: () => number;

                                        // 854 obf: bootstrap._dpi
                                        method_971: () => unknown;

                                        // 854 obf: bootstrap.tidyup
                                        tidyup: () => void;
                                    }>;
                                }
                            ).field_4203[var8] = arg0;
                            (var7 as typeof var7 & { field_4204: number }).field_4204++;
                            arg0.method_973(AssetJobStatus.field_1000);
                            arg0.method_977(var3, var8);
                            break;
                        }
                    }
                }
            }
        }
    } else if (var1 === AssetJobStatus.field_1000) {
        if (arg0.method_982() > 3e4) {
            throw new Error('1229 ' + arg0.method_971() + '1229 ');
        }
    } else if (var1 === AssetJobStatus.field_1001) {
    } else if (var1 === AssetJobStatus.FINISHED) {
        arg0.tidyup();
        return true;
    } else {
        throw new Error('1230 ' + var1);
    }

    return false;
};

// 854 obf: bootstrap.po.m
const method_5366 = (): void => {
    for (let var1 = 0; var1 < field_6988; var1++) {
        if (field_7005[var1].length > 0) {
            try {
                (
                    field_6990[var1].postMessage as (
                        arg0: { messageType: unknown; workerId: number; request: unknown }[],
                        arg1: unknown[]
                    ) => void
                )(field_7005[var1], field_7006[var1]);
            } catch ($ex) {
                let var2 = 'Wwe, jq:\n';
                for (let var3 = 0; var3 < field_7005[var1].length; var3++) {
                    var2 += 'Mt: ' + field_7005[var1][var3].messageType + '\n';
                    const var4 =
                        ($ex as { field_1098: unknown }).field_1098 === undefined ? $ex : ($ex as { field_1098: string }).field_1098;
                    if (var4 !== undefined) {
                        var2 += 'Message: ' + var4 + '\n';
                    }
                    throw new Error('1231 ' + var2);
                }
            }
            field_7005[var1] = [];
            field_7006[var1] = [];
        }
    }
};
