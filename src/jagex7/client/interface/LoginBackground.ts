interface Component {
    readonly type: number;

    getInterfaceID(): number;

    getLayerID(): number;

    getParentLayerID(): number;

    getStaticID(): number;

    getCurrentWidth(): number;

    getDataX(): number;

    getDataY(): number;

    getDataWidth(): number;

    getDataHeight(): number;

    setCurrentX(arg0: number): void;

    setCurrentY(arg0: number): void;

    setCurrentWidth(width: number): void;

    setCurrentHeight(height: number): void;

    getStaticChildrenWithOptionalRenderOrder?(): (Component | null | undefined)[] | null;
}

interface InterfaceDefinition {
    getStaticComponent(id: number): Component | null | undefined;
}

// The tiled login layout stores the landscape separately from the logo and form.
const LANDSCAPE_LAYER = 12;
const FOOTER_LAYER = 173;
const FOOTER_STRIP = 15;
const SPRITE = 5;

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
    if (!landscape?.getStaticChildrenWithOptionalRenderOrder) {
        return;
    }
    const tiles = landscape.getStaticChildrenWithOptionalRenderOrder();
    const sourceWidth = landscape.getDataWidth();
    const sourceHeight = landscape.getDataHeight();
    if (!tiles?.some((tile) => tile?.type === SPRITE) || sourceWidth <= 0 || sourceHeight <= 0) {
        return;
    }

    // Keep the carved ends at native size and preserve their overlap with the centre strip.
    const strip = login.getStaticComponent(FOOTER_STRIP);
    if (strip?.type === SPRITE && strip.getLayerID() === FOOTER_LAYER) {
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
        if (tile?.type !== SPRITE) {
            continue;
        }
        // Round shared edges, so adjacent tiles meet even at fractional scales.
        const var1 = tile.getDataX();
        const var2 = tile.getDataY();
        const left = Math.round(var1 * scale);
        const top = Math.round(var2 * scale);
        tile.setCurrentX(left);
        tile.setCurrentY(top);
        tile.setCurrentWidth(Math.round((var1 + tile.getDataWidth()) * scale) - left);
        tile.setCurrentHeight(Math.round((var2 + tile.getDataHeight()) * scale) - top);
    }
}
