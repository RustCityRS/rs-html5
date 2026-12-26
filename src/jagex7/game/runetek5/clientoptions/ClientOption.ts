// 780 obf: bootstrap.bsz
export interface ClientOption {
    // 780 obf: bootstrap.bsz.getValue
    getValue(): number;

    // 780 obf: bootstrap.bsz.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 780 obf: bootstrap.bsz._oz
    method_131(arg0?: unknown, arg1?: unknown): void;

    // 780 obf: bootstrap.bsz._biy
    method_132(arg0?: unknown): boolean;

    // 780 obf: bootstrap.bsz._pg
    method_133(): number;
    // 780 obf: bootstrap.bsz.options
    options: unknown;
    // 780 obf: bootstrap.bsz.value
    value: number;
}

// 780 obf: bootstrap.bsz

// 780 obf: bootstrap.bsz.<init>
// 780 obf: bootstrap.bsz
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_133();
    }
} as {
    // 780 obf: bootstrap.bsz.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 780 obf: bootstrap.bsz.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 780 obf: bootstrap.bsz.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_131' | 'method_132' | 'method_133'>;
};
// 780 obf: bootstrap.bsz
class ClientOptionMethods {
    // 780 obf: bootstrap.bsz.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 780 obf: bootstrap.bsz.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_131(arg0, arg1);
    }

    // 780 obf: bootstrap.bsz._oz
    method_131(arg0?: unknown, arg1?: unknown): void {}

    // 780 obf: bootstrap.bsz._biy
    method_132(arg0?: unknown): boolean {
        return true;
    }

    // 780 obf: bootstrap.bsz._pg
    method_133(): number {
        throw new Error('1469 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
