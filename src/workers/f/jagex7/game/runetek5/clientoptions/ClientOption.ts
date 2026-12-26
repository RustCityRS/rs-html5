// 855 obf: f.dnn
export interface ClientOption {
    // 855 obf: f.dnn.getValue
    getValue(): number;

    // 855 obf: f.dnn.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 855 obf: f.dnn._qg
    method_5585(arg0?: unknown, arg1?: unknown): void;

    // 855 obf: f.dnn._brk
    method_5586(arg0?: unknown): boolean;

    // 855 obf: f.dnn._qh
    method_5587(): number;
    // 855 obf: f.dnn.options
    options: unknown;
    // 855 obf: f.dnn.value
    value: number;
}

// 855 obf: f.dnn

// 855 obf: f.dnn.<init>
// 855 obf: f.dnn
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_5587();
    }
} as {
    // 855 obf: f.dnn.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 855 obf: f.dnn.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 855 obf: f.dnn.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_5585' | 'method_5586' | 'method_5587'>;
};
// 855 obf: f.dnn
class ClientOptionMethods {
    // 855 obf: f.dnn.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 855 obf: f.dnn.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_5585(arg0, arg1);
    }

    // 855 obf: f.dnn._qg
    method_5585(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: f.dnn._brk
    method_5586(arg0?: unknown): boolean {
        return true;
    }

    // 855 obf: f.dnn._qh
    method_5587(): number {
        throw new Error('2077 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
