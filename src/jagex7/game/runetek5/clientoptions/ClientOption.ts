// 854 obf: bootstrap.bfk
export interface ClientOption {
    // 854 obf: bootstrap.bfk.getValue
    getValue(): number;

    // 854 obf: bootstrap.bfk.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 854 obf: bootstrap.bfk._pv
    method_528(arg0?: unknown, arg1?: unknown): void;

    // 854 obf: bootstrap.bfk._bix
    method_529(arg0?: unknown): boolean;

    // 854 obf: bootstrap.bfk._qa
    method_530(): number;
    // 854 obf: bootstrap.bfk.options
    options: unknown;
    // 854 obf: bootstrap.bfk.value
    value: number;
}

// 854 obf: bootstrap.bfk

// 854 obf: bootstrap.bfk.<init>
// 854 obf: bootstrap.bfk
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_530();
    }
} as {
    // 854 obf: bootstrap.bfk.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 854 obf: bootstrap.bfk.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 854 obf: bootstrap.bfk.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_528' | 'method_529' | 'method_530'>;
};
// 854 obf: bootstrap.bfk
class ClientOptionMethods {
    // 854 obf: bootstrap.bfk.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 854 obf: bootstrap.bfk.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_528(arg0, arg1);
    }

    // 854 obf: bootstrap.bfk._pv
    method_528(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: bootstrap.bfk._bix
    method_529(arg0?: unknown): boolean {
        return true;
    }

    // 854 obf: bootstrap.bfk._qa
    method_530(): number {
        throw new Error('1891 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
