class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}
export class Tree {
    constructor(arr) {
        this.root = this.#buildTree(arr, 0, arr.length - 1);
    }

    #buildTree(arr, start, end) {
        if (start > end) return null;
        let mid = Math.floor((start + end) / 2);
        let root = new Node(arr[mid]);

        root.left = this.#buildTree(arr, start, mid - 1);
        root.right = this.#buildTree(arr, mid + 1, end);

        return root;
    }

    include(val) {
        while (condition) {
            
        }
    }

    insert(val) {
        
    }

    deleteItem(val) {
        
    }

    levelOrderForEach(callback) {

    }

    inOrderForEach(callback) {

    }

    preOrderForEach(callback) {

    }

    postOrderForEach(callback) {

    }

    height(val) {

    }

    depth(val) {

    }

    isBalance() {

    }

    rebalance() {

    }
}