// 858 f.eeb, bootstrap.no (module 190)
import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { Joint } from './Joint';
import { ModelRaw, type ModelPart } from '../model/ModelRaw';
import { ModelRT7 } from '../model/ModelRT7';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { CreateQuad } from '../../graphicutils/createprimitive/CreateQuad';

type DebugModel = ModelRaw & { getDefinition?(): ModelPart };
type Primitive = CreateCube | CreateQuad;
const VERSION = 1;

export class Skeleton {
    private readonly roots: Joint[];
    private readonly joints: Record<number, Joint> = {};

    private rootCount = 0;
    private jointCount = 0;

    constructor(options: { data: Packet }) {
        const i = options.data;
        const m = i.g1();
        if (m !== VERSION) {
            throw new Error('1321 ' + m);
        }
        const o = i.g1();
        this.roots = new Array(o);
        for (let j = 0; j < o; j++) {
            this.decodeJoint(i, undefined);
        }
    }

    member1984(r: number) {
        return this.joints[r];
    }

    getJointCount() {
        return this.jointCount;
    }

    member1983() {
        for (const r in this.joints) {
            this.joints[r].member2009(undefined);
        }
    }

    member2133(x: typeof RT7Core) {
        const u: Primitive[] = [];
        for (let t = 0; t < this.roots.length; t++) {
            this.addGeometry(this.roots[t], u);
        }
        const v = new Array<ModelPart>(u.length);
        for (let s = 0; s < u.length; s++) {
            const model: DebugModel = u[s].getModel();
            if (typeof model.getDefinition !== 'function') {
                throw new TypeError('Model has no getDefinition method');
            }
            v[s] = model.getDefinition();
        }
        const r = new ModelRaw({
            member1876: v
        });
        return new ModelRT7(undefined, r, x);
    }

    private decodeJoint(packet: Packet, parent: Joint | undefined) {
        const transform = mat4.identity();
        packet.gFloatArray(transform, 0, 3);
        transform[3] = 0;
        packet.gFloatArray(transform, 4, 3);
        transform[7] = 0;
        packet.gFloatArray(transform, 8, 3);
        transform[11] = 0;
        transform[12] = packet.g2s();
        transform[13] = packet.g2s();
        transform[14] = packet.g2s();
        transform[15] = 1;
        const joint = new Joint({
            member2011: this.jointCount++,
            member2012: transform,
            parent: parent
        });
        if (parent === undefined) {
            this.roots[this.rootCount++] = joint;
        } else {
            parent.addChild(joint);
        }
        this.joints[joint.member1722()] = joint;
        const childCount = packet.g1();
        for (let index = 0; index < childCount; index++) {
            this.decodeJoint(packet, joint);
        }
    }

    private addGeometry(joint: Joint, primitives: Primitive[]) {
        const parent = joint.getParent();
        const transform = joint.member1986();
        const position = [transform[12], transform[13], transform[14]];
        let colour = 4278190335;
        if (parent === undefined) {
            colour = 65535;
        }
        const cube = new CreateCube({
            position: position,
            size: [20, 20, 20],
            rgba: colour,
            member2007: joint.member1722()
        });
        primitives.push(cube);
        if (parent !== undefined) {
            const parentTransform = parent.member1986();
            const parentPosition = [parentTransform[12], parentTransform[13], parentTransform[14]];
            const quad = new CreateQuad({
                vertexA: [position[0], position[1] - 5, position[2]],
                vertexB: [position[0], position[1] + 5, position[2]],
                vertexC: [parentPosition[0], parentPosition[1] + 5, parentPosition[2]],
                vertexD: [parentPosition[0], parentPosition[1] - 5, parentPosition[2]],
                member2131: [joint.member1722(), joint.member1722(), parent.member1722(), parent.member1722()],
                rgba: 16711935,
                member2132: true
            });
            primitives.push(quad);
        }
        const children = joint.getChildren();
        if (children !== undefined) {
            for (let index = 0; index < children.length; index++) {
                this.addGeometry(children[index], primitives);
            }
        }
    }
}
