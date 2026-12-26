import { LinkedList } from '../../../datastructure/LinkedList';

// 831 obf: bootstrap.gr.b
// 831 obf: bootstrap.gr
export class DynamicPointLightManager {
    // 831 obf: bootstrap.gr.a
    static readonly #field_5848: (LinkedList | undefined)[] = [];

    private constructor() {}

    // 831 obf: bootstrap.gr.add
    static add(arg0?: {
        // 831 obf: bootstrap._lis
        method_2124: () => number;
    }): undefined {
        if (arg0 === undefined) {
            throw new Error('719 ');
        }
        if (arg0 === null) {
            throw new Error('720 ');
        }
        const var1 = arg0.method_2124();
        if (var1 === -1) {
            return;
        }
        let var2 = DynamicPointLightManager.#field_5848[var1];
        if (var2 === undefined) {
            var2 = DynamicPointLightManager.#field_5848[var1] = new LinkedList();
        }
        (var2.method_151 as ((arg0_2: typeof arg0) => void) & typeof var2.method_151)(arg0);
    }

    // 831 obf: bootstrap.gr.remove
    static remove(arg0: {
        // 831 obf: bootstrap._lis
        method_2124: () => number;
        // 831 obf: bootstrap.next
        next: unknown;
    }): undefined {
        const var1 = arg0.method_2124();
        if (var1 === -1) {
            return;
        }
        if (arg0.next === undefined) {
        }
        const var2 = DynamicPointLightManager.#field_5848[var1];
        if (var2 === undefined) {
        }
        (var2!.unlink as ((arg0_2: typeof arg0) => void) & NonNullable<typeof var2>['unlink'])(arg0);
        if (var2!.method_155() === 0) {
            DynamicPointLightManager.#field_5848[var1] = undefined;
        }
    }

    // 831 obf: bootstrap.gr.get
    static get(arg0: number): LinkedList | undefined {
        return DynamicPointLightManager.#field_5848[arg0];
    }
}
