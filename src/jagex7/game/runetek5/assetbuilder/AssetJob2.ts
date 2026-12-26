import { AssetJobResult } from './AssetJobResult';
import { AssetJobStatus2 } from './AssetJobStatus2';

// 858 obf: bootstrap.bcs
export interface AssetJob2<TResult = unknown> {
    // 858 obf: bootstrap.bcs._dpk
    getAssetJobType(): number;

    // 858 obf: bootstrap.bcs._dpl
    method_1154(): number;

    // 858 obf: bootstrap.bcs._dpm
    getStatus(): number;

    // 858 obf: bootstrap.bcs._dpn
    getPriority(): unknown;

    // 858 obf: bootstrap.bcs._dpo
    method_1155(): number | undefined;

    // 858 obf: bootstrap.bcs._dpp
    method_1156(): unknown;

    // 858 obf: bootstrap.bcs._dpq
    method_614(): number | undefined;

    // 858 obf: bootstrap.bcs._dps
    method_1157(): TResult | undefined;

    // 858 obf: bootstrap.bcs._hu
    method_587(): boolean;

    // 858 obf: bootstrap.bcs._dpu
    method_1158(): boolean;

    // 858 obf: bootstrap.bcs.cancel
    cancel(): void;

    // 858 obf: bootstrap.bcs._dpv
    runFirst(): boolean;

    // 858 obf: bootstrap.bcs._dpw
    serializeForTransfer(arg0?: unknown): never;

    // 858 obf: bootstrap.bcs._dpx
    method_1159(arg0?: unknown): never;

    // 858 obf: bootstrap.bcs._dpy
    method_1160(arg0?: unknown): never;

    // 858 obf: bootstrap.bcs._dpz
    method_1015(): void;

    // 858 obf: bootstrap.bcs._dqb
    method_1161(): void;

    // 858 obf: bootstrap.bcs._dqf
    method_1162(): void;

    // 858 obf: bootstrap.bcs._dqi
    method_1163(): void;

    // 858 obf: bootstrap.bcs._dqm
    method_1164(arg0: number, arg1: unknown): void;

    // 858 obf: bootstrap.bcs._dqo
    method_602(arg0: {
        // 858 obf: bootstrap._iv
        destroy: () => void;
    }): void;

    // 858 obf: bootstrap.bcs._dqq
    method_603(): void;

    // 858 obf: bootstrap.bcs.tidyup
    tidyup(): void;

    // 858 obf: bootstrap.bcs.timeout
    timeout(): void;
    // 858 obf: bootstrap.bcs.jobType
    jobType: number;
    // 858 obf: bootstrap.bcs._dpd
    field_1140: number;
    // 858 obf: bootstrap.bcs.priority
    priority: unknown;
    // 858 obf: bootstrap.bcs.status
    status: number;
    // 858 obf: bootstrap.bcs._dpf
    field_1141: number | undefined;
    // 858 obf: bootstrap.bcs.result
    result: number | undefined;
    // 858 obf: bootstrap.bcs._dph
    field_1142: TResult | undefined;
    // 858 obf: bootstrap.bcs._dpi
    field_600: { destroy: () => void }[] | undefined;
}

// 858 obf: bootstrap.bcs

// 858 obf: bootstrap.bcs.a
const field_3642 = 2e3;
// 858 obf: bootstrap.bcs.d
let field_3643 = 0;
// 858 obf: bootstrap.bcs.c
const field_3644 = false;

// 858 obf: bootstrap.bcs.<init>
// 858 obf: bootstrap.bcs
export const AssetJob2 = function AssetJob2Initializer(this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void {
    if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
        throw new Error('948 ');
    }
    this.jobType = arg0;
    this.field_1140 = arg1;
    this.priority = arg2;
    this.status = AssetJobStatus2.CREATED;
    this.field_1141 = undefined;
    this.result = undefined;
    this.field_1142 = undefined;
    this.field_600 = undefined;
} as {
    // 858 obf: bootstrap.bcs.<init>
    new <TResult = unknown>(arg0?: number, arg1?: number, arg2?: unknown): AssetJob2<TResult>;

    // 858 obf: bootstrap.bcs.<init>
    (this: AssetJob2, arg0?: number, arg1?: number, arg2?: unknown): void;
    // 858 obf: bootstrap.bcs.prototype
    prototype: Pick<
        AssetJob2,
        | 'getAssetJobType'
        | 'method_1154'
        | 'getStatus'
        | 'getPriority'
        | 'method_1155'
        | 'method_1156'
        | 'method_614'
        | 'method_1157'
        | 'method_587'
        | 'method_1158'
        | 'cancel'
        | 'runFirst'
        | 'serializeForTransfer'
        | 'method_1159'
        | 'method_1160'
        | 'method_1015'
        | 'method_1161'
        | 'method_1162'
        | 'method_1163'
        | 'method_1164'
        | 'method_602'
        | 'method_603'
        | 'tidyup'
        | 'timeout'
    >;
};
// 858 obf: bootstrap.bcs
class AssetJob2Methods {
    // 858 obf: bootstrap.bcs._dpk
    getAssetJobType(this: AssetJob2): number {
        return this.jobType;
    }

