import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 783 obf: g.fsa.a

// 783 obf: g.fsa
export class ShaderHistory {
    // 783 obf: g.fsa.list
    private readonly list: {
        // 783 obf: g.fsa.a._ewv
        field_8528: unknown;
        // 783 obf: g.fsa.a._ewx
        field_8363: EffectList;
        // 783 obf: g.fsa.a._ewz
        field_8478: number;
    }[];

    // 783 obf: g.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 783 obf: g.fsa.a._ewv
            field_8528: unknown;
            // 783 obf: g.fsa.a._ewx
            field_8363: EffectList;
            // 783 obf: g.fsa.a._ewz
            field_8478: number;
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
                        this.method_6308(ShaderType.method_6306(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 783 obf: g.fsa._dpg
    getRecents(): {
        // 783 obf: g.fsa.a._ewv
        field_8528: unknown;
        // 783 obf: g.fsa.a._ewx
        field_8363: EffectList;
        // 783 obf: g.fsa.a._ewz
        field_8478: number;
    }[] {
        return this.list;
    }

    // 783 obf: g.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 783 obf: g.fsa._exb
    method_6308(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6888(arg0, arg1, arg2));
    }

    // 783 obf: g.fsa._exc
    method_6310(arg0: unknown): void;
    method_6310(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8363.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: g.fsa._exd
    method_6311(arg0: unknown): void;
    method_6311(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8478 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: g.fsa._exf
    method_6312(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8528 as { id: string }).id + ':' + var3.field_8363.toString() + ':' + var3.field_8478 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.fsa.a
const method_6888 = function initializeShaderHistoryAInstance(
    this: {
        // 783 obf: g.fsa.a._ewv
        field_8528: unknown;
        // 783 obf: g.fsa.a._ewx
        field_8363: EffectList;
        // 783 obf: g.fsa.a._ewz
        field_8478: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8528 = arg0;
    this.field_8363 = arg1;
    this.field_8478 = arg2;
} as {
    // 783 obf: g.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 783 obf: g.fsa.a._ewv
        field_8528: unknown;
        // 783 obf: g.fsa.a._ewx
        field_8363: EffectList;
        // 783 obf: g.fsa.a._ewz
        field_8478: number;
    };

    // 783 obf: g.fsa.a.<init>
    (
        this: {
            // 783 obf: g.fsa.a._ewv
            field_8528: unknown;
            // 783 obf: g.fsa.a._ewx
            field_8363: EffectList;
            // 783 obf: g.fsa.a._ewz
            field_8478: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 783 obf: g.fsa.a.prototype
    prototype: object;
};
