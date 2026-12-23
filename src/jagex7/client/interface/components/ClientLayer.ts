// 858 bootstrap.btx (module 583)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { Layer } from '../../../game/runetek5/config/iftype/components/Layer';

export class ClientLayer extends Layer {
    drawComponent(j: typeof InterfaceManager, c: typeof Client, b: number, i: number) {
        const e = b - this.getScrollX();
        const d = i - this.getScrollY();
        const staticComponents = this.getStaticChildrenWithOptionalRenderOrder();
        if (staticComponents !== null) {
            j.drawComponentList(staticComponents, e, d, b, i, this.getCurrentWidth(), this.getCurrentHeight());
        }
        const dynamicComponents = this.getDynamicChildrenWithOptionalRenderOrder();
        if (dynamicComponents !== null) {
            j.drawComponentList(dynamicComponents, e, d, b, i, this.getCurrentWidth(), this.getCurrentHeight());
        }
        j.drawSubInterface(this.getParentLayer$0(), e, d, b, i, this.getCurrentWidth(), this.getCurrentHeight());
    }
}
