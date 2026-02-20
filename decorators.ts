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

function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
  console.log('logger decorator');
  console.log(target);
  console.log(ctx);

  return class extends target {
    age = 35;
  };
}

@logger
class Person {
  name = 'John';

  greet() {
    console.log("Hi, i'm " + this.name);
  }
}

const person = new Person();
console.log(person);
person.greet();
