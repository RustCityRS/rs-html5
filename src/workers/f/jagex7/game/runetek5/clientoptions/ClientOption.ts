// 831 obf: f.eyq
export interface ClientOption {
    // 831 obf: f.eyq.getValue
    getValue(): number;

    // 831 obf: f.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 831 obf: f.eyq._qg
    method_6505(arg0?: unknown, arg1?: unknown): void;

    // 831 obf: f.eyq._brk
    method_6506(arg0?: unknown): boolean;

    // 831 obf: f.eyq._qh
    method_6507(): number;
    // 831 obf: f.eyq.options
    options: unknown;
    // 831 obf: f.eyq.value
    value: number;
}

// 831 obf: f.eyq

// 831 obf: f.eyq.<init>
// 831 obf: f.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_6507();
    }
} as {
    // 831 obf: f.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 831 obf: f.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 831 obf: f.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_6505' | 'method_6506' | 'method_6507'>;
};
// 831 obf: f.eyq
class ClientOptionMethods {
    // 831 obf: f.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 831 obf: f.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_6505(arg0, arg1);
    }

    // 831 obf: f.eyq._qg
    method_6505(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: f.eyq._brk
    method_6506(arg0?: unknown): boolean {
        return true;
    }

    // 831 obf: f.eyq._qh
    method_6507(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
