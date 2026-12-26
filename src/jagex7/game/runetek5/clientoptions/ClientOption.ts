// 831 obf: bootstrap.cah
export interface ClientOption {
    // 831 obf: bootstrap.cah.getValue
    getValue(): number;

    // 831 obf: bootstrap.cah.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 831 obf: bootstrap.cah._qb
    method_141(arg0?: unknown, arg1?: unknown): void;

    // 831 obf: bootstrap.cah._bjt
    method_142(arg0?: unknown): boolean;

    // 831 obf: bootstrap.cah._qd
    method_143(): number;
    // 831 obf: bootstrap.cah.options
    options: unknown;
    // 831 obf: bootstrap.cah.value
    value: number;
}

// 831 obf: bootstrap.cah

// 831 obf: bootstrap.cah.<init>
// 831 obf: bootstrap.cah
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_143();
    }
} as {
    // 831 obf: bootstrap.cah.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 831 obf: bootstrap.cah.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 831 obf: bootstrap.cah.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_141' | 'method_142' | 'method_143'>;
};
// 831 obf: bootstrap.cah
class ClientOptionMethods {
    // 831 obf: bootstrap.cah.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 831 obf: bootstrap.cah.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_141(arg0, arg1);
    }

    // 831 obf: bootstrap.cah._qb
    method_141(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: bootstrap.cah._bjt
    method_142(arg0?: unknown): boolean {
        return true;
    }

    // 831 obf: bootstrap.cah._qd
    method_143(): number {
        throw new Error('874 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
