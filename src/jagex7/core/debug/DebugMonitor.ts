// 858 obf: bootstrap.bjv.j
let method_3148: () => void;

// 858 obf: bootstrap.bjv.i
const field_3107 = 'debugMonitor.';
// 858 obf: bootstrap.bjv.v
const field_3108 = field_3107 + 'open';
// 858 obf: bootstrap.bjv.s
const field_3109 = field_3107 + 'top';
// 858 obf: bootstrap.bjv.x
const field_3110 = field_3107 + 'left';
// 858 obf: bootstrap.bjv.r
const field_3111 = field_3107 + 'width';
// 858 obf: bootstrap.bjv.t
const field_3112 = field_3107 + 'height';
// 858 obf: bootstrap.bjv.u
let field_3113: {
    // 858 obf: bootstrap.url
    url: unknown;
    // 858 obf: bootstrap._vxm
    field_858: unknown;
};
// 858 obf: bootstrap.bjv.e
let field_3114: string;
let field_3115: string;
let field_3116: string;
let field_3117: string;
// 858 obf: bootstrap.bjv.m
let field_3118:
    | {
          // 858 obf: bootstrap.document
          document: unknown;
          // 858 obf: bootstrap.screenTop
          screenTop: string;
          // 858 obf: bootstrap.screenLeft
          screenLeft: string;
          // 858 obf: bootstrap.innerWidth
          innerWidth: string;
          // 858 obf: bootstrap.innerHeight
          innerHeight: string;

          // 858 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 858 obf: bootstrap.bjv.y
const field_3119: ((arg0: unknown) => unknown)[] = [];

// 858 obf: bootstrap.bjv.n
const method_3149 = (): void => {
    for (let var1 = 0; var1 < field_3119.length; var1++) {
        field_3119[var1](DebugMonitor.document);
    }
};

// 858 obf: bootstrap.bjv.d
const method_3150 = (): void => {
    DebugMonitor.document = field_3118!.document;
    method_3149();
};

// 858 obf: bootstrap.bjv.q
const method_3151 = (): void => {
    method_3148();
    field_3118 = undefined;
    DebugMonitor.document = document;
    method_3149();
};

// 858 obf: bootstrap.bjv.g
const method_3152 = (arg0: {
    // 858 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_3150();
    } else if (arg0.data === 'beforeUnload') {
        method_3151();
    }
};

// 858 obf: bootstrap.bjv.o
// 858 obf: bootstrap.bjv
export class DebugMonitor {
    private constructor() {}

    // 858 obf: bootstrap.bjv.document
    static document: unknown = document;

    // 858 obf: bootstrap.bjv._bk
    static method_836(arg0: {
        // 858 obf: bootstrap.url
        url: string;
        // 858 obf: bootstrap._vxm
        field_858: string;
    }): void {
        field_3113 = arg0;
    }

    // 858 obf: bootstrap.bjv.open
    static open(): void {
        if (field_3113 === undefined) {
            throw new Error('860 ');
        }
        (field_3118 as
            | {
                  // 858 obf: bootstrap.document
                  document: unknown;
                  // 858 obf: bootstrap.screenTop
                  screenTop: string;
                  // 858 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 858 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 858 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 858 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_3113.url as string | URL | undefined, field_3113.url, field_3113.field_858 + method_3153());
    }

    // 858 obf: bootstrap.bjv.close
    static close(): void {
        if (field_3118 !== undefined) {
            field_3118.close();
        }
    }

    // 858 obf: bootstrap.bjv._bo
    static method_837(): void {
        if (field_3118 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 858 obf: bootstrap.bjv.isOpen
    static isOpen(): boolean {
        return field_3118 !== undefined;
    }

    // 858 obf: bootstrap.bjv._bq
    static method_838(arg0: number): void {
        localStorage[arg0 + field_3108] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_3148();
            localStorage[arg0 + field_3109] = field_3114;
            localStorage[arg0 + field_3110] = field_3115;
            localStorage[arg0 + field_3111] = field_3116;
            localStorage[arg0 + field_3112] = field_3117;
        }
    }

    // 858 obf: bootstrap.bjv._bs
    static method_839(arg0: number): void {
        const var1 = localStorage[arg0 + field_3108] === 'true';
        (field_3114 as string | number | undefined) = method_3154(arg0 + field_3109);
        (field_3115 as string | number | undefined) = method_3154(arg0 + field_3110);
        (field_3116 as string | number | undefined) = method_3154(arg0 + field_3111);
        (field_3117 as string | number | undefined) = method_3154(arg0 + field_3112);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 858 obf: bootstrap.bjv._bu
    static method_840(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_3119.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_3152);
}

// 858 obf: bootstrap.bjv.j
method_3148 = (): void => {
    field_3114 = field_3118!.screenTop;
    field_3115 = field_3118!.screenLeft;
    field_3116 = field_3118!.innerWidth;
    field_3117 = field_3118!.innerHeight;
};

// 858 obf: bootstrap.bjv.b
const method_3153 = (): string => {
    let var1 = '';
    if (field_3114 !== undefined) {
        var1 += ',top=' + field_3114;
    }
    if (field_3115 !== undefined) {
        var1 += ',left=' + field_3115;
    }
    if (field_3116 !== undefined) {
        var1 += ',width=' + field_3116;
    }
    if (field_3117 !== undefined) {
        var1 += ',height=' + field_3117;
    }
    return var1;
};

// 858 obf: bootstrap.bjv.a
const method_3154 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
