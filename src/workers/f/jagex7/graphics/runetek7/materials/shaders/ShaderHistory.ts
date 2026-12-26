import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 831 obf: f.fsa.a

// 831 obf: f.fsa
export class ShaderHistory {
    // 831 obf: f.fsa.list
    private readonly list: {
        // 831 obf: f.fsa.a._ewv
        field_8906: unknown;
        // 831 obf: f.fsa.a._ewx
        field_8743: EffectList;
        // 831 obf: f.fsa.a._ewz
        field_8856: number;
    }[];

    // 831 obf: f.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 831 obf: f.fsa.a._ewv
            field_8906: unknown;
            // 831 obf: f.fsa.a._ewx
            field_8743: EffectList;
            // 831 obf: f.fsa.a._ewz
            field_8856: number;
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
                    const var5 = var4.fromString(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_6524(ShaderType.method_6522(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 831 obf: f.fsa._dpg
    getRecents(): {
        // 831 obf: f.fsa.a._ewv
        field_8906: unknown;
        // 831 obf: f.fsa.a._ewx
        field_8743: EffectList;
        // 831 obf: f.fsa.a._ewz
        field_8856: number;
    }[] {
        return this.list;
    }

    // 831 obf: f.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 831 obf: f.fsa._exb
    method_6524(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_7103(arg0, arg1, arg2));
    }

    // 831 obf: f.fsa._exc
    method_6526(arg0: unknown): void;
    method_6526(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8743.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: f.fsa._exd
    method_6527(arg0: unknown): void;
    method_6527(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8856 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: f.fsa._exf
    method_6528(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8906 as { id: string }).id + ':' + var3.field_8743.toString() + ':' + var3.field_8856 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.fsa.a
const method_7103 = function initializeShaderHistoryAInstance(
    this: {
        // 831 obf: f.fsa.a._ewv
        field_8906: unknown;
        // 831 obf: f.fsa.a._ewx
        field_8743: EffectList;
        // 831 obf: f.fsa.a._ewz
        field_8856: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8906 = arg0;
    this.field_8743 = arg1;
    this.field_8856 = arg2;
} as {
    // 831 obf: f.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 831 obf: f.fsa.a._ewv
        field_8906: unknown;
        // 831 obf: f.fsa.a._ewx
        field_8743: EffectList;
        // 831 obf: f.fsa.a._ewz
        field_8856: number;
    };

    // 831 obf: f.fsa.a.<init>
    (
        this: {
            // 831 obf: f.fsa.a._ewv
            field_8906: unknown;
            // 831 obf: f.fsa.a._ewx
            field_8743: EffectList;
            // 831 obf: f.fsa.a._ewz
            field_8856: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 831 obf: f.fsa.a.prototype
    prototype: object;
};
