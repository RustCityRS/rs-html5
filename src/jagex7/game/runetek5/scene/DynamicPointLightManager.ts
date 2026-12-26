import { LinkedList } from '../../../datastructure/LinkedList';

// 822 obf: bootstrap.bby.b
// 822 obf: bootstrap.bby
export class DynamicPointLightManager {
    // 822 obf: bootstrap.bby.a
    static readonly #field_6247: (LinkedList | undefined)[] = [];

    private constructor() {}

    // 822 obf: bootstrap.bby.add
    static add(arg0?: {
        // 822 obf: bootstrap._lcm
        method_3371: () => number;
    }): undefined {
        if (arg0 === undefined) {
            throw new Error('1457 ');
        }
        if (arg0 === null) {
            throw new Error('1458 ');
        }
        const var1 = arg0.method_3371();
        if (var1 === -1) {
            return;
        }
        let var2 = DynamicPointLightManager.#field_6247[var1];
        if (var2 === undefined) {
            var2 = DynamicPointLightManager.#field_6247[var1] = new LinkedList();
        }
        (var2.method_478 as ((arg0_2: typeof arg0) => void) & typeof var2.method_478)(arg0);
    }

    // 822 obf: bootstrap.bby.remove
    static remove(arg0: {
        // 822 obf: bootstrap._lcm
        method_3371: () => number;
        // 822 obf: bootstrap.next
        next: unknown;
    }): undefined {
        const var1 = arg0.method_3371();
        if (var1 === -1) {
            return;
        }
        if (arg0.next === undefined) {
        }
        const var2 = DynamicPointLightManager.#field_6247[var1];
        if (var2 === undefined) {
        }
        (var2!.unlink as ((arg0_2: typeof arg0) => void) & NonNullable<typeof var2>['unlink'])(arg0);
        if (var2!.method_481() === 0) {
            DynamicPointLightManager.#field_6247[var1] = undefined;
        }
    }

    // 822 obf: bootstrap.bby.get
    static get(arg0: number): LinkedList | undefined {
        return DynamicPointLightManager.#field_6247[arg0];
    }
}
