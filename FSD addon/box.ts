// <T> acts as a placeholder for any type (number, string, boolean, etc.)
class Box<T> {
  private content: T;

  constructor(initialContent: T) {
    this.content = initialContent;
  }

  getContent(): T {
    return this.content;
  }

  setContent(newContent: T): void {
    this.content = newContent;
  }
}

// Box storing a number
const numberBox = new Box<number>(100);
console.log("Number Box contains:", numberBox.getContent());

// Box storing a string
const stringBox = new Box<string>("Hello TypeScript");
console.log("String Box contains:", stringBox.getContent());