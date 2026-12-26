import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 783 obf: bootstrap.vk.a
// 783 obf: bootstrap.vk
export class ShadowQuality {
    private constructor() {}

    // 783 obf: bootstrap.vk._pi
    static readonly LOW: number = 0;

    // 783 obf: bootstrap.vk._edk
    static readonly field_1182: number = 1;

    // 783 obf: bootstrap.vk._pk
    static readonly HIGH: number = 2;

    // 783 obf: bootstrap.vk._cai
    static readonly field_1183: number = 3;

    // 783 obf: bootstrap.vk._nva
    static method_977(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_418);
        } else if (selector === this.field_1182) {
            arg0.enable(EffectType.field_419);
        } else if (selector === this.HIGH || selector === this.field_1183) {
            arg0.enable(EffectType.field_420);
        } else {
            arg0.enable(EffectType.field_419);
        }
    }
}
