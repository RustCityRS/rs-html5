// 858 f.dek, bootstrap.bmc (module 180)
import { mat4 } from '../../../glMatrix/mat4';

export class Joint {
    private readonly id: number;
    private readonly bind: Float32Array;
    private readonly parent: Joint | undefined;

    private children: Joint[] | undefined;
    private pose: Float32Array | undefined;

    constructor(options: { member2011: number; member2012: Float32Array; parent?: Joint }) {
        this.id = options.member2011;
        this.bind = options.member2012;
        this.parent = options.parent;
    }

    member1722() {
        return this.id;
    }

    member1987() {
        return this.bind;
    }

    member2009(transform?: Float32Array) {
        this.pose = transform;
    }

    getParent() {
        return this.parent;
    }

    getChildren() {
        return this.children;
    }

    addChild(child: Joint) {
        (this.children ??= []).push(child);
    }

    member2014(): Float32Array {
        const world = this.parent === undefined ? mat4.identity() : this.parent.member2014();
        return mat4.multiply(world, this.pose === undefined ? this.bind : this.pose, mat4.create());
    }

    member1986(): Float32Array {
        const world = this.parent === undefined ? mat4.identity() : this.parent.member1986();
        return mat4.multiply(world, this.bind, mat4.create());
    }
}
