import { LinkedList } from '../../../datastructure/LinkedList';

// 858 obf: bootstrap.et.b
// 858 obf: bootstrap.et
export class DynamicPointLightManager {
    // 858 obf: bootstrap.et.a
    static readonly #field_3758: (LinkedList | undefined)[] = [];

    private constructor() {}

    // 858 obf: bootstrap.et.add
    static add(arg0?: {
        // 858 obf: bootstrap._lhc
        method_1353: () => number;
    }): undefined {
        if (arg0 === undefined) {
            throw new Error('1588 ');
        }
        if (arg0 === null) {
            throw new Error('1589 ');
        }
        const var1 = arg0.method_1353();
        if (var1 === -1) {
            return;
        }
        let var2 = DynamicPointLightManager.#field_3758[var1];
        if (var2 === undefined) {
            var2 = DynamicPointLightManager.#field_3758[var1] = new LinkedList();
        }
        (var2.addLast as ((arg0_2: typeof arg0) => void) & typeof var2.addLast)(arg0);
    }

    // 858 obf: bootstrap.et.remove
    static remove(arg0: {
        // 858 obf: bootstrap._lhc
        method_1353: () => number;
        // 858 obf: bootstrap.next
        next: unknown;
    }): undefined {
        const var1 = arg0.method_1353();
        if (var1 === -1) {
            return;
        }
        if (arg0.next === undefined) {
        }
        const var2 = DynamicPointLightManager.#field_3758[var1];
        if (var2 === undefined) {
        }
        (var2!.unlink as ((arg0_2: typeof arg0) => void) & NonNullable<typeof var2>['unlink'])(arg0);
        if (var2!.getLength() === 0) {
            DynamicPointLightManager.#field_3758[var1] = undefined;
        }
    }

    // 858 obf: bootstrap.et.get
    static get(arg0: number): LinkedList | undefined {
        return DynamicPointLightManager.#field_3758[arg0];
    }
}
