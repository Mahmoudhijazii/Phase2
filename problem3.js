class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}
//Creating the LinkedList Class

class LinkedList{
    constructor(){
        this.head = null;// since it will start with an empty list
    }
    // adding node at the end 
     addNode(value) {
        const newNode = new Node(value);// creating a new node
        if(!this.head){
            this.head = newNode;// if the list is empty , make a newNode the head
            return;
        }
        // otherwise, loop until the last node
        let current = this.head;
        while(current.next){
            current = current.next;// move forward
        }
        current.next = newNode;
    }



    // Remove the nodes yale > x
    removeNodes(x){
        let current = this.head;
        while(current && current.next){
            if(current.next.value > x){
                current.next = current.next.next;// if the first
            }
            else{
                current  = current.next;
            }
        }
        return this.head;
    }
    printList(){
        let current = this.head;
        let result = [];
        while(current){
            result.push(current.value);
            current = current.next;
        }
        console.log(result.join(" -> "));
    }
}

//Print List (helper);
const list = new LinkedList();
console.log("Original List");
list.addNode(5);
list.addNode(2);
list.addNode(8);
list.addNode(1);
list.addNode(7);
list.printList();
// list.removeNodes(5);

// console.log("After removing nodes>5: ");
// list.printList();



    





