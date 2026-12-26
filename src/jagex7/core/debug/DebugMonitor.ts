// 789 obf: bootstrap.lj.j
let method_4226: () => void;

// 789 obf: bootstrap.lj.i
const field_4620 = 'debugMonitor.';
// 789 obf: bootstrap.lj.u
const field_4621 = field_4620 + 'open';
// 789 obf: bootstrap.lj.r
const field_4622 = field_4620 + 'top';
// 789 obf: bootstrap.lj.v
const field_4623 = field_4620 + 'left';
// 789 obf: bootstrap.lj.q
const field_4624 = field_4620 + 'width';
// 789 obf: bootstrap.lj.s
const field_4625 = field_4620 + 'height';
// 789 obf: bootstrap.lj.t
let field_4626: {
    // 789 obf: bootstrap.url
    url: unknown;
    // 789 obf: bootstrap._uwd
    field_764: unknown;
};
// 789 obf: bootstrap.lj.e
let field_4627: string;
let field_4628: string;
let field_4629: string;
let field_4630: string;
// 789 obf: bootstrap.lj.h
let field_4631:
    | {
          // 789 obf: bootstrap.document
          document: unknown;
          // 789 obf: bootstrap.screenTop
          screenTop: string;
          // 789 obf: bootstrap.screenLeft
          screenLeft: string;
          // 789 obf: bootstrap.innerWidth
          innerWidth: string;
          // 789 obf: bootstrap.innerHeight
          innerHeight: string;

          // 789 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 789 obf: bootstrap.lj.x
const field_4632: ((arg0: unknown) => unknown)[] = [];

// 789 obf: bootstrap.lj.m
const method_4227 = (): void => {
    for (let var1 = 0; var1 < field_4632.length; var1++) {
        field_4632[var1](DebugMonitor.document);
    }
};

// 789 obf: bootstrap.lj.d
const method_4228 = (): void => {
    DebugMonitor.document = field_4631!.document;
    method_4227();
};

// 789 obf: bootstrap.lj.o
const method_4229 = (): void => {
    method_4226();
    field_4631 = undefined;
    DebugMonitor.document = document;
    method_4227();
};

// 789 obf: bootstrap.lj.f
const method_4230 = (arg0: {
    // 789 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4228();
    } else if (arg0.data === 'beforeUnload') {
        method_4229();
    }
};

// 789 obf: bootstrap.lj.n
// 789 obf: bootstrap.lj
export class DebugMonitor {
    private constructor() {}

    // 789 obf: bootstrap.lj.document
    static document: unknown = document;

    // 789 obf: bootstrap.lj._bo
    static method_727(arg0: {
        // 789 obf: bootstrap.url
        url: string;
        // 789 obf: bootstrap._uwd
        field_764: string;
    }): void {
        field_4626 = arg0;
    }

    // 789 obf: bootstrap.lj.open
    static open(): void {
        if (field_4626 === undefined) {
            throw new Error('444 ');
        }
        (field_4631 as
            | {
                  // 789 obf: bootstrap.document
                  document: unknown;
                  // 789 obf: bootstrap.screenTop
                  screenTop: string;
                  // 789 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 789 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 789 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 789 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4626.url as string | URL | undefined, field_4626.url, field_4626.field_764 + method_4231());
    }

    // 789 obf: bootstrap.lj.close
    static close(): void {
        if (field_4631 !== undefined) {
            field_4631.close();
        }
    }

    // 789 obf: bootstrap.lj._bp
    static method_728(): void {
        if (field_4631 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 789 obf: bootstrap.lj.isOpen
    static isOpen(): boolean {
        return field_4631 !== undefined;
    }

    // 789 obf: bootstrap.lj._bs
    static method_729(arg0: number): void {
        localStorage[arg0 + field_4621] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4226();
            localStorage[arg0 + field_4622] = field_4627;
            localStorage[arg0 + field_4623] = field_4628;
            localStorage[arg0 + field_4624] = field_4629;
            localStorage[arg0 + field_4625] = field_4630;
        }
    }

    // 789 obf: bootstrap.lj._bt
    static method_730(arg0: number): void {
        const var1 = localStorage[arg0 + field_4621] === 'true';
        (field_4627 as string | number | undefined) = method_4232(arg0 + field_4622);
        (field_4628 as string | number | undefined) = method_4232(arg0 + field_4623);
        (field_4629 as string | number | undefined) = method_4232(arg0 + field_4624);
        (field_4630 as string | number | undefined) = method_4232(arg0 + field_4625);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 789 obf: bootstrap.lj._bv
    static method_731(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4632.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4230);
}

// 789 obf: bootstrap.lj.j
method_4226 = (): void => {
    field_4627 = field_4631!.screenTop;
    field_4628 = field_4631!.screenLeft;
    field_4629 = field_4631!.innerWidth;
    field_4630 = field_4631!.innerHeight;
};

// 789 obf: bootstrap.lj.b
const method_4231 = (): string => {
    let var1 = '';
    if (field_4627 !== undefined) {
        var1 += ',top=' + field_4627;
    }
    if (field_4628 !== undefined) {
        var1 += ',left=' + field_4628;
    }
    if (field_4629 !== undefined) {
        var1 += ',width=' + field_4629;
    }
    if (field_4630 !== undefined) {
        var1 += ',height=' + field_4630;
    }
    return var1;
};

// 789 obf: bootstrap.lj.a
const method_4232 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
