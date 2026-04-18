// Challenge: Implement reverse() method

class Node{
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

class LinkedList{
    constructor() {
        this.head = undefined;
        this.tail = undefined;
        this.length = 0;
    }

    append(value) {
        if (!this.head) {
            this.head = this.tail = new Node(value);
        } else {
            this.tail.nextNode = new Node(value);
            this.tail = this.tail.nextNode;
        }
        this.length++;
    }

    prepend(value) {
        this.head = new Node(value, this.head);
        this.length++;
    }

    size() {return this.length;}
    getHead() {return this.head;}
    getTail() {return this.tail;}

    at(index) {
        if (index >=0 && index < this.length) {
            let temp = this.head;
            while(temp.nextNode != null && index > 0) {
                temp = temp.nextNode;
                index--;
            }
            return temp.value;
        } return;
    }

    pop() {
        if (!this.head) {
            this.head = undefined;
            this.tail = undefined;
            return undefined;
        }
        let value = this.head.value;
        this.head = this.head.nextNode;
        this.length--;
        return value;
    }

    contains(value) {
        if (!this.head) return false;
        for (let i = 0, temp = this.head; i < this.length; i++) {
            if(temp.value == value) return true;
            temp = temp.nextNode;
        } return false;
    }

    findIndex(value) {
        if (!this.head) return -1;
        for (let i = 0, temp = this.head; i < this.length; i++) {
            if (temp.value == value) return i;
            temp = temp.nextNode;
        } return -1;
    }

    toString() {
        let str = "";
        for (let i = 0, temp = this.head; i < this.length; i++) {
            str = str + `( ${temp.value} ) -> `;
            temp = temp.nextNode;
        }
        return str + "null";
    }

    insertAt(index, ...values) {
        if (index < 0 || index > this.length) 
            throw new RangeError("Please enter index within range of the list"); 
        if (index == 0) {
            values.reverse().forEach(value => this.prepend(value));
            return;
        }
        let prev, curr = this.head;
        for (let i = 0; i < index; i++) {
            prev = curr;
            curr = curr.nextNode;
        }
        values.forEach(value => {
            let temp = new Node(value, curr);
            prev.nextNode = temp;

            prev = temp;
            curr = temp.nextNode;
            this.length++;
        });
    }

    remove(index) {
        if (index < 0 || index > this.length) 
            throw new RangeError("Please enter index within range of the list"); 
        if (index == 0) {
            this.pop();
            return;
        }
        let temp = this.head;
        for (let i = 1; i < index; i++) {
            temp = temp.nextNode;
        }
        temp.nextNode = temp.nextNode.nextNode;
        this.length--;
    }
}


export default LinkedList;
