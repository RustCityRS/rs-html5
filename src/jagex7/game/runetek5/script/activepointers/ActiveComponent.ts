// 858 bootstrap.bkn (module 558)
import type { InterfaceList } from '../../config/iftype/InterfaceList';
import type { Component } from '../../config/iftype/Component';
import type { InterfaceDefinition } from '../../config/iftype/InterfaceDefinition';
import type { InterfaceManager } from '../../../../client/interface/InterfaceManager';

export class ActiveComponent {
    component: Component | null = null;
    interfaceDefinition: InterfaceDefinition | null = null;

    readonly interfaceManager: typeof InterfaceManager;

    constructor(options: { interfaceManager: typeof InterfaceManager }) {
        this.interfaceManager = options.interfaceManager;
    }

    getComponent() {
        return this.component;
    }

    setComponent(b: Component) {
        this.component = b;
    }

    getInterfaceDefinition() {
        return this.interfaceDefinition;
    }

    setInterfaceDefinition(b: InterfaceDefinition) {
        this.interfaceDefinition = b;
    }

    getStaticComponent() {
        return this.interfaceDefinition.getStaticComponents()[this.component.getParentLayerID()];
    }

    selectComponent(c: InterfaceList, e: number, b: number) {
        const d = c.resolveComponent(e, b);
        if (d === null) {
            return null;
        } else if (d === undefined) {
            this.reset();
            return false;
        } else {
            this.component = d;
            this.interfaceDefinition = c.getInterface(e >> 16, false, this.interfaceManager.requestInterfaceScript);
            return true;
        }
    }

    selectStaticComponent(b: InterfaceList, d: number) {
        const staticComponent = b.getStaticComponent(d);
        if (staticComponent === null) {
            return null;
        } else if (staticComponent === undefined) {
            this.reset();
            return false;
        } else {
            this.component = staticComponent;
            this.interfaceDefinition = b.getInterface(d >> 16, false, this.interfaceManager.requestInterfaceScript);
            return true;
        }
    }

    member8759(c: InterfaceDefinition, d: number) {
        this.interfaceDefinition = c;
        if (this.interfaceDefinition.getInterfaceID() !== d >> 16) {
            throw new Error('1544 ');
        }
        const staticComponent = this.interfaceDefinition.getStaticComponent(d & 65535);
        if (staticComponent === null) {
            return null;
        } else if (staticComponent === undefined) {
            this.reset();
            return false;
        } else {
            this.component = staticComponent;
            return true;
        }
    }

    reset() {
        this.component = null;
        this.interfaceDefinition = null;
    }
}
