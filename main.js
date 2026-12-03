import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

console.assert(list.size() === 0, "size on empty");
console.assert(list.head() === undefined, "head on empty");
console.assert(list.tail() === undefined, "tail on empty");
console.assert(list.at(0) === undefined, "at(0) on empty");
console.assert(list.pop() === undefined, "pop on empty");
console.assert(list.contains("dog") === false, "contains on empty");
console.assert(list.findIndex("dog") === -1, "findIndex on empty");
console.assert(list.toString() === "", "toString on empty");

list.append("cat");
list.append("parrot");
list.append("cat");
list.prepend("dog");

console.log(list.toString());
// ( dog ) -> ( cat ) -> ( parrot ) -> ( cat ) -> null
console.assert(list.size() === 4, "size should be 4");
console.assert(list.head() === "dog", "head should be dog");
console.assert(list.tail() === "cat", "tail should be cat");
console.assert(list.at(2) === "parrot", "at(2) should be parrot");
console.assert(list.at(10) === undefined, "at(10) should be undefined");
console.assert(list.contains("parrot") === true, "contains parrot");
console.assert(list.contains("hamster") === false, "contains hamster");
console.assert(list.findIndex("cat") === 1, "first cat is at index 1");
console.assert(list.findIndex("hamster") === -1, "hamster not found");
console.assert(list.pop() === "dog", "pop returns dog");
console.assert(list.head() === "cat", "new head is cat");
console.assert(list.size() === 3, "size is now 3");

console.log("All assertions passed!");