import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 783 obf: bootstrap.bby.a

// 783 obf: bootstrap.bby
export class ShaderHistory {
    // 783 obf: bootstrap.bby.list
    readonly list: {
        // 783 obf: bootstrap.bby.a._dub
        field_911: unknown;
        // 783 obf: bootstrap.bby.a._duc
        field_912: EffectList;
        // 783 obf: bootstrap.bby.a._dud
        field_834: number;
    }[];

    // 783 obf: bootstrap.bby.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 783 obf: bootstrap.bby.a._dub
            field_911: unknown;
            // 783 obf: bootstrap.bby.a._duc
            field_912: EffectList;
            // 783 obf: bootstrap.bby.a._dud
            field_834: number;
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
                    const var5 = var4.method_677(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_683(ShaderType.method_680(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 783 obf: bootstrap.bby._due
    getRecents(): {
        // 783 obf: bootstrap.bby.a._dub
        field_911: unknown;
        // 783 obf: bootstrap.bby.a._duc
        field_912: EffectList;
        // 783 obf: bootstrap.bby.a._dud
        field_834: number;
    }[] {
        return this.list;
    }

    // 783 obf: bootstrap.bby.getSize
    getSize(): number {
        return this.list.length;
    }

    // 783 obf: bootstrap.bby._dug
    method_683(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4175(arg0, arg1, arg2));
    }

    // 783 obf: bootstrap.bby._dui
    method_685(arg0: unknown): void;
    method_685(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_912.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: bootstrap.bby._duk
    method_686(arg0: unknown): void;
    method_686(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_834 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: bootstrap.bby._dul
    method_687(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_911 as { id: string }).id + ':' + var3.field_912.toString() + ':' + var3.field_834 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bby.a
const method_4175 = function initializeShaderHistoryAInstance(
    this: {
        // 783 obf: bootstrap.bby.a._dub
        field_911: unknown;
        // 783 obf: bootstrap.bby.a._duc
        field_912: EffectList;
        // 783 obf: bootstrap.bby.a._dud
        field_834: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_911 = arg0;
    this.field_912 = arg1;
    this.field_834 = arg2;
} as {
    // 783 obf: bootstrap.bby.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 783 obf: bootstrap.bby.a._dub
        field_911: unknown;
        // 783 obf: bootstrap.bby.a._duc
        field_912: EffectList;
        // 783 obf: bootstrap.bby.a._dud
        field_834: number;
    };

    // 783 obf: bootstrap.bby.a.<init>
    (
        this: {
            // 783 obf: bootstrap.bby.a._dub
            field_911: unknown;
            // 783 obf: bootstrap.bby.a._duc
            field_912: EffectList;
            // 783 obf: bootstrap.bby.a._dud
            field_834: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 783 obf: bootstrap.bby.a.prototype
    prototype: object;
};
