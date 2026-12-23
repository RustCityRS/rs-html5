// 858 bootstrap.bmu (module 473)
import type { VarDomainType } from './constants/VarDomainType';
import type { VarBitType } from './bit/VarBitType';
import type { VarType } from './VarType';
import type { EntityVariableValue } from '../../../../client/scene/entities/PathingEntity';
import { VarContainerSparse } from './VarContainerSparse';

export class EntityVarDomain {
    private readonly variables = new VarContainerSparse<EntityVariableValue>();

    constructor(private readonly entity: { getVarDomainType(): VarDomainType }) {}

    member7623(_variable: VarType) {
        return true;
    }

    member7624(_variable: VarType) {
        return true;
    }

    member7625(_variable: VarType) {}

    getVarValue(s: VarType) {
        return this.variables.getVarValue(s);
    }

    setVarValue(s: VarType, t: EntityVariableValue) {
        this.variables.setVarValue(s, t);
    }

    getVarBitValue(s: VarBitType) {
        return this.variables.getVarBitValue(s);
    }

    setVarBitValue(t: VarBitType, s: number) {
        this.variables.setVarBitValue(t, s);
    }

    getVariable(s: string) {
        return this.variables.getVariable(s);
    }

    setVariable(t: number, s: EntityVariableValue) {
        this.variables.setVariable(t, s);
    }

    getVarDomainType() {
        return this.entity.getVarDomainType();
    }

    clear() {
        this.variables.clear();
    }
}
