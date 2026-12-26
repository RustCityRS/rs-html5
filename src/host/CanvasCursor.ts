// Native viewport crops and display scaling follow rs-lazarus std/web/canvas-cursor.
export interface CursorSprite {
    readonly pixels: ImageData;
    readonly hotX: number;
    readonly hotY: number;
}

const MAX_PICTURES = 16;
const MAX_CROPS = 48;
const MAX_CURSOR_SIZE = 128;
const EDGE_CURSOR_SIZE = 32;

// As in the Lazarus toolkit, keep the bounding box of the artwork and the
// hotspot together. The click pixel may be in the sprite's transparent margin.
export function createCursorSprite(rgba: ArrayBuffer | Uint8Array, width: number, height: number, hotX: number, hotY: number): CursorSprite | null {
    const source = new Uint8ClampedArray(rgba);
    let left = hotX;
    let right = hotX;
    let top = hotY;
    let bottom = hotY;
    let visible = false;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (source[(y * width + x) * 4 + 3] === 0) {
                continue;
            }
            visible = true;
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
        }
    }
    if (!visible) {
        return null;
    }

    const pixels = new ImageData(right - left + 1, bottom - top + 1);
    const start = Math.max(0, left);
    const end = Math.min(width, right + 1);
    for (let y = Math.max(0, top); y <= Math.min(height - 1, bottom); y++) {
        const row = source.subarray((y * width + start) * 4, (y * width + end) * 4);
        pixels.data.set(row, ((y - top) * pixels.width + start - left) * 4);
    }
    return { pixels, hotX: hotX - left, hotY: hotY - top };
}

// CSS hotspots must be whole display pixels. For fractional scaling a CUR header
// can store the precise bitmap hotspot alongside the PNG.
function nativeCursor(png: string, width: number, height: number, hotX: number, hotY: number, density: number): string {
    if (density === 1) {
        return `url("${png}") ${hotX} ${hotY}`;
    }
    const x = Math.round(hotX / density);
    const y = Math.round(hotY / density);
    if (Math.round(x * density) === hotX && Math.round(y * density) === hotY) {
        return `image-set(url("${png}") ${density}x) ${x} ${y}`;
    }

    const data = png.slice(png.indexOf(',') + 1);
    // Two padding bytes let the base64 PNG follow the directory without re-encoding.
    const header = new Uint8Array(24);
    const view = new DataView(header.buffer);
    view.setUint16(2, 2, true);
    view.setUint16(4, 1, true);
    header[6] = width;
    header[7] = height;
    view.setUint16(10, hotX, true);
    view.setUint16(12, hotY, true);
    const padding = data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0;
    view.setUint32(14, (data.length * 3) / 4 - padding, true);
    view.setUint32(18, header.length, true);
    return `image-set(url("data:image/x-icon;base64,${btoa(String.fromCharCode(...header))}${data}") ${density}x)`;
}

class CursorPicture {
    private readonly pixels: ImageData;
    private readonly hotX: number;
    private readonly hotY: number;
    private readonly full: string;
    private readonly fallback: string;
    private readonly tip?: string;
    private readonly crops = new Map<string, string>();

    constructor(
        private readonly context: CanvasRenderingContext2D,
        sprite: CursorSprite,
        scale: number,
        private readonly density: number
    ) {
        const source = sprite.pixels;
        // A CUR directory can represent up to 256 pixels in either dimension.
        const ratio = Math.min(scale, Math.min(256, MAX_CURSOR_SIZE * density) / Math.max(source.width, source.height));
        const width = Math.max(1, Math.round(source.width * ratio));
        const height = Math.max(1, Math.round(source.height * ratio));
        this.hotX = Math.min(width - 1, Math.round((sprite.hotX * width) / source.width));
        this.hotY = Math.min(height - 1, Math.round((sprite.hotY * height) / source.height));
        if (width === source.width && height === source.height) {
            this.pixels = source;
        } else {
            // Anchor nearest-neighbour sampling to the original click pixel.
            this.pixels = context.createImageData(width, height);
            const input = new Uint32Array(source.data.buffer);
            const output = new Uint32Array(this.pixels.data.buffer);
            for (let y = 0; y < height; y++) {
                const sy = sprite.hotY + Math.floor(((y - this.hotY) * source.height) / height);
                const row = Math.max(0, Math.min(source.height - 1, sy)) * source.width;
                for (let x = 0; x < width; x++) {
                    const sx = sprite.hotX + Math.floor(((x - this.hotX) * source.width) / width);
                    output[y * width + x] = input[row + Math.max(0, Math.min(source.width - 1, sx))];
                }
            }
        }
        this.full = this.encode(0, 0, width, height);
        // A small native cursor covers fast movements between pointer events.
        const limit = Math.max(1, Math.floor(EDGE_CURSOR_SIZE * density));
        const w = Math.min(width, limit);
        const h = Math.min(height, limit);
        const left = Math.max(0, Math.min(width - w, this.hotX - (w >> 1)));
        const top = Math.max(0, Math.min(height - h, this.hotY - (h >> 1)));
        this.fallback = width > w || height > h ? this.encode(left, top, w, h) : this.full;
        if (this.pixels.data[(this.hotY * width + this.hotX) * 4 + 3] !== 0) {
            this.tip = this.encode(this.hotX, this.hotY, 1, 1);
        }
    }

