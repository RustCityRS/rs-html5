// 789 obf: bootstrap.bhw
export interface ClientOption {
    // 789 obf: bootstrap.bhw.getValue
    getValue(): number;

    // 789 obf: bootstrap.bhw.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 789 obf: bootstrap.bhw._pi
    method_210(arg0?: unknown, arg1?: unknown): void;

    // 789 obf: bootstrap.bhw._bid
    method_211(arg0?: unknown): boolean;

    // 789 obf: bootstrap.bhw._pj
    method_212(): number;
    // 789 obf: bootstrap.bhw.options
    options: unknown;
    // 789 obf: bootstrap.bhw.value
    value: number;
}

// 789 obf: bootstrap.bhw

// 789 obf: bootstrap.bhw.<init>
// 789 obf: bootstrap.bhw
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_212();
    }
} as {
    // 789 obf: bootstrap.bhw.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 789 obf: bootstrap.bhw.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 789 obf: bootstrap.bhw.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_210' | 'method_211' | 'method_212'>;
};
// 789 obf: bootstrap.bhw
class ClientOptionMethods {
    // 789 obf: bootstrap.bhw.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 789 obf: bootstrap.bhw.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_210(arg0, arg1);
    }

    // 789 obf: bootstrap.bhw._pi
    method_210(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: bootstrap.bhw._bid
    method_211(arg0?: unknown): boolean {
        return true;
    }

    // 789 obf: bootstrap.bhw._pj
    method_212(): number {
        throw new Error('1295 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
