// 783 obf: e.dnn
export interface ClientOption {
    // 783 obf: e.dnn.getValue
    getValue(): number;

    // 783 obf: e.dnn.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 783 obf: e.dnn._qg
    method_5353(arg0?: unknown, arg1?: unknown): void;

    // 783 obf: e.dnn._brk
    method_5354(arg0?: unknown): boolean;

    // 783 obf: e.dnn._qh
    method_5355(): number;
    // 783 obf: e.dnn.options
    options: unknown;
    // 783 obf: e.dnn.value
    value: number;
}

// 783 obf: e.dnn

// 783 obf: e.dnn.<init>
// 783 obf: e.dnn
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_5355();
    }
} as {
    // 783 obf: e.dnn.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 783 obf: e.dnn.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 783 obf: e.dnn.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_5353' | 'method_5354' | 'method_5355'>;
};
// 783 obf: e.dnn
class ClientOptionMethods {
    // 783 obf: e.dnn.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 783 obf: e.dnn.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_5353(arg0, arg1);
    }

    // 783 obf: e.dnn._qg
    method_5353(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: e.dnn._brk
    method_5354(arg0?: unknown): boolean {
        return true;
    }

    // 783 obf: e.dnn._qh
    method_5355(): number {
        throw new Error('2077 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
