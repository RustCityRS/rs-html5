// 783 obf: bootstrap.bik
export class class_30 {
    // 783 obf: bootstrap.bik._bkq
    readonly field_2497: number;
    // 783 obf: bootstrap.bik._cbq
    field_2498: unknown;
    // 783 obf: bootstrap.bik._cbr
    private field_2499: boolean;
    // 783 obf: bootstrap.bik.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('946 ');
        }
        this.field_2497 = arg0;
        this.field_2498 = arg1;
        this.field_2499 = true;
    }

    // 783 obf: bootstrap.bik._cbs
    method_2014(): number {
        return this.field_2497;
    }

    // 783 obf: bootstrap.bik._cbt
    method_2015(): unknown {
        if (this.field_2499) {
            return this.field_2498;
        } else {
            return undefined;
        }
    }

    // 783 obf: bootstrap.bik._cbv
    method_2016(arg0: unknown): void {
        this.field_2498 = arg0;
    }

    // 783 obf: bootstrap.bik._cbw
    method_2017(arg0: boolean): void {
        this.field_2499 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
