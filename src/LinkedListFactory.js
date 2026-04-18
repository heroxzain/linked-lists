// Challenges:
// * Implement reverse() method
// * Implement Class Syntax

function Node(value = null, nextNode = null) {
  return {value, nextNode};
}

function LinkedList() {
  let head;
  let tail;
  let length = 0;

  let append = (value) => {
    if (!head) {
      head = tail = Node(value);
    } else {
      tail.nextNode = Node(value);
      tail = tail.nextNode;
    }
    length++;
  }

  let prepend = (value) => {
    head = Node(value, head);
    length++;
  }

  let size = () => {
    return length;
  } 

  let getHead = () => {
    return head;
  }

  let getTail = () => {
    return tail;
  }

  let at = (index) => {
    if (index >=0 && index < length) {
      let temp = head;
      while(temp.nextNode != null && index > 0) {
        temp = temp.nextNode;
        index--;
      }
      return temp.value;
    } return;
  }

  let pop = () => {
    if (!head) {
      head = undefined;
      tail = undefined;
      return undefined;
    }
    let value = head.value;
    head = head.nextNode;
    length--;
    return value;
  }

  let contains = (value) => {
    if (!head) return false;
    for (let i = 0, temp = head; i < length; i++) {
      if(temp.value == value) return true;
      temp = temp.nextNode;      
    } return false;
  }

  let findIndex = (value) => {
    if (!head) return -1;
    for (let i = 0, temp = head; i < length; i++) {
      if (temp.value == value) return i;
      temp = temp.nextNode;
    } return -1;
  }

  let toString = () => {
    let str = "";
    for (let i = 0, temp = head; i < length; i++) {
      str = str + `( ${temp.value} ) -> `;
      temp = temp.nextNode;
    }
    return str + "null";
  }

  let insertAt = (index, ...values) => {
    if (index < 0 || index > length) 
      throw new RangeError("Please enter index within range of the list"); 
    if (index == 0) {
      values.reverse().forEach(value => prepend(value));
      return;
    }
    let prev, curr = head;
    for (let i = 0; i < index; i++) {
      prev = curr;
      curr = curr.nextNode;
    }
    values.forEach(value => {
      let temp = Node(value, curr);
      prev.nextNode = temp;

      prev = temp;
      curr = temp.nextNode;
      length++;
    });
  }

  let remove = (index) => {
    if (index < 0 || index > length) 
      throw new RangeError("Please enter index within range of the list"); 
    if (index == 0) {
      pop();
      return;
    }
    let temp = head;
    for (let i = 1; i < index; i++) {
      temp = temp.nextNode;
    }
    temp.nextNode = temp.nextNode.nextNode;
    length--;
  }

  return {
    append, 
    prepend, 
    size, 
    getHead, 
    getTail, 
    at, 
    pop, 
    contains,
    findIndex,
    toString,
    insertAt,
    remove,
  };
}

export default LinkedList;
