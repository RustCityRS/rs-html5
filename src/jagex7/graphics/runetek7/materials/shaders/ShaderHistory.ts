import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 789 obf: bootstrap.btm.a

// 789 obf: bootstrap.btm
export class ShaderHistory {
    // 789 obf: bootstrap.btm.list
    readonly list: {
        // 789 obf: bootstrap.btm.a._dvi
        field_702: unknown;
        // 789 obf: bootstrap.btm.a._dvk
        field_703: EffectList;
        // 789 obf: bootstrap.btm.a._dvm
        field_691: number;
    }[];

    // 789 obf: bootstrap.btm.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 789 obf: bootstrap.btm.a._dvi
            field_702: unknown;
            // 789 obf: bootstrap.btm.a._dvk
            field_703: EffectList;
            // 789 obf: bootstrap.btm.a._dvm
            field_691: number;
        }>(0);
        if (arg0 !== undefined) {
            try {
                let var1 = 0;
                while (true) {
                    let var2 = arg0.indexOf(':', var1);
                    const var3 = parseInt(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    var2 = arg0.indexOf(':', var1);
                    const var4 = new EffectList();
                    const var5 = var4.method_448(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_473(ShaderType.method_470(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 789 obf: bootstrap.btm._dvo
    getRecents(): {
        // 789 obf: bootstrap.btm.a._dvi
        field_702: unknown;
        // 789 obf: bootstrap.btm.a._dvk
        field_703: EffectList;
        // 789 obf: bootstrap.btm.a._dvm
        field_691: number;
    }[] {
        return this.list;
    }

    // 789 obf: bootstrap.btm.getSize
    getSize(): number {
        return this.list.length;
    }

    // 789 obf: bootstrap.btm._dvp
    method_473(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4144(arg0, arg1, arg2));
    }

    // 789 obf: bootstrap.btm._dvr
    method_496(arg0: unknown): void;
    method_496(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_703.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: bootstrap.btm._dvs
    method_497(arg0: unknown): void;
    method_497(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_691 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 789 obf: bootstrap.btm._dvu
    method_498(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_702 as { id: string }).id + ':' + var3.field_703.toString() + ':' + var3.field_691 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.btm.a
const method_4144 = function initializeShaderHistoryAInstance(
    this: {
        // 789 obf: bootstrap.btm.a._dvi
        field_702: unknown;
        // 789 obf: bootstrap.btm.a._dvk
        field_703: EffectList;
        // 789 obf: bootstrap.btm.a._dvm
        field_691: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_702 = arg0;
    this.field_703 = arg1;
    this.field_691 = arg2;
} as {
    // 789 obf: bootstrap.btm.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 789 obf: bootstrap.btm.a._dvi
        field_702: unknown;
        // 789 obf: bootstrap.btm.a._dvk
        field_703: EffectList;
        // 789 obf: bootstrap.btm.a._dvm
        field_691: number;
    };

    // 789 obf: bootstrap.btm.a.<init>
    (
        this: {
            // 789 obf: bootstrap.btm.a._dvi
            field_702: unknown;
            // 789 obf: bootstrap.btm.a._dvk
            field_703: EffectList;
            // 789 obf: bootstrap.btm.a._dvm
            field_691: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 789 obf: bootstrap.btm.a.prototype
    prototype: object;
};
