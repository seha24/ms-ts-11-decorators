"use strict";
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 136. Building a First Decorator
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
//# sourceMappingURL=decorators.js.map