    // 858 obf: bootstrap.bcs._dpl
    method_1154(this: AssetJob2): number {
        return this.field_1140;
    }

    // 858 obf: bootstrap.bcs._dpm
    getStatus(this: AssetJob2): number {
        return this.status;
    }

    // 858 obf: bootstrap.bcs._dpn
    getPriority(this: AssetJob2): unknown {
        return this.priority;
    }

    // 858 obf: bootstrap.bcs._dpo
    method_1155(this: AssetJob2): number | undefined {
        return this.field_1141;
    }

    // 858 obf: bootstrap.bcs._dpp
    method_1156(this: AssetJob2): unknown {
        return (this as AssetJob2 & { firstResult: unknown }).firstResult;
    }

    // 858 obf: bootstrap.bcs._dpq
    method_614(this: AssetJob2): number | undefined {
        return this.result;
    }

    // 858 obf: bootstrap.bcs._dps
    method_1157(this: AssetJob2): unknown {
        return this.field_1142;
    }

    // 858 obf: bootstrap.bcs._hu
    method_587(this: AssetJob2): boolean {
        return this.status === AssetJobStatus2.FINISHED;
    }

    // 858 obf: bootstrap.bcs._dpu
    method_1158(this: AssetJob2): boolean {
        return this.result === AssetJobResult.field_1136;
    }

    // 858 obf: bootstrap.bcs.cancel
    cancel(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.CANCELLED;
        this.method_603();
    }

    // 858 obf: bootstrap.bcs._dpv
    runFirst(): boolean {
        throw new Error('949 ');
    }

    // 858 obf: bootstrap.bcs._dpw
    serializeForTransfer(arg0?: unknown): never {
        throw new Error('950 ');
    }

    // 858 obf: bootstrap.bcs._dpx
    method_1159(arg0?: unknown): never {
        throw new Error('951 ');
    }

    // 858 obf: bootstrap.bcs._dpy
    method_1160(arg0?: unknown): never {
        throw new Error('952 ');
    }

    // 858 obf: bootstrap.bcs._dpz
    method_1015(this: AssetJob2): void {
        this.cancel();
    }

    // 858 obf: bootstrap.bcs._dqb
    method_1161(this: AssetJob2): void {
        this.field_1141 = field_3643++;
        if (field_3643 > 65535) {
            field_3643 = 0;
        }
        this.status = AssetJobStatus2.field_464;
    }

    // 858 obf: bootstrap.bcs._dqf
    method_1162(this: AssetJob2): void {
        this.status = AssetJobStatus2.field_1139;
    }

    // 858 obf: bootstrap.bcs._dqi
    method_1163(this: AssetJob2): void {
        this.status = AssetJobStatus2.RUNNING;
    }

    // 858 obf: bootstrap.bcs._dqm
    method_1164(this: AssetJob2, arg0: number, arg1: unknown): void {
        if (this.status !== AssetJobStatus2.FINISHED) {
            this.result = arg0;
            this.field_1142 = arg1;
            this.status = AssetJobStatus2.FINISHED;
            this.tidyup();
        }
    }

    // 858 obf: bootstrap.bcs._dqo
    method_602(
        this: AssetJob2,
        arg0: {
            // 858 obf: bootstrap._iv
            destroy: () => void;
        }
    ): void {
        if (this.field_600 === undefined) {
            this.field_600 = new Array<{ destroy: () => void }>(1);
            this.field_600[0] = arg0;
        } else {
            this.field_600.push(arg0);
        }
    }

    // 858 obf: bootstrap.bcs._dqq
    method_603(this: AssetJob2): void {
        if (this.field_600 !== undefined) {
            for (let var1 = 0; var1 < this.field_600.length; var1++) {
                this.field_600[var1].destroy();
            }
            this.field_600 = undefined;
        }
    }

    // 858 obf: bootstrap.bcs.tidyup
    tidyup(this: AssetJob2): void {
        setTimeout(this.timeout.bind(this), field_3642);
    }

    // 858 obf: bootstrap.bcs.timeout
    timeout(this: AssetJob2): void {
        this.status = AssetJobStatus2.FINISHED;
        this.result = AssetJobResult.field_1138;
        this.method_603();
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(AssetJob2.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
