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

    insert(root, val) {
        if (root === null) return new Node(val);

        if (val < root.data) {
            root.left = this.insert(root.left, val);
        } else {
            root.right = this.insert(root.right, val);
        }

        return root;
    }

    deleteItem(root, val ) {
        if (root === null) return root;

        if (val < root.data) {
            root.left = this.deleteItem(root.left, val);
        } else if (val > root.data) {
            root.right = this.deleteItem(root.right, val);
        } else {
            if (root.left === null) {
                return root.right;
            } 
            if (root.right === null) {
                return root.left;
            } 

            const succ = getSuccessor(root);
            root.data = succ.data;
            root.right = this.deleteItem(root.right, succ.data)
        }
        return root;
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

    inOrderForEach(callback, root = this.root) {
        if (!callback) throw('Callback is required');

        if (root === null) return;
        this.inOrderForEach(callback, root.left);
        callback(root.data);
        this.inOrderForEach(callback, root.right);
    }

    preOrderForEach(callback, root = this.root) {
        if (!callback) throw('Callback is required');

        if (root === null) return;
        callback(root.data);
        this.preOrderForEach(callback, root.left);
        this.preOrderForEach(callback, root.right);
    }

    postOrderForEach(callback, root = this.root) {
        if (!callback) throw('Callback is required');

        if (root === null) return;
        this.postOrderForEach(callback, root.left);
        this.postOrderForEach(callback, root.right);
        callback(root.data);
    }

    height(val) {
        let current = this.root;
        let isExist = false;

        while (current !== null) {
            if (current.data === val) {
                isExist = true;
                break;
            }
            current = current.data < val ? current.right : current.left;
        }

        if (isExist === false) return undefined;

        return this.#getHeight(current);
    }

    #getHeight(node) {
        if (node === null) return -1;
        return 1 + Math.max(this.#getHeight(node.left), this.#getHeight(node.right));
    }

    depth(val) {
        let current = this.root;
        let count = 0;

        while (current !== null) {
            if (current.data === val) {
                return count;
            }
            current = current.data < val ? current.right : current.left;
            count++;
        }

        return undefined;
    }

    isBalance(node = this.root) {
        if (node === null) return true;

        const leftHeight = this.#getHeight(node.left);
        const rightHeight = this.#getHeight(node.right);

        if (Math.abs(leftHeight - rightHeight) > 1) return false;

        return this.isBalance(node.left) && this.isBalance(node.right)
    }

    rebalance() {
        const newArr = [];
        this.levelOrderForEach((val) => newArr.push(val));
        this.root = this.#buildTree(newArr, 0, newArr.length - 1);
    }
}

function getSuccessor(current) {
    current = current.right;
    while (current !== null && current.left !== null) {
        current = current.left;
    }
    return current;
}