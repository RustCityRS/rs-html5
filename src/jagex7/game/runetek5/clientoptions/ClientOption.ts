// 822 obf: bootstrap.bte
export interface ClientOption {
    // 822 obf: bootstrap.bte.getValue
    getValue(): number;

    // 822 obf: bootstrap.bte.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 822 obf: bootstrap.bte._pk
    method_209(arg0?: unknown, arg1?: unknown): void;

    // 822 obf: bootstrap.bte._bix
    method_210(arg0?: unknown): boolean;

    // 822 obf: bootstrap.bte._pl
    method_211(): number;
    // 822 obf: bootstrap.bte.options
    options: unknown;
    // 822 obf: bootstrap.bte.value
    value: number;
}

// 822 obf: bootstrap.bte

// 822 obf: bootstrap.bte.<init>
// 822 obf: bootstrap.bte
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_211();
    }
} as {
    // 822 obf: bootstrap.bte.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 822 obf: bootstrap.bte.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 822 obf: bootstrap.bte.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_209' | 'method_210' | 'method_211'>;
};
// 822 obf: bootstrap.bte
class ClientOptionMethods {
    // 822 obf: bootstrap.bte.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 822 obf: bootstrap.bte.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_209(arg0, arg1);
    }

    // 822 obf: bootstrap.bte._pk
    method_209(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: bootstrap.bte._bix
    method_210(arg0?: unknown): boolean {
        return true;
    }

    // 822 obf: bootstrap.bte._pl
    method_211(): number {
        throw new Error('1612 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
