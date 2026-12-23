import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { InterfaceDefinition } from '../../game/runetek5/config/iftype/InterfaceDefinition';

// Revision 858 stores the landscape in a 5 x 5 grid, separate from the logo and login form.
const LANDSCAPE_LAYER = 12;
const FOOTER_LAYER = 173;
const FOOTER_STRIP = 15;

// Script 3230 hides the original fixed-width border above 2000px. Only
// override that decision when drawing, leaving script state and input alone.
export function isWideLoginFooter(component: Component, loginInterface: number): boolean {
    return (
        component.getInterfaceID() === loginInterface &&
        component.getParentLayerID() === FOOTER_LAYER &&
        component.getStaticID() === -1 &&
        component.getCurrentWidth() > 2000
    );
}

export function fitLoginBackground(login: InterfaceDefinition, width: number, height: number): void {
    const landscape = login.getStaticComponent(LANDSCAPE_LAYER);
    if (!landscape?.isLayer()) {
        return;
    }
    const tiles = landscape.getStaticChildrenWithOptionalRenderOrder();
    const sourceWidth = landscape.getDataWidth();
    const sourceHeight = landscape.getDataHeight();
    if (!tiles || sourceWidth <= 0 || sourceHeight <= 0) {
        return;
    }

    // Keep the carved ends at native size and preserve their overlap with the centre strip.
    const strip = login.getStaticComponent(FOOTER_STRIP);
    if (strip?.isSprite() && strip.getLayerID() === FOOTER_LAYER) {
        const stripWidth = strip.getDataWidth() + Math.max(0, width - sourceWidth);
        strip.setCurrentWidth(stripWidth);
        strip.setCurrentX((width - stripWidth) / 2);
    }

    // Keep the original top-centred crop when the window is smaller than the artwork.
    const scale = Math.max(1, width / sourceWidth, height / sourceHeight);
    const scaledWidth = Math.round(sourceWidth * scale);
    landscape.setCurrentWidth(scaledWidth);
    landscape.setCurrentHeight(Math.round(sourceHeight * scale));
    landscape.setCurrentX((width - scaledWidth) / 2);

    for (const tile of tiles) {
        if (!tile?.isSprite()) {
            continue;
        }
        // Round shared edges, so adjacent tiles meet even at fractional scales.
        const x = tile.getDataX();
        const y = tile.getDataY();
        const left = Math.round(x * scale);
        const top = Math.round(y * scale);
        tile.setCurrentX(left);
        tile.setCurrentY(top);
        tile.setCurrentWidth(Math.round((x + tile.getDataWidth()) * scale) - left);
        tile.setCurrentHeight(Math.round((y + tile.getDataHeight()) * scale) - top);
    }
}
