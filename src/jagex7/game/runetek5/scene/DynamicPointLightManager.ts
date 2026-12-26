import { LinkedList } from '../../../datastructure/LinkedList';

// 855 obf: bootstrap.bwk.b
// 855 obf: bootstrap.bwk
export class DynamicPointLightManager {
    // 855 obf: bootstrap.bwk.a
    static readonly #field_5918: (LinkedList | undefined)[] = [];

    private constructor() {}

    // 855 obf: bootstrap.bwk.add
    static add(arg0?: {
        // 855 obf: bootstrap._lho
        method_2532: () => number;
    }): undefined {
        if (arg0 === undefined) {
            throw new Error('1515 ');
        }
        if (arg0 === null) {
            throw new Error('1516 ');
        }
        const var1 = arg0.method_2532();
        if (var1 === -1) {
            return;
        }
        let var2 = DynamicPointLightManager.#field_5918[var1];
        if (var2 === undefined) {
            var2 = DynamicPointLightManager.#field_5918[var1] = new LinkedList();
        }
        (var2.method_446 as ((arg0_2: typeof arg0) => void) & typeof var2.method_446)(arg0);
    }

    // 855 obf: bootstrap.bwk.remove
    static remove(arg0: {
        // 855 obf: bootstrap._lho
        method_2532: () => number;
        // 855 obf: bootstrap.next
        next: unknown;
    }): undefined {
        const var1 = arg0.method_2532();
        if (var1 === -1) {
            return;
        }
        if (arg0.next === undefined) {
        }
        const var2 = DynamicPointLightManager.#field_5918[var1];
        if (var2 === undefined) {
        }
        (var2!.unlink as ((arg0_2: typeof arg0) => void) & NonNullable<typeof var2>['unlink'])(arg0);
        if (var2!.method_449() === 0) {
            DynamicPointLightManager.#field_5918[var1] = undefined;
        }
    }

    // 855 obf: bootstrap.bwk.get
    static get(arg0: number): LinkedList | undefined {
        return DynamicPointLightManager.#field_5918[arg0];
    }
}
