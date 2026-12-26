// 789 obf: bootstrap.zi
export interface class_184 {
    // 789 obf: bootstrap.zi._eiv
    method_3836(): number;

    // 789 obf: bootstrap.zi._eix
    method_3837(): number;

    // 789 obf: bootstrap.zi._eiz
    method_3838(arg0: {
        // 789 obf: bootstrap._dqv
        method_2683: () => void;
    }): void;

    // 789 obf: bootstrap.zi._ejb
    method_3839(
        arg0: {
            // 789 obf: bootstrap._dqy
            method_2684: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 789 obf: bootstrap.zi._ph
    method_138(): never;

    // 789 obf: bootstrap.zi._ejd
    method_2690(): never;
    // 789 obf: bootstrap.zi._eir
    threadIndex: unknown;
    // 789 obf: bootstrap.zi._eit
    field_4123: number;
    // 789 obf: bootstrap.zi._eiu
    field_4124: number;
}

// 789 obf: bootstrap.zi

// 789 obf: bootstrap.zi.<init>
// 789 obf: bootstrap.zi
export const class_184 = function class_184Initializer(this: class_184, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_4123 = 0;
    this.field_4124 = arg1;
} as {
    // 789 obf: bootstrap.zi.<init>
    new (arg0: unknown, arg1: number): class_184;

    // 789 obf: bootstrap.zi.<init>
    (this: class_184, arg0: unknown, arg1: number): void;
    // 789 obf: bootstrap.zi.prototype
    prototype: Pick<class_184, 'method_3836' | 'method_3837' | 'method_3838' | 'method_3839' | 'method_138' | 'method_2690'>;
};
// 789 obf: bootstrap.zi
class class_184Methods {
    // 789 obf: bootstrap.zi._eiv
    method_3836(this: class_184): number {
        return this.field_4123;
    }

    // 789 obf: bootstrap.zi._eix
    method_3837(this: class_184): number {
        return this.field_4124;
    }

    // 789 obf: bootstrap.zi._eiz
    method_3838(
        this: class_184,
        arg0: {
            // 789 obf: bootstrap._dqv
            method_2683: () => void;
        }
    ): void {
        this.field_4123++;
        arg0.method_2683();
    }

    // 789 obf: bootstrap.zi._ejb
    method_3839(
        this: class_184,
        arg0: {
            // 789 obf: bootstrap._dqy
            method_2684: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_4123--;
        arg0.method_2684(arg1, arg2);
    }

    // 789 obf: bootstrap.zi._ph
    method_138(): never {
        throw new Error('560 ');
    }

    // 789 obf: bootstrap.zi._ejd
    method_2690(): never {
        throw new Error('561 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_184.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