    private encode(left: number, top: number, width: number, height: number): string {
        const canvas = this.context.canvas;
        if (canvas.width !== width) {
            canvas.width = width;
        }
        if (canvas.height !== height) {
            canvas.height = height;
        }
        this.context.putImageData(this.pixels, -left, -top);
        return nativeCursor(canvas.toDataURL(), width, height, this.hotX - left, this.hotY - top, this.density);
    }

    private crop(left: number, top: number, right: number, bottom: number): string {
        const key = `${left},${top},${right},${bottom}`;
        const cached = this.crops.get(key);
        if (cached !== undefined) {
            return cached;
        }
        // Some cursor sprites have a transparent hotspot. A crop containing only
        // padding would hide the pointer, so use the small native image there.
        const css = this.hasPixels(left, top, right, bottom) ? this.encode(left, top, right - left, bottom - top) : this.fallback;
        if (this.crops.size >= MAX_CROPS) {
            this.crops.delete(this.crops.keys().next().value!);
        }
        this.crops.set(key, css);
        return css;
    }

    private hasPixels(left: number, top: number, right: number, bottom: number): boolean {
        for (let y = top; y < bottom; y++) {
            for (let x = left; x < right; x++) {
                if (this.pixels.data[(y * this.pixels.width + x) * 4 + 3]) {
                    return true;
                }
            }
        }
        return false;
    }

    apply(surface: HTMLElement, x: number, y: number, width: number, height: number, units: number, previous: string): string {
        const left = Math.max(0, this.hotX - Math.floor(x * units));
        const top = Math.max(0, this.hotY - Math.floor(y * units));
        const right = Math.min(this.pixels.width, this.hotX + Math.max(1, Math.floor((width - x) * units)));
        const bottom = Math.min(this.pixels.height, this.hotY + Math.max(1, Math.floor((height - y) * units)));
        const full = !left && !top && right === this.pixels.width && bottom === this.pixels.height;
        const region = full ? 'full' : `${left},${top},${right},${bottom}`;
        if (region === previous) {
            return previous;
        }

        const options = new Set([this.full]);
        if (!full) {
            options.add(this.crop(left, top, right, bottom));
            // Pointer coordinates may round to the neighbouring display pixel.
            options.add(
                this.crop(
                    left ? Math.min(this.hotX, left + 1) : 0,
                    top ? Math.min(this.hotY, top + 1) : 0,
                    right < this.pixels.width ? Math.max(this.hotX + 1, right - 1) : right,
                    bottom < this.pixels.height ? Math.max(this.hotY + 1, bottom - 1) : bottom
                )
            );
            options.add(
                this.crop(
                    left ? this.hotX : 0,
                    top ? this.hotY : 0,
                    right < this.pixels.width ? this.hotX + 1 : right,
                    bottom < this.pixels.height ? this.hotY + 1 : bottom
                )
            );
        }
        options.add(this.fallback);
        if (this.tip) {
            options.add(this.tip);
        }
        surface.style.cursor = [...options, 'default'].join(', ');
        return region;
    }
}

export class CanvasCursor {
    private readonly surface: HTMLElement;
    private readonly context: CanvasRenderingContext2D | null;
    private readonly listeners = new AbortController();
    private readonly observer?: ResizeObserver;
    private readonly pictures = new Map<CursorSprite, CursorPicture>();
    private readonly supportsDensity = CSS.supports('cursor', 'image-set(url("cursor.png") 2x), auto');

    private sprite: CursorSprite | null = null;
    private picture?: CursorPicture;
    private region = '';
    private x = -1;
    private y = -1;
    private left = 0;
    private top = 0;
    private width = 0;
    private height = 0;
    private pixelRatio = 1;
    private density = window.devicePixelRatio || 1;
    private scale = 1;
    private anchor?: PointerEvent;
    private measured = false;

