import { LinkedList } from '../../../datastructure/LinkedList';

// 854 obf: bootstrap.lz.b
// 854 obf: bootstrap.lz
export class DynamicPointLightManager {
    // 854 obf: bootstrap.lz.a
    static readonly #field_5461: (LinkedList | undefined)[] = [];

    private constructor() {}

    // 854 obf: bootstrap.lz.add
    static add(arg0?: {
        // 854 obf: bootstrap._lhd
        method_1508: () => number;
    }): undefined {
        if (arg0 === undefined) {
            throw new Error('1724 ');
        }
        if (arg0 === null) {
            throw new Error('1725 ');
        }
        const var1 = arg0.method_1508();
        if (var1 === -1) {
            return;
        }
        let var2 = DynamicPointLightManager.#field_5461[var1];
        if (var2 === undefined) {
            var2 = DynamicPointLightManager.#field_5461[var1] = new LinkedList();
        }
        (var2.method_514 as ((arg0_2: typeof arg0) => void) & typeof var2.method_514)(arg0);
    }

    // 854 obf: bootstrap.lz.remove
    static remove(arg0: {
        // 854 obf: bootstrap._lhd
        method_1508: () => number;
        // 854 obf: bootstrap.next
        next: unknown;
    }): undefined {
        const var1 = arg0.method_1508();
        if (var1 === -1) {
            return;
        }
        if (arg0.next === undefined) {
        }
        const var2 = DynamicPointLightManager.#field_5461[var1];
        if (var2 === undefined) {
        }
        (var2!.unlink as ((arg0_2: typeof arg0) => void) & NonNullable<typeof var2>['unlink'])(arg0);
        if (var2!.method_68() === 0) {
            DynamicPointLightManager.#field_5461[var1] = undefined;
        }
    }

    // 854 obf: bootstrap.lz.get
    static get(arg0: number): LinkedList | undefined {
        return DynamicPointLightManager.#field_5461[arg0];
    }
}
