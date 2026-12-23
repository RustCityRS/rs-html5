// 858 bootstrap.sk (module 236)
import type { VarBitType } from './bit/VarBitType';
import type { EntityVariableValue } from '../../../../client/scene/entities/PathingEntity';
import type { VarType } from './VarType';

export class VarContainerSparse<T extends EntityVariableValue = EntityVariableValue> {
    private values: Record<number, T | number> = {};

    getValues() {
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

    getVariable(n: string) {
        return this.values[Number(n)];
    }

    setVariable(o: number, n: T | number) {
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
