// 780 obf: e.dnn
export interface ClientOption {
    // 780 obf: e.dnn.getValue
    getValue(): number;

    // 780 obf: e.dnn.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 780 obf: e.dnn._qg
    method_5324(arg0?: unknown, arg1?: unknown): void;

    // 780 obf: e.dnn._brk
    method_5325(arg0?: unknown): boolean;

    // 780 obf: e.dnn._qh
    method_5326(): number;
    // 780 obf: e.dnn.options
    options: unknown;
    // 780 obf: e.dnn.value
    value: number;
}

// 780 obf: e.dnn

// 780 obf: e.dnn.<init>
// 780 obf: e.dnn
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_5326();
    }
} as {
    // 780 obf: e.dnn.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 780 obf: e.dnn.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 780 obf: e.dnn.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_5324' | 'method_5325' | 'method_5326'>;
};
// 780 obf: e.dnn
class ClientOptionMethods {
    // 780 obf: e.dnn.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 780 obf: e.dnn.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_5324(arg0, arg1);
    }

    // 780 obf: e.dnn._qg
    method_5324(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: e.dnn._brk
    method_5325(arg0?: unknown): boolean {
        return true;
    }

    // 780 obf: e.dnn._qh
    method_5326(): number {
        throw new Error('2077 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
