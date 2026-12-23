// 858 bootstrap.bd (module 475)
import type { Client } from '../../../../../Client';
import type { BitmapFont } from '../../../../graphics/runetek7/fonts/BitmapFont';
import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

const CHAT_COLOURS = [4294902015, 4278190335, 16711935, 16777215, 4278255615, 4294967295];
const glyphOffsets = {
    x: new Array<number>(500),
    y: new Array<number>(500)
};

interface ChatLineOptions {
    client: typeof Client;
    text: string;
    colour: number;
    effect: number;
    expires: number;
}

export class EntityChatLine {
    private readonly client: typeof Client;
    private readonly text: string;
    private readonly colour: number;
    private readonly effect: number;
    private readonly expires: number;

    private started: number | undefined;
    private counter = 0;

    constructor(options: ChatLineOptions) {
        this.text = options.text;
        this.colour = options.colour;
        this.effect = options.effect;
        this.expires = options.expires;
        this.client = options.client;
    }

    getText(): string {
        return this.text;
    }

    getColour(): number {
        return this.colour;
    }

    getEffect(): number {
        return this.effect;
    }

    getExpiryTime(): number {
        return this.expires;
    }

    mainDraw(x: number, y: number, halfWidth: number, font: BitmapFont, _cycle?: number): void {
        let remaining: number;

        if (this.started === undefined) {
            this.started = Date.now();
        }
        if (this.client.gameStateManager.getGraphicsDefaults().chatEffectsEnabled) {
            let colour = 4294902015;
            if (this.colour < 6) {
                colour = CHAT_COLOURS[this.colour];
            }
            const colourCode = this.colour;
            if (colourCode === 6) {
                colour = this.counter % 20 < 10 ? 4278190335 : 4294902015;
            } else if (colourCode === 7) {
                colour = this.counter % 20 < 10 ? 65535 : 16777215;
            } else if (colourCode === 8) {
                colour = this.counter % 20 < 10 ? 11534591 : 2164228351;
            } else if (colourCode === 9) {
                remaining = 150 - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 150);
                if (remaining < 50) {
                    colour = 4278190335 + 327680 * remaining;
                } else if (remaining < 100) {
                    colour = 4294902015 - 83886080 * (remaining - 50);
                } else if (remaining < 150) {
                    colour = 16711935 + 1280 * (remaining - 100);
                }
            } else if (colourCode === 10) {
                remaining = 150 - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 150);
                if (remaining < 50) {
                    colour = 4278190335 + 1280 * remaining;
                } else if (remaining < 100) {
                    colour = 4278255615 - 83886080 * (remaining - 50);
                } else if (remaining < 150) {
                    colour = 65535 + 83886080 * (remaining - 100) - 1280 * (remaining - 100);
                }
            } else if (colourCode === 11) {
                remaining = 150 - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 150);
                if (remaining < 50) {
                    colour = 4294967295 - 83887360 * remaining;
                } else if (remaining < 100) {
                    colour = 16711935 + 83887360 * (remaining - 50);
                } else if (remaining < 150) {
                    colour = 4294967295 - 83886080 * (remaining - 100);
                }
            }
            const effectCode = this.effect;
            if (effectCode === 1) {
                for (let index = 0; index < this.text.length; index++) {
                    glyphOffsets.x[index] = 1;
                    glyphOffsets.y[index] = Math.floor(Math.sin(index / 2 + this.counter / 5) * 5);
                }
                FontRenderer.member3576(
                    this.text,
                    x,
                    y,
                    font,
                    halfWidth,
                    TextAlignment.member3566,
                    colour,
                    255,
                    undefined,
                    undefined,
                    glyphOffsets
                );
            } else if (effectCode === 2) {
                for (let index = 0; index < this.text.length; index++) {
                    glyphOffsets.x[index] = Math.floor(Math.sin(index / 5 + this.counter / 5) * 5);
                    glyphOffsets.y[index] = Math.floor(Math.sin(index / 3 + this.counter / 5) * 5);
                }
                FontRenderer.member3576(
                    this.text,
                    x,
                    y,
                    font,
                    halfWidth,
                    TextAlignment.member3566,
                    colour,
                    255,
                    undefined,
                    undefined,
                    glyphOffsets
                );
            } else if (effectCode === 3) {
                const amplitude = 7 - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 7);
                for (let index = 0; index < this.text.length; index++) {
                    glyphOffsets.x[index] = 1;
                    glyphOffsets.y[index] = Math.floor(Math.sin(index / 1.5 + this.counter) * amplitude);
                }
                FontRenderer.member3576(
                    this.text,
                    x,
                    y,
                    font,
                    halfWidth,
                    TextAlignment.member3566,
                    colour,
                    255,
                    undefined,
                    undefined,
                    glyphOffsets
                );
            } else if (effectCode === 4) {
                const scrollDistance = halfWidth + 50;
                remaining =
                    2 * scrollDistance - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 2 * scrollDistance);
                const offsetX = remaining - scrollDistance;
                this.client.rt7Core.pushClipping();
                this.client.rt7Core.setSubClipping(x - 50, y - font.member3569().member3574(), x + 50, y + font.member3569().member3570());
                FontRenderer.member3572(
                    this.text,
                    x + offsetX,
                    y,
                    font,
                    halfWidth,
                    TextAlignment.member3566,
                    colour,
                    255,
                    undefined,
                    undefined
                );
                this.client.rt7Core.popClipping();
            } else if (effectCode === 5) {
                remaining = 150 - Math.floor(((Date.now() - this.started) / (this.expires - this.started)) * 150);
                const lineHeight = font.member3569().member3574() + font.member3569().member3570();
                let offsetY = 0;
                if (remaining < 25) {
                    offsetY = ((25 - remaining) / -25) * lineHeight;
                } else if (remaining > 125) {
                    offsetY = ((remaining - 125) / 25) * lineHeight;
                }
                this.client.rt7Core.pushClipping();
                this.client.rt7Core.setSubClipping(x - halfWidth, y, x + halfWidth, y + lineHeight);
                FontRenderer.member3572(
                    this.text,
                    x,
                    y + offsetY,
                    font,
                    halfWidth,
                    TextAlignment.member3566,
                    colour,
                    255,
                    undefined,
                    undefined
                );
                this.client.rt7Core.popClipping();
            } else {
                FontRenderer.member3572(this.text, x, y, font, halfWidth, TextAlignment.member3566, colour, 255, undefined, undefined);
            }
            this.counter++;
        } else {
            FontRenderer.member3572(this.text, x, y, font, halfWidth, TextAlignment.member3566, 4294902015, 255, undefined, undefined);
        }
    }
}
