// 858 obf: f.dnn
export interface ClientOption {
    // 858 obf: f.dnn.getValue
    getValue(): number;

    // 858 obf: f.dnn.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 858 obf: f.dnn._qg
    method_4385(arg0?: unknown, arg1?: unknown): void;

    // 858 obf: f.dnn._brk
    method_4386(arg0?: unknown): boolean;

    // 858 obf: f.dnn._qh
    method_4387(): number;
    // 858 obf: f.dnn.options
    options: unknown;
    // 858 obf: f.dnn.value
    value: number;
}

// 858 obf: f.dnn

// 858 obf: f.dnn.<init>
// 858 obf: f.dnn
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_4387();
    }
} as {
    // 858 obf: f.dnn.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 858 obf: f.dnn.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 858 obf: f.dnn.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_4385' | 'method_4386' | 'method_4387'>;
};
// 858 obf: f.dnn
class ClientOptionMethods {
    // 858 obf: f.dnn.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 858 obf: f.dnn.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_4385(arg0, arg1);
    }

    // 858 obf: f.dnn._qg
    method_4385(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: f.dnn._brk
    method_4386(arg0?: unknown): boolean {
        return true;
    }

    // 858 obf: f.dnn._qh
    method_4387(): number {
        throw new Error('2077 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
