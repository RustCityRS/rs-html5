// 858 obf: bootstrap.uf
export interface ClientOption {
    // 858 obf: bootstrap.uf.getValue
    getValue(): number;

    // 858 obf: bootstrap.uf.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 858 obf: bootstrap.uf._pl
    method_307(arg0?: unknown, arg1?: unknown): void;

    // 858 obf: bootstrap.uf._bjs
    method_308(arg0?: unknown): boolean;

    // 858 obf: bootstrap.uf._pn
    method_309(): number;
    // 858 obf: bootstrap.uf.options
    options: unknown;
    // 858 obf: bootstrap.uf.value
    value: number;
}

// 858 obf: bootstrap.uf

// 858 obf: bootstrap.uf.<init>
// 858 obf: bootstrap.uf
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_309();
    }
} as {
    // 858 obf: bootstrap.uf.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 858 obf: bootstrap.uf.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 858 obf: bootstrap.uf.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_307' | 'method_308' | 'method_309'>;
};
// 858 obf: bootstrap.uf
class ClientOptionMethods {
    // 858 obf: bootstrap.uf.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 858 obf: bootstrap.uf.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_307(arg0, arg1);
    }

    // 858 obf: bootstrap.uf._pl
    method_307(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: bootstrap.uf._bjs
    method_308(arg0?: unknown): boolean {
        return true;
    }

    // 858 obf: bootstrap.uf._pn
    method_309(): number {
        throw new Error('1757 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
