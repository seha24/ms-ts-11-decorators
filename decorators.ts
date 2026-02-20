//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------
//----------------------------------- 136. Building a First Decorator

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

function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
  console.log('logger decorator');
  console.log(target);
  console.log(ctx);

  return class extends target {
    constructor(...args: any[]) {
      super(...args);
      console.log('Class constructor');
      console.log(this);
    }
  };
}

function autoBind(target: (...args: any[]) => any, ctx: ClassMethodDecoratorContext) {
  ctx.addInitializer(function (this: any) {
    this[ctx.name] = this[ctx.name].bind(this);
  });

  return function (this: any) {
    console.log('Executing original function from inside autobind decorator');
    // target(); //old version don't get on concern the tweak we did with addInitializer method
    target.apply(this);
  };
}

function replacer<T>(initValue: T) {
  return function replaceDecorator(target: undefined, ctx: ClassFieldDecoratorContext) {
    console.log('---target------------', target);
    console.log('---ctx------------', ctx);

    return (initialValue: any) => {
      console.log('---initialValue------------', initialValue);
      return initValue;
    };
  };
}

@logger
class Person {
  @replacer('Kate')
  name = 'Jack';

  @autoBind
  greet() {
    console.log("Hi, i'm " + this.name);
  }
}

const jack = new Person();
const greet = jack.greet;

jack.greet();
greet();
