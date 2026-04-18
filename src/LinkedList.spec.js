// import LinkedList from './LinkedListFactory';
import LinkedList from './LinkedListClass';

describe('empty list tests', () => {
  let list = LinkedList();
  test('empty list is undefined', () => {
    expect(list.getHead()).toBe(undefined);
  });

  test('empty list is undefined', () => {
    expect(list.getTail()).toBe(undefined);
  });

  test('length of empty list is 0', () => {
    expect(list.size()).toBe(0);
  });

  test('removing head', () => {
    expect(list.pop()).toEqual(undefined);
  });

  test('does it contains cat (No)', () => {
    expect(list.contains("cat")).toBe(false);
  });

  test('empty string is null node', () => {
    expect(list.toString()).toBe("null");
  });

  test('range check on insertAt()', () => {
    expect(() => list.insertAt(100, 11)).toThrow("Please enter index within range of the list");
  });
  
  test('range check on remove()', () => {
    expect(() => list.remove(100)).toThrow("Please enter index within range of the list");
  });
});


describe('populating the list', () => {
  let list = LinkedList();
  test('append one item', () => {
    list.append("dog");
    expect(list.getHead()).toEqual({
      value: 'dog',
      nextNode: null
    });
  });

  test('representing one node as a string', () => {
    expect(list.toString()).toBe("( dog ) -> null");
  });

  test('append another item', () => {
    list.append("cat");
    expect(list.getHead()).toEqual({
      value: 'dog',
      nextNode: {
        value: "cat",
        nextNode: null
      }
    });
  });

  test('representing two node as a string', () => {
    expect(list.toString()).toBe("( dog ) -> ( cat ) -> null");
  });

  test('prepend one item', () => {
    list.prepend("parrot");
    expect(list.getHead()).toEqual({
      value: 'parrot',
      nextNode: {
        value: 'dog',
        nextNode: {
          value: 'cat',
          nextNode: null
        }
      }
    });
  });

  test('append and prepend a few more items', () => {
    list.append("hamster");
    list.append("snake");
    list.prepend("turtle");

    expect(list.getHead()).toEqual({
      value: 'turtle',
      nextNode: {
        value: 'parrot',
        nextNode: {
          value: 'dog',
          nextNode: {
            value: 'cat',
            nextNode: {
              value: 'hamster',
              nextNode: {
                value: 'snake',
                nextNode: null
              }
            }
          }
        }
      }
    });
  });
});


describe('testing getters', () => {
  let list = LinkedList();
  test('getting size', () => {
    list.append("dog");
    list.append("cat");
    list.append("parrot");
    list.append("hamster");
    list.append("snake");
    list.append("turtle");

    expect(list.size()).toBe(6);
  });

  test('getting head', () => {
    expect(list.getHead()).toEqual({
      value: 'dog',
      nextNode: {
        value: 'cat',
        nextNode: {
          value: 'parrot',
          nextNode: {
            value: 'hamster',
            nextNode: {
              value: 'snake',
              nextNode: {
                value: 'turtle',
                nextNode: null
              }
            }
          }
        }
      }
    });
  });

  test('getting tail', () => {
    expect(list.getTail()).toEqual({
      value: 'turtle',
      nextNode: null
    });
  });

  test('getting value at first index', () => {
    expect(list.at(0)).toEqual("dog");
  });
  test('getting value at first index', () => {
    expect(list.at(1)).toEqual("cat");
  });
  test('getting value at first index', () => {
    expect(list.at(5)).toEqual("turtle");
  });
  test('getting value at negative index', () => {
    expect(list.at(-1)).toEqual(undefined);
  });
  test('getting value at index greater then the list', () => {
    expect(list.at(6)).toEqual(undefined);
  });

  test('does it contains cat (Yes)', () => {
    expect(list.contains("cat")).toBe(true);
  });
  test('does it contains rabbit (No)', () => {
    expect(list.contains("rabbit")).toBe(false);
  });

  test('find index of dog', () => {
    expect(list.findIndex("dog")).toBe(0);
  });
  test('find index of cat', () => {
    expect(list.findIndex("cat")).toBe(1);
  });
  test('find index of turtle', () => {
    expect(list.findIndex("turtle")).toBe(5);
  });
  test('find index of rabbit', () => {
    expect(list.findIndex("rabbit")).toBe(-1);
  });

  test('representing entire list as a string', () => {
    expect(list.toString()).toBe(
      "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null"
    );
  });
});

describe('removing elements', () => {
  let list = LinkedList();
  test('removing head', () => {
    list.append("dog");
    list.append("cat");

    expect(list.pop()).toEqual("dog");
  });

  test('size of list is changed', () => {
    expect(list.size()).toEqual(1);
  });

  test('removing head again', () => {
    expect(list.pop()).toEqual("cat");
  });

  test('removing head after list is empty', () => {
    expect(list.pop()).toEqual(undefined);
  });

  test('head is undefined after removing all items', () => {
    expect(list.getHead()).toEqual(undefined);
  });

  test('tail is undefined after removing all items', () => {
    expect(list.getTail()).toEqual(undefined);
  });

  test('list size is now zero', () => {
    expect(list.size()).toEqual(0);
  });

  test('does it contains cat (No)', () => {
    expect(list.contains("cat")).toBe(false);
  });
});


describe('extra credits', () => {
  let list = LinkedList();
  test('inserting values with insertAt()', () => {
    list.append(1);
    list.append(2);
    list.append(3);
    
    list.insertAt(1, 10, 11)
    expect(list.getHead()).toEqual({
      value: 1,
      nextNode: {
        value: 10,
        nextNode: {
          value: 11,
          nextNode: {
            value: 2,
            nextNode: {
              value: 3,
              nextNode: null
            }
          }
        }
      }
    });
  });

  test('remove first node with remove()', () => {
    list.remove(0);
    expect(list.getHead()).toEqual({
      value: 10,
      nextNode: {
        value: 11,
        nextNode: {
          value: 2,
          nextNode: {
            value: 3,
            nextNode: null
          }
        }
      }
    });
  });
  test('remove a node with remove() anywhere in the list', () => {
    list.remove(1);
    expect(list.getHead()).toEqual({
      value: 10,
      nextNode: {
        value: 2,
        nextNode: {
          value: 3,
          nextNode: null
        }
      }
    });
  });
  test('remove last node with remove()', () => {
    list.remove(2);
    expect(list.getHead()).toEqual({
      value: 10,
      nextNode: {
        value: 2,
        nextNode: null
      }
    });
  });

  test('inserting values with insertAt() at the beginning', () => {
    list.insertAt(0, 1, 11);
    expect(list.getHead()).toEqual({
      value: 1,
      nextNode: {
        value: 11,
        nextNode: {
          value: 10,
          nextNode: {
            value: 2,
            nextNode: null
          }
        }
      }
    });
  });
  test('inserting values with insertAt() at the end', () => {
    list.insertAt(4, 3, 4);
    expect(list.getHead()).toEqual({
      value: 1,
      nextNode: {
        value: 11,
        nextNode: {
          value: 10,
          nextNode: {
            value: 2,
            nextNode: {
              value: 3,
              nextNode: {
                value: 4,
                nextNode: null
              }
            }
          }
        }
      }
    });
  });
});
