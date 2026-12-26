// 855 obf: bootstrap.ua
export interface ClientOption {
    // 855 obf: bootstrap.ua.getValue
    getValue(): number;

    // 855 obf: bootstrap.ua.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 855 obf: bootstrap.ua._po
    method_130(arg0?: unknown, arg1?: unknown): void;

    // 855 obf: bootstrap.ua._bim
    method_131(arg0?: unknown): boolean;

    // 855 obf: bootstrap.ua._pq
    method_132(): number;
    // 855 obf: bootstrap.ua.options
    options: unknown;
    // 855 obf: bootstrap.ua.value
    value: number;
}

// 855 obf: bootstrap.ua

// 855 obf: bootstrap.ua.<init>
// 855 obf: bootstrap.ua
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_132();
    }
} as {
    // 855 obf: bootstrap.ua.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 855 obf: bootstrap.ua.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 855 obf: bootstrap.ua.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_130' | 'method_131' | 'method_132'>;
};
// 855 obf: bootstrap.ua
class ClientOptionMethods {
    // 855 obf: bootstrap.ua.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 855 obf: bootstrap.ua.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_130(arg0, arg1);
    }

    // 855 obf: bootstrap.ua._po
    method_130(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: bootstrap.ua._bim
    method_131(arg0?: unknown): boolean {
        return true;
    }

    // 855 obf: bootstrap.ua._pq
    method_132(): number {
        throw new Error('1682 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
