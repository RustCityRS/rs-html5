// 858 bootstrap.mv (module 596)
import type { Client } from '../../../../Client';
import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { InterfaceManager } from '../InterfaceManager';

export function configureDebugOverlay(component: Component): void {
    component.drawComponent = () => {};
    component.member6341 = () => true;
    component.updateContent = updatePosition;

    function updatePosition(this: Component, _manager: typeof InterfaceManager, client: typeof Client, x: number, y: number): void {
        client.debugOverlay.setPos(x + this.getDataWidth(), y);
    }
}
