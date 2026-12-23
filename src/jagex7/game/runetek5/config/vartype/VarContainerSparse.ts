// 858 bootstrap.sk (module 236)
import type { VarBitType } from './bit/VarBitType';
import type { EntityVariableValue } from '../../../../client/scene/entities/PathingEntity';
import type { VarType } from './VarType';

export class VarContainerSparse<T extends EntityVariableValue = EntityVariableValue> {
    private values: Record<number, T | number> = {};

    member2916() {
        return this.values;
    }

    getVarValue(n: VarType) {
        const o = this.values[n.getID()];
        if (o === undefined) {
            return n.getDefaultValue();
        } else {
            return o;
        }
    }

    setVarValue(n: VarType, o: T | number) {
        this.values[n.getID()] = o;
    }

    member2920(n: string) {
        return this.values[Number(n)];
    }

    member2921(o: number, n: T | number) {
        this.values[o] = n;
    }

    getVarBitValue(n: VarBitType) {
        return n.getVarbitValue(Number(this.values[n.getBaseVar().getID()]));
    }

    setVarBitValue(q: VarBitType, o: number) {
        const baseVar = q.getBaseVar();
        this.setVarValue(baseVar, q.setVarbitValue(Number(this.getVarValue(baseVar)), o));
    }

    clear() {
        this.values = {};
    }
}
