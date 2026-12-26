// 858 obf: g.eyq
export interface ClientOption {
    // 858 obf: g.eyq.getValue
    getValue(): number;

    // 858 obf: g.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 858 obf: g.eyq._qg
    method_5329(arg0?: unknown, arg1?: unknown): void;

    // 858 obf: g.eyq._brk
    method_5330(arg0?: unknown): boolean;

    // 858 obf: g.eyq._qh
    method_5331(): number;
    // 858 obf: g.eyq.options
    options: unknown;
    // 858 obf: g.eyq.value
    value: number;
}

// 858 obf: g.eyq

// 858 obf: g.eyq.<init>
// 858 obf: g.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_5331();
    }
} as {
    // 858 obf: g.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 858 obf: g.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 858 obf: g.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_5329' | 'method_5330' | 'method_5331'>;
};
// 858 obf: g.eyq
class ClientOptionMethods {
    // 858 obf: g.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 858 obf: g.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_5329(arg0, arg1);
    }

    // 858 obf: g.eyq._qg
    method_5329(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: g.eyq._brk
    method_5330(arg0?: unknown): boolean {
        return true;
    }

    // 858 obf: g.eyq._qh
    method_5331(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
