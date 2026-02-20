"use strict";
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 136. Building a First Decorator
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
Object.defineProperty(exports, "__esModule", { value: true });
// function logger(target: any, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
// }
// @logger
// class Person {
//   name = 'John';
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 137. Building a Class Decorators That Edits a Class
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     age = 35;
//   };
// }
// @logger
// class Person {
//   name = 'John';
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const person = new Person();
// console.log(person);
// person.greet();
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 138. Understanding Decorator Code Execution Order
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// @logger
// class Person {
//   name = 'John';
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const jack = new Person();
// const john = new Person();
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 139. Creating a Method Decorator
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// // function autoBind(target: Function, ctx: ClassMethodDecoratorContext) {}
// function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
//   console.log(target, ctx);
//   console.log(ctx);
// }
// @logger
// class Person {
//   name = 'John';
//   @autoBind
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const jack = new Person();
// const john = new Person();
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 140. Using Decorators To Solve A Common Problem
//---1
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// // function autoBind(target: Function, ctx: ClassMethodDecoratorContext) {}
// function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
//   console.log(target, ctx);
//   console.log(ctx);
// }
// @logger
// class Person {
//   name = 'John';
//   constructor() {
//     this.greet = this.greet.bind(this);
//   }
//   @autoBind
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const John = new Person();
// const greet = John.greet;
// John.greet();
// greet(); //without the constructor it would be undefined which leads to an error
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 141. Implementing A Decorator based Solution autobind
//---2
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
//   ctx.addInitializer(function (this: any) {
//     this[ctx.name] = this[ctx.name].bind(this);
//   });
// }
// @logger
// class Person {
//   name = 'John';
//   @autoBind
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const John = new Person();
// const greet = John.greet;
// John.greet();
// greet(); // autoBind decorator
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 142. Replacing Methods with Decorators
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
//   ctx.addInitializer(function (this: any) {
//     this[ctx.name] = this[ctx.name].bind(this);
//   });
//   return function (this: any) {
//     console.log('');
//     console.log('---------------------------------------------------------');
//     console.log('Executing original function from inside autobind decorator');
//     // target(); //old version don't get on concern the tweak we did with addInitializer method
//     target.apply(this);
//     console.log('---------------------------------------------------------');
//     console.log('');
//   };
// }
// @logger
// class Person {
//   name = 'John';
//   @autoBind
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const John = new Person();
// const greet = John.greet;
// John.greet();
// greet();
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 143. Introducing the Field Decorator
// function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
//   console.log('logger decorator');
//   console.log(target);
//   console.log(ctx);
//   return class extends target {
//     constructor(...args: any[]) {
//       super(...args);
//       console.log('Class constructor');
//       console.log(this);
//     }
//   };
// }
// function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
//   ctx.addInitializer(function (this: any) {
//     this[ctx.name] = this[ctx.name].bind(this);
//   });
//   return function (this: any) {
//     console.log('Executing original function from inside autobind decorator');
//     // target(); //old version don't get on concern the tweak we did with addInitializer method
//     target.apply(this);
//   };
// }
// function fieldLogger(target: undefined, ctx: ClassFieldDecoratorContext) {
//   console.log('---target------------', target);
//   console.log('---ctx------------', ctx);
//   return (initialValue: any) => {
//     console.log('---initialValue------------', initialValue);
//     return 'Kate';
//   };
// }
// @logger
// class Person {
//   @fieldLogger
//   name = 'John';
//   @autoBind
//   greet() {
//     console.log("Hi, i'm " + this.name);
//   }
// }
// const John = new Person();
// const greet = John.greet;
// John.greet();
// greet();
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 144. Building Configurable Decorators with Factories
function logger(target, ctx) {
    console.log('logger decorator');
    console.log(target);
    console.log(ctx);
    return class extends target {
        constructor(...args) {
            super(...args);
            console.log('Class constructor');
            console.log(this);
        }
    };
}
function autoBind(target, ctx) {
    ctx.addInitializer(function () {
        this[ctx.name] = this[ctx.name].bind(this);
    });
    return function () {
        console.log('Executing original function from inside autobind decorator');
        // target(); //old version don't get on concern the tweak we did with addInitializer method
        target.apply(this);
    };
}
function replacer(initValue) {
    return function replaceDecorator(target, ctx) {
        console.log('---target------------', target);
        console.log('---ctx------------', ctx);
        return (initialValue) => {
            console.log('---initialValue------------', initialValue);
            return initValue;
        };
    };
}
let Person = (() => {
    let _classDecorators = [logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _instanceExtraInitializers = [];
    let _name_decorators;
    let _name_initializers = [];
    let _name_extraInitializers = [];
    let _greet_decorators;
    var Person = class {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _name_decorators = [replacer('Kate')];
            _greet_decorators = [autoBind];
            __esDecorate(this, null, _greet_decorators, { kind: "method", name: "greet", static: false, private: false, access: { has: obj => "greet" in obj, get: obj => obj.greet }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: obj => "name" in obj, get: obj => obj.name, set: (obj, value) => { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Person = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        name = (__runInitializers(this, _instanceExtraInitializers), __runInitializers(this, _name_initializers, 'Jack'));
        greet() {
            console.log("Hi, i'm " + this.name);
        }
        constructor() {
            __runInitializers(this, _name_extraInitializers);
        }
    };
    return Person = _classThis;
})();
const jack = new Person();
const greet = jack.greet;
jack.greet();
greet();
//# sourceMappingURL=decorators.js.map