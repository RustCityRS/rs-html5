// 783 obf: bootstrap.bfy
export interface ClientOption {
    // 783 obf: bootstrap.bfy.getValue
    getValue(): number;

    // 783 obf: bootstrap.bfy.setValue
    setValue(arg0: unknown, arg1: unknown, arg2: number): void;

    // 783 obf: bootstrap.bfy._pg
    method_637(arg0?: unknown, arg1?: unknown): void;

    // 783 obf: bootstrap.bfy._bij
    method_638(arg0?: unknown): boolean;

    // 783 obf: bootstrap.bfy._ph
    method_639(): number;
    // 783 obf: bootstrap.bfy.options
    options: unknown;
    // 783 obf: bootstrap.bfy.value
    value: number;
}

// 783 obf: bootstrap.bfy

// 783 obf: bootstrap.bfy.<init>
// 783 obf: bootstrap.bfy
export const ClientOption = function ClientOptionInitializer(this: ClientOption, arg0: unknown, arg1?: number): void {
    this.options = arg0;
    this.value;
    if (arg1 !== undefined && !isNaN(arg1)) {
        this.value = arg1;
    } else {
        this.value = this.method_639();
    }
} as {
    // 783 obf: bootstrap.bfy.<init>
    new (arg0: unknown, arg1?: number): ClientOption;

    // 783 obf: bootstrap.bfy.<init>
    (this: ClientOption, arg0: unknown, arg1?: number): void;
    // 783 obf: bootstrap.bfy.prototype
    prototype: Pick<ClientOption, 'getValue' | 'setValue' | 'method_637' | 'method_638' | 'method_639'>;
};
// 783 obf: bootstrap.bfy
class ClientOptionMethods {
    // 783 obf: bootstrap.bfy.getValue
    getValue(this: ClientOption): number {
        return this.value;
    }

    // 783 obf: bootstrap.bfy.setValue
    setValue(this: ClientOption, arg0: unknown, arg1: unknown, arg2: number): void {
        this.value = arg2;
        this.method_637(arg0, arg1);
    }

    // 783 obf: bootstrap.bfy._pg
    method_637(arg0?: unknown, arg1?: unknown): void {}

    // 783 obf: bootstrap.bfy._bij
    method_638(arg0?: unknown): boolean {
        return true;
    }

    // 783 obf: bootstrap.bfy._ph
    method_639(): number {
        throw new Error('1754 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(ClientOption.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
