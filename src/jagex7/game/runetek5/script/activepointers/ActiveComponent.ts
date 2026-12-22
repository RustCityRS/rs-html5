// 858 bootstrap.bkn (module 558)
export class ActiveComponent {
    member8757: any = null;
    member8758: any = null;
    declare interfaceManager: any;
    constructor(b) {
        if (b.interfaceManager !== undefined) {
            this.interfaceManager = b.interfaceManager;
        } else {
            throw new Error('1542 ');
        }
    }
    member6988() {
        return this.member8757;
    }
    member6990(b) {
        this.member8757 = b;
    }
    member6989() {
        return this.member8758;
    }
    member7331(b) {
        this.member8758 = b;
    }
    member7333() {
        return this.member8758.member7327()[this.member8757.getParentLayerID()];
    }
    member7337(c, e, b) {
        const d = c.member7517(e, b);
        if (d === null) {
            return null;
        } else if (d === undefined) {
            this.reset();
            return false;
        } else {
            this.member8757 = d;
            this.member8758 = c.getInterface(e >> 16, false, this.interfaceManager.member7323);
            return true;
        }
    }
    member7338(b, d) {
        const staticComponent = b.getStaticComponent(d);
        if (staticComponent === null) {
            return null;
        } else if (staticComponent === undefined) {
            this.reset();
            return false;
        } else {
            this.member8757 = staticComponent;
            this.member8758 = b.getInterface(d >> 16, false, this.interfaceManager.member7323);
            return true;
        }
    }
    member8759(c, d) {
        if (c === undefined || c === null) {
            throw new Error('1543 ');
        }
        this.member8758 = c;
        if (this.member8758.getInterfaceID() !== d >> 16) {
            throw new Error('1544 ');
        }
        const staticComponent = this.member8758.getStaticComponent(d & 65535);
        if (staticComponent === null) {
            return null;
        } else if (staticComponent === undefined) {
            this.reset();
            return false;
        } else {
            this.member8757 = staticComponent;
            return true;
        }
    }
    reset() {
        this.member8757 = null;
        this.member8758 = null;
    }
}