    constructor(private readonly canvas: HTMLCanvasElement) {
        this.surface = canvas.parentElement?.id === 'canvasContainer' ? canvas.parentElement : canvas;
        this.context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        const options = { signal: this.listeners.signal, passive: true };
        this.surface.addEventListener('pointerenter', this.move, options);
        this.surface.addEventListener('pointermove', this.move, options);
        this.surface.addEventListener('pointerleave', this.leave, options);
        window.addEventListener('resize', this.resize, options);
        window.visualViewport?.addEventListener('resize', this.resize, options);
        window.visualViewport?.addEventListener('scroll', this.resize, options);
        if (typeof ResizeObserver !== 'undefined') {
            this.observer = new ResizeObserver(this.resize);
            this.observer.observe(canvas);
        }
        this.resize();
    }

    set(sprite: CursorSprite | null): void {
        if (this.sprite === sprite) {
            return;
        }
        this.sprite = sprite;
        this.refresh();
    }

    destroy(): void {
        this.listeners.abort();
        this.observer?.disconnect();
        this.pictures.clear();
        this.surface.style.cursor = '';
    }

    private readonly resize = (): void => {
        const view = window.visualViewport;
        const pixels = (window.devicePixelRatio || 1) * (view?.scale || 1);
        const left = view?.offsetLeft ?? 0;
        const top = view?.offsetTop ?? 0;
        if (this.x >= 0) {
            this.x = ((this.x - this.left) * this.pixelRatio) / pixels + left;
            this.y = ((this.y - this.top) * this.pixelRatio) / pixels + top;
        }
        this.left = left;
        this.top = top;
        this.width = view?.width ?? document.documentElement.clientWidth;
        this.height = view?.height ?? document.documentElement.clientHeight;
        this.anchor = undefined;
        this.measured = false;
        const box = this.canvas.getBoundingClientRect();
        const scale = Math.min(box.width / this.canvas.width, box.height / this.canvas.height) || 1;
        if (scale !== this.scale || pixels !== this.pixelRatio) {
            this.pixelRatio = pixels;
            this.scale = scale;
            this.pictures.clear();
        }
        this.refresh();
    };

    private readonly move = (event: PointerEvent): void => {
        if (event.pointerType === 'touch') {
            return;
        }
        this.x = event.clientX;
        this.y = event.clientY;
        if (!this.measured && event.isTrusted) {
            this.measureDensity(event);
        }
        this.updateRegion();
    };

    private measureDensity(event: PointerEvent): void {
        // Browser zoom is part of devicePixelRatio. Screen coordinates measure
        // actual display travel, independently of the zoomed page coordinates.
        if (!this.anchor) {
            this.anchor = event;
            return;
        }
        const dx = this.x - this.anchor.clientX;
        const dy = this.y - this.anchor.clientY;
        const horizontal = Math.abs(dx) >= Math.abs(dy);
        const page = horizontal ? dx : dy;
        const screen = horizontal ? event.screenX - this.anchor.screenX : event.screenY - this.anchor.screenY;
        if (Math.abs(page) < 48 || screen / page <= 0) {
            return;
        }
        this.measured = true;
        this.anchor = undefined;
        const pixels = page * this.pixelRatio;
        if (Math.abs(pixels / this.density - screen) > 1) {
            const measured = pixels / screen;
            const quarter = Math.round(measured * 4) / 4;
            this.density = quarter > 0 && Math.abs(pixels / quarter - screen) <= 1 ? quarter : measured;
            this.pictures.clear();
            this.refresh();
        }
    }

    private readonly leave = (): void => {
        this.x = this.y = -1;
        this.anchor = undefined;
    };

    private refresh(): void {
        this.region = '';
        if (!this.sprite || !this.context) {
            this.picture = undefined;
            this.surface.style.cursor = 'default';
            return;
        }
        let picture = this.pictures.get(this.sprite);
        if (!picture) {
            const density = this.supportsDensity ? this.density : 1;
            picture = new CursorPicture(this.context, this.sprite, (this.scale * this.pixelRatio * density) / this.density, density);
            if (this.pictures.size >= MAX_PICTURES) {
                this.pictures.delete(this.pictures.keys().next().value!);
            }
        } else {
            this.pictures.delete(this.sprite);
        }
        this.pictures.set(this.sprite, picture);
        this.picture = picture;
        this.updateRegion();
    }

    private updateRegion(): void {
        if (!this.picture) {
            return;
        }
        const units = this.supportsDensity ? this.pixelRatio : this.pixelRatio / this.density;
        const x = this.x < 0 ? this.width / 2 : Math.max(0, this.x - this.left);
        const y = this.y < 0 ? this.height / 2 : Math.max(0, this.y - this.top);
        this.region = this.picture.apply(this.surface, x, y, this.width, this.height, units, this.region);
    }
}
