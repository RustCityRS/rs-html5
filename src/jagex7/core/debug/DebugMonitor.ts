// 822 obf: bootstrap.bqu.k
let method_4074: () => void;

// 822 obf: bootstrap.bqu.j
const field_4422 = 'debugMonitor.';
// 822 obf: bootstrap.bqu.v
const field_4423 = field_4422 + 'open';
// 822 obf: bootstrap.bqu.s
const field_4424 = field_4422 + 'top';
// 822 obf: bootstrap.bqu.x
const field_4425 = field_4422 + 'left';
// 822 obf: bootstrap.bqu.r
const field_4426 = field_4422 + 'width';
// 822 obf: bootstrap.bqu.t
const field_4427 = field_4422 + 'height';
// 822 obf: bootstrap.bqu.u
let field_4428: {
    // 822 obf: bootstrap.url
    url: unknown;
    // 822 obf: bootstrap._vlp
    field_396: unknown;
};
// 822 obf: bootstrap.bqu.g
let field_4429: string;
let field_4430: string;
let field_4431: string;
let field_4432: string;
// 822 obf: bootstrap.bqu.e
let field_4433:
    | {
          // 822 obf: bootstrap.document
          document: unknown;
          // 822 obf: bootstrap.screenTop
          screenTop: string;
          // 822 obf: bootstrap.screenLeft
          screenLeft: string;
          // 822 obf: bootstrap.innerWidth
          innerWidth: string;
          // 822 obf: bootstrap.innerHeight
          innerHeight: string;

          // 822 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 822 obf: bootstrap.bqu.y
const field_4434: ((arg0: unknown) => unknown)[] = [];

// 822 obf: bootstrap.bqu.n
const method_4075 = (): void => {
    for (let var1 = 0; var1 < field_4434.length; var1++) {
        field_4434[var1](DebugMonitor.document);
    }
};

// 822 obf: bootstrap.bqu.d
const method_4076 = (): void => {
    DebugMonitor.document = field_4433!.document;
    method_4075();
};

// 822 obf: bootstrap.bqu.q
const method_4077 = (): void => {
    method_4074();
    field_4433 = undefined;
    DebugMonitor.document = document;
    method_4075();
};

// 822 obf: bootstrap.bqu.h
const method_4078 = (arg0: {
    // 822 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4076();
    } else if (arg0.data === 'beforeUnload') {
        method_4077();
    }
};

// 822 obf: bootstrap.bqu.o
// 822 obf: bootstrap.bqu
export class DebugMonitor {
    private constructor() {}

    // 822 obf: bootstrap.bqu.document
    static document: unknown = document;

    // 822 obf: bootstrap.bqu._bo
    static method_215(arg0: {
        // 822 obf: bootstrap.url
        url: string;
        // 822 obf: bootstrap._vlp
        field_396: string;
    }): void {
        field_4428 = arg0;
    }

    // 822 obf: bootstrap.bqu.open
    static open(): void {
        if (field_4428 === undefined) {
            throw new Error('739 ');
        }
        (field_4433 as
            | {
                  // 822 obf: bootstrap.document
                  document: unknown;
                  // 822 obf: bootstrap.screenTop
                  screenTop: string;
                  // 822 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 822 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 822 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 822 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4428.url as string | URL | undefined, field_4428.url, field_4428.field_396 + method_4079());
    }

    // 822 obf: bootstrap.bqu.close
    static close(): void {
        if (field_4433 !== undefined) {
            field_4433.close();
        }
    }

    // 822 obf: bootstrap.bqu._bp
    static method_216(): void {
        if (field_4433 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 822 obf: bootstrap.bqu.isOpen
    static isOpen(): boolean {
        return field_4433 !== undefined;
    }

    // 822 obf: bootstrap.bqu._bq
    static method_217(arg0: number): void {
        localStorage[arg0 + field_4423] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4074();
            localStorage[arg0 + field_4424] = field_4429;
            localStorage[arg0 + field_4425] = field_4430;
            localStorage[arg0 + field_4426] = field_4431;
            localStorage[arg0 + field_4427] = field_4432;
        }
    }

    // 822 obf: bootstrap.bqu._bs
    static method_218(arg0: number): void {
        const var1 = localStorage[arg0 + field_4423] === 'true';
        (field_4429 as string | number | undefined) = method_4080(arg0 + field_4424);
        (field_4430 as string | number | undefined) = method_4080(arg0 + field_4425);
        (field_4431 as string | number | undefined) = method_4080(arg0 + field_4426);
        (field_4432 as string | number | undefined) = method_4080(arg0 + field_4427);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 822 obf: bootstrap.bqu._bu
    static method_219(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4434.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4078);
}

// 822 obf: bootstrap.bqu.k
method_4074 = (): void => {
    field_4429 = field_4433!.screenTop;
    field_4430 = field_4433!.screenLeft;
    field_4431 = field_4433!.innerWidth;
    field_4432 = field_4433!.innerHeight;
};

// 822 obf: bootstrap.bqu.b
const method_4079 = (): string => {
    let var1 = '';
    if (field_4429 !== undefined) {
        var1 += ',top=' + field_4429;
    }
    if (field_4430 !== undefined) {
        var1 += ',left=' + field_4430;
    }
    if (field_4431 !== undefined) {
        var1 += ',width=' + field_4431;
    }
    if (field_4432 !== undefined) {
        var1 += ',height=' + field_4432;
    }
    return var1;
};

// 822 obf: bootstrap.bqu.a
const method_4080 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
