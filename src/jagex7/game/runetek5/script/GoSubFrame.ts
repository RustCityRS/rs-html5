// 854 obf: bootstrap.bzl
export interface GoSubFrame {
    // 854 obf: bootstrap.bzl._tw
    field_3303: null;
    // 854 obf: bootstrap.bzl._tv
    commandPointer: number;
    // 854 obf: bootstrap.bzl._nsq
    field_3304: null;
    // 854 obf: bootstrap.bzl._nss
    field_3305: null;
    // 854 obf: bootstrap.bzl._nsu
    field_3306: null;
}

// 854 obf: bootstrap.bzl

// 854 obf: bootstrap.bzl.a
const method_4783 = function initializeGoSubFrame(this: GoSubFrame): void {
    this.field_3303 = null;
    this.commandPointer = -1;
    this.field_3304 = null;
    this.field_3305 = null;
    this.field_3306 = null;
} as {
    // 854 obf: bootstrap.bzl.<init>
    new (): GoSubFrame;

    // 854 obf: bootstrap.bzl.<init>
    (this: GoSubFrame): void;
    // 854 mapped synthetic member
    prototype: object;
};

// 854 obf: bootstrap.bzl
export const GoSubFrame = () => {
    return new method_4783();
};
