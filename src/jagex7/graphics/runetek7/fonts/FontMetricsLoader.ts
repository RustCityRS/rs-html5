// 858 bootstrap.bly (module 540)
import type { Packet } from '../../../bytepacking/Packet';
import { FontMetrics } from './FontMetrics';

const GLYPH_COUNT = 256;

function readSizes(packet: Packet): number[] {
    const sizes = new Array<number>(GLYPH_COUNT);
    for (let glyph = 0; glyph < GLYPH_COUNT; glyph++) {
        sizes[glyph] = packet.g1();
    }
    return sizes;
}

function readProfiles(packet: Packet, heights: number[]): number[][] {
    return heights.map((height) => {
        const profile = new Array<number>(height);
        let offset = 0;
        for (let row = 0; row < height; row++) {
            offset += packet.g1s();
            profile[row] = offset;
        }
        return profile;
    });
}

function readKerning(packet: Packet, advances: number[], heights: number[], tops: number[]): number[][] {
    const leftEdges = readProfiles(packet, heights);
    const rightEdges = readProfiles(packet, heights);
    const kerning = new Array<number[]>(GLYPH_COUNT);
    for (let first = 0; first < GLYPH_COUNT; first++) {
        const pairs = (kerning[first] = new Array<number>(GLYPH_COUNT));
        if (first === 32 || first === 160) {
            continue;
        }
        for (let second = 0; second < GLYPH_COUNT; second++) {
            if (second === 32 || second === 160) {
                continue;
            }
            const start = Math.max(tops[first], tops[second]);
            const end = Math.min(tops[first] + heights[first], tops[second] + heights[second]);
            let gap = Math.min(advances[first] & 255, advances[second] & 255);
            for (let row = start; row < end; row++) {
                const distance = rightEdges[first][row - tops[first]] + leftEdges[second][row - tops[second]];
                if (distance < gap) {
                    gap = distance;
                }
            }
            pairs[second] = -gap;
        }
    }
    return kerning;
}

export class FontMetricsLoader {
    static load(packet: Packet) {
        const version = packet.g1();
        if (version !== 0) {
            throw new Error('1379 ' + version);
        }
        const hasKerning = packet.g1() === 1;
        const advances = readSizes(packet);
        let baseline: number;
        let kerning: number[][] | null = null;
        if (hasKerning) {
            const heights = readSizes(packet);
            const tops = readSizes(packet);
            kerning = readKerning(packet, advances, heights, tops);
            baseline = tops[32] + heights[32];
        } else {
            baseline = packet.g1();
        }
        const topPadding = packet.g1();
        const bottomPadding = packet.g1();
        const ascent = packet.g1();
        const descent = packet.g1();
        return new FontMetrics({
            member8367: advances,
            member8373: kerning,
            member8368: baseline,
            member8369: ascent,
            member8370: descent,
            member8371: topPadding,
            member8372: bottomPadding
        });
    }
}
