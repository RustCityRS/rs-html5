// 858 bootstrap.bao (module 545)
import type { Component } from './Component';
import type { ComponentPool } from '../../../../client/interface/ComponentPool';

export class InterfaceDefinition {
    private readonly g: number;
    private readonly staticComponents: Component[];
    private readonly h: Component[];

    private topLevelComponents: Component[];

    private readonly disableClientPredictionsRollback: boolean;

    constructor(options: { itf: number; member8675: Component[]; member8677: Component[]; disableClientPredictionsRollback: boolean }) {
        this.g = options.itf;
        this.staticComponents = options.member8675;
        this.disableClientPredictionsRollback = options.disableClientPredictionsRollback;
        this.h = options.member8677;
        this.topLevelComponents = this.h;
    }

    getInterfaceID() {
        return this.g;
    }

    getStaticComponents() {
        return this.staticComponents;
    }

    getStaticComponent(j: number) {
        return this.staticComponents[j];
    }

    member7344() {
        return this.h;
    }

    getTopLevelComponents() {
        return this.topLevelComponents;
    }

    setTopLevelComponents(j: Component[]) {
        this.topLevelComponents = j;
    }

    getDisableClientPredictionsRollback() {
        return this.disableClientPredictionsRollback;
    }

    destroy(k?: typeof ComponentPool) {
        for (let j = 0; j < this.staticComponents.length; j++) {
            this.staticComponents[j].destroy(k);
        }
    }
}
