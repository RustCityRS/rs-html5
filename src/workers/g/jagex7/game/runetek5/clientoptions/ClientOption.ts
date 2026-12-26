// 822 obf: g.eyq
export interface ClientOption {
    // 822 obf: g.eyq.getValue
    getValue(): number;

    // 822 obf: g.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 822 obf: g.eyq._qg
    method_6528(arg0?: unknown, arg1?: unknown): void;

    // 822 obf: g.eyq._brk
    method_6529(arg0?: unknown): boolean;

    // 822 obf: g.eyq._qh
    method_6530(): number;
    // 822 obf: g.eyq.options
    options: unknown;
    // 822 obf: g.eyq.value
    value: number;
}

// 822 obf: g.eyq

// 822 obf: g.eyq.<init>
// 822 obf: g.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_6530();
    }
} as {
    // 822 obf: g.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 822 obf: g.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 822 obf: g.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_6528' | 'method_6529' | 'method_6530'>;
};
// 822 obf: g.eyq
class ClientOptionMethods {
    // 822 obf: g.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 822 obf: g.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_6528(arg0, arg1);
    }

    // 822 obf: g.eyq._qg
    method_6528(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: g.eyq._brk
    method_6529(arg0?: unknown): boolean {
        return true;
    }

    // 822 obf: g.eyq._qh
    method_6530(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
