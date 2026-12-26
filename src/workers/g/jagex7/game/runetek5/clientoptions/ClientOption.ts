// 783 obf: g.eyq
export interface ClientOption {
    // 783 obf: g.eyq.getValue
    getValue(): number;

    // 783 obf: g.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 783 obf: g.eyq._qg
    method_6289(arg0?: unknown, arg1?: unknown): void;

    // 783 obf: g.eyq._brk
    method_6290(arg0?: unknown): boolean;

    // 783 obf: g.eyq._qh
    method_6291(): number;
    // 783 obf: g.eyq.options
    options: unknown;
    // 783 obf: g.eyq.value
    value: number;
}

// 783 obf: g.eyq

// 783 obf: g.eyq.<init>
// 783 obf: g.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_6291();
    }
} as {
    // 783 obf: g.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 783 obf: g.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 783 obf: g.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_6289' | 'method_6290' | 'method_6291'>;
};
// 783 obf: g.eyq
class ClientOptionMethods {
    // 783 obf: g.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 783 obf: g.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_6289(arg0, arg1);
    }

    // 783 obf: g.eyq._qg
    method_6289(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: g.eyq._brk
    method_6290(arg0?: unknown): boolean {
        return true;
    }

    // 783 obf: g.eyq._qh
    method_6291(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
