// 789 obf: f.eyq
export interface ClientOption {
    // 789 obf: f.eyq.getValue
    getValue(): number;

    // 789 obf: f.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 789 obf: f.eyq._qg
    method_6373(arg0?: unknown, arg1?: unknown): void;

    // 789 obf: f.eyq._brk
    method_6374(arg0?: unknown): boolean;

    // 789 obf: f.eyq._qh
    method_6375(): number;
    // 789 obf: f.eyq.options
    options: unknown;
    // 789 obf: f.eyq.value
    value: number;
}

// 789 obf: f.eyq

// 789 obf: f.eyq.<init>
// 789 obf: f.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_6375();
    }
} as {
    // 789 obf: f.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 789 obf: f.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 789 obf: f.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_6373' | 'method_6374' | 'method_6375'>;
};
// 789 obf: f.eyq
class ClientOptionMethods {
    // 789 obf: f.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 789 obf: f.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_6373(arg0, arg1);
    }

    // 789 obf: f.eyq._qg
    method_6373(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: f.eyq._brk
    method_6374(arg0?: unknown): boolean {
        return true;
    }

    // 789 obf: f.eyq._qh
    method_6375(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
