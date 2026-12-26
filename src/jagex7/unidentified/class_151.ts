// 789 obf: bootstrap.ob
export interface class_151 {
    // 789 obf: bootstrap.ob.getWorldPosition
    getWorldPosition(): never;

    // 789 obf: bootstrap.ob._gfk
    method_627(): unknown;

    // 789 obf: bootstrap.ob._etq
    method_628(): unknown;

    // 789 obf: bootstrap.ob._hia
    method_2113(arg0: unknown): void;
    // 789 obf: bootstrap.ob._gfg
    field_1703: unknown;
    // 789 obf: bootstrap.ob._hej
    field_3034: unknown;
}

// 789 obf: bootstrap.ob

// 789 obf: bootstrap.ob.<init>
// 789 obf: bootstrap.ob
export const class_151 = function class_151Initializer(this: class_151, arg0: unknown, arg1: unknown): void {
    this.field_1703 = arg0;
    this.field_3034 = arg1;
} as {
    // 789 obf: bootstrap.ob.<init>
    new (arg0: unknown, arg1: unknown): class_151;

    // 789 obf: bootstrap.ob.<init>
    (this: class_151, arg0: unknown, arg1: unknown): void;
    // 789 obf: bootstrap.ob.prototype
    prototype: Pick<class_151, 'getWorldPosition' | 'method_627' | 'method_628' | 'method_2113'>;
};
// 789 obf: bootstrap.ob
class class_151Methods {
    // 789 obf: bootstrap.ob.getWorldPosition
    getWorldPosition(): never {
        throw new Error('1330 ');
    }

    // 789 obf: bootstrap.ob._gfk
    method_627(this: class_151): unknown {
        return this.field_1703;
    }

    // 789 obf: bootstrap.ob._etq
    method_628(this: class_151): unknown {
        return this.field_3034;
    }

    // 789 obf: bootstrap.ob._hia
    method_2113(this: class_151, arg0: unknown): void {
        this.field_3034 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_151.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
