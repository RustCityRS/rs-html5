// 858 bootstrap.bcx (module 401)
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { vec2 } from '../../../glMatrix/vec2';
import { MapConstants } from '../../../constants/MapConstants';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AngleUtils } from '../../../math/AngleUtils';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { Entity } from '../scene/Entity';
export class CameraHelpers {
    declare static member4660: number;
    declare static member4661: number;
    declare static member4662: any;
    declare static member4663: any;
    declare static member4664: number;
    declare static member4665: any;
    declare static member4666: number;
    declare static member4667: any;
    declare static member4668: number;
    declare static member4669: number;
    declare static member4670: any;
    declare static member4671: number;
    static member4672(j, k, i, m) {
        j = AngleConversion.member4656(j);
        k = AngleConversion.member4656(k);
        i = AngleConversion.member4656(i);
        quat4.fromAngleAxis(UP, -k, m);
        quat4.multiplyVec3(m, LEFT, e);
        quat4.fromAngleAxis(e, j, g);
        quat4.multiply(g, m, m);
        if (i === 0) {
            return;
        }
        quat4.multiplyVec3(m, FORWARD, e);
        quat4.fromAngleAxis(e, i, g);
        quat4.multiply(g, m, m);
    }
    static member4673(i) {
        quat4.set(i, g);
        quat4.multiplyVec3(g, FORWARD, e);
        b[0] = e[0];
        b[1] = e[2];
        let j = Math.acos(vec2.length(b) / vec3.length(e));
        if (j === null) {
            j = 0;
        } else if (e[1] > 0) {
            j = -j;
        }
        j = (AngleConversion.member4657(j) % AngleUtils.member4429) >> AngleUtils.member4430;
        let k = Math.acos(e[2] / vec2.length(b));
        if (k === null) {
            k = 0;
        } else if (e[0] > 0) {
            k = Math.PI - k + Math.PI;
        }
        k = (AngleConversion.member4657(k) % AngleUtils.member4429) >> AngleUtils.member4430;
        return {
            member4674: j,
            member4675: k
        };
    }
    static member4676(o, i, n, k) {
        const graphNode = new GraphNode();
        graphNode.setPosition(new Float32Array([o, n, i]));
        const entity = new Entity(graphNode, null, k, -1, 0);
        return entity;
    }
}
var LEFT = [1, 0, 0];
var UP = [0, 1, 0];
var FORWARD = [0, 0, 1];
var g = quat4.create();
var e = vec3.create();
var b = vec2.create();
CameraHelpers.member4660 = 128;
CameraHelpers.member4661 = 384;
CameraHelpers.member4662 = Math.PI / 8;
CameraHelpers.member4663 = (3 * Math.PI) / 8;
CameraHelpers.member4664 = 334;
CameraHelpers.member4665 = 512 / 334;
CameraHelpers.member4666 = 90;
CameraHelpers.member4667 = CameraHelpers.member4666;
CameraHelpers.member4668 = 2400;
CameraHelpers.member4669 = 100;
CameraHelpers.member4670 = MapConstants.FINE_PER_TILE / 2;
CameraHelpers.member4671 = 256;
