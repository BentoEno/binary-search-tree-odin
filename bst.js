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

    includes(val) {
        let current = this.root;

        while (current !== null) {
            if (current.data === val) return true;
            current = current.data < val ? current.right : current.left;
        }
        return false;
    }

    insert(val) {
        
    }

    deleteItem(val) {
        
    }

    levelOrderForEach(callback) {
        if (!callback || typeof callback !== 'function') throw('Callback is required');

        const queue = [];
        queue.push(this.root);

        let current;

        while (queue.length > 0) {
            current = queue[0];
            callback(current.data);

            if (current.left !== null) queue.push(current.left);
            if (current.right !== null) queue.push(current.right);

            queue.shift();
        }
    }

    inOrderForEach(callback) {
        if (!callback) throw('Callback is required');

    }

    preOrderForEach(callback) {
        if (!callback) throw('Callback is required');

    }

    postOrderForEach(callback) {
        if (!callback) throw('Callback is required');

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