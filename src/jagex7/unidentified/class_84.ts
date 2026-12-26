// 854 obf: bootstrap.dk
export interface class_84 {
    // 854 obf: bootstrap.dk._ejf
    method_2000(): number;

    // 854 obf: bootstrap.dk._ejg
    method_2001(): number;

    // 854 obf: bootstrap.dk._ejh
    method_2002(arg0: {
        // 854 obf: bootstrap._dqk
        method_1539: () => void;
    }): void;

    // 854 obf: bootstrap.dk._eji
    method_2003(
        arg0: {
            // 854 obf: bootstrap._dqm
            method_1540: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void;

    // 854 obf: bootstrap.dk._pu
    service(): never;

    // 854 obf: bootstrap.dk._ejk
    method_2004(): never;
    // 854 obf: bootstrap.dk._eja
    threadIndex: unknown;
    // 854 obf: bootstrap.dk._ejb
    field_1913: number;
    // 854 obf: bootstrap.dk._ejd
    field_1914: number;
}

// 854 obf: bootstrap.dk

// 854 obf: bootstrap.dk.<init>
// 854 obf: bootstrap.dk
export const class_84 = function class_84Initializer(this: class_84, arg0: unknown, arg1: number): void {
    this.threadIndex = arg0;
    this.field_1913 = 0;
    this.field_1914 = arg1;
} as {
    // 854 obf: bootstrap.dk.<init>
    new (arg0: unknown, arg1: number): class_84;

    // 854 obf: bootstrap.dk.<init>
    (this: class_84, arg0: unknown, arg1: number): void;
    // 854 obf: bootstrap.dk.prototype
    prototype: Pick<class_84, 'method_2000' | 'method_2001' | 'method_2002' | 'method_2003' | 'service' | 'method_2004'>;
};
// 854 obf: bootstrap.dk
class class_84Methods {
    // 854 obf: bootstrap.dk._ejf
    method_2000(this: class_84): number {
        return this.field_1913;
    }

    // 854 obf: bootstrap.dk._ejg
    method_2001(this: class_84): number {
        return this.field_1914;
    }

    // 854 obf: bootstrap.dk._ejh
    method_2002(
        this: class_84,
        arg0: {
            // 854 obf: bootstrap._dqk
            method_1539: () => void;
        }
    ): void {
        this.field_1913++;
        arg0.method_1539();
    }

    // 854 obf: bootstrap.dk._eji
    method_2003(
        this: class_84,
        arg0: {
            // 854 obf: bootstrap._dqm
            method_1540: (arg0: unknown, arg1: unknown) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        this.field_1913--;
        arg0.method_1540(arg1, arg2);
    }

    // 854 obf: bootstrap.dk._pu
    service(): never {
        throw new Error('1127 ');
    }

    // 854 obf: bootstrap.dk._ejk
    method_2004(): never {
        throw new Error('1128 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(class_84.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
