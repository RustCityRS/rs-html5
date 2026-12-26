// 855 obf: h.eyq
export interface ClientOption {
    // 855 obf: h.eyq.getValue
    getValue(): number;

    // 855 obf: h.eyq.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 855 obf: h.eyq._qg
    method_6517(arg0?: unknown, arg1?: unknown): void;

    // 855 obf: h.eyq._brk
    method_6518(arg0?: unknown): boolean;

    // 855 obf: h.eyq._qh
    method_6519(): number;
    // 855 obf: h.eyq.options
    options: unknown;
    // 855 obf: h.eyq.value
    value: number;
}

// 855 obf: h.eyq

// 855 obf: h.eyq.<init>
// 855 obf: h.eyq
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_6519();
    }
} as {
    // 855 obf: h.eyq.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 855 obf: h.eyq.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 855 obf: h.eyq.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_6517' | 'method_6518' | 'method_6519'>;
};
// 855 obf: h.eyq
class ClientOptionMethods {
    // 855 obf: h.eyq.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 855 obf: h.eyq.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_6517(arg0, arg1);
    }

    // 855 obf: h.eyq._qg
    method_6517(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: h.eyq._brk
    method_6518(arg0?: unknown): boolean {
        return true;
    }

    // 855 obf: h.eyq._qh
    method_6519(): number {
        throw new Error('2801 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
