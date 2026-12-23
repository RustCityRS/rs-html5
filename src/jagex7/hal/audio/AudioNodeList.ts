// 858 bootstrap.bjc (module 269)
import type { AudioNodeHandle, AudioNodeFor } from './AudioNodeHandle';

export class AudioNodeList {
    private readonly nodes: AudioNodeHandle<AudioNode>[];

    constructor(nodes: AudioNodeHandle[]) {
        this.nodes = nodes;
    }

    findNode<K extends number>(j: K): AudioNodeHandle<AudioNodeFor<K>> | undefined {
        for (let h = 0; h < this.nodes.length; h++) {
            const i = this.nodes[h];
            if (i.isType(j)) {
                return i;
            }
        }
        return undefined;
    }

    findNodes<K extends number>(k: K): AudioNodeHandle<AudioNodeFor<K>>[] {
        const i: AudioNodeHandle<AudioNodeFor<K>>[] = [];
        for (let h = 0; h < this.nodes.length; h++) {
            const j = this.nodes[h];
            if (j.isType(k)) {
                i.push(j);
            }
        }
        return i;
    }
}
