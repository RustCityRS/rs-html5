// 831 obf: d.dnn
export interface ClientOption {
    // 831 obf: d.dnn.getValue
    getValue(): number;

    // 831 obf: d.dnn.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 831 obf: d.dnn._qg
    method_5567(arg0?: unknown, arg1?: unknown): void;

    // 831 obf: d.dnn._brk
    method_5568(arg0?: unknown): boolean;

    // 831 obf: d.dnn._qh
    method_5569(): number;
    // 831 obf: d.dnn.options
    options: unknown;
    // 831 obf: d.dnn.value
    value: number;
}

// 831 obf: d.dnn

// 831 obf: d.dnn.<init>
// 831 obf: d.dnn
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_5569();
    }
} as {
    // 831 obf: d.dnn.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 831 obf: d.dnn.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 831 obf: d.dnn.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_5567' | 'method_5568' | 'method_5569'>;
};
// 831 obf: d.dnn
class ClientOptionMethods {
    // 831 obf: d.dnn.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 831 obf: d.dnn.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_5567(arg0, arg1);
    }

    // 831 obf: d.dnn._qg
    method_5567(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: d.dnn._brk
    method_5568(arg0?: unknown): boolean {
        return true;
    }

    // 831 obf: d.dnn._qh
    method_5569(): number {
        throw new Error('2077 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
