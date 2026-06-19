export class HashMap {
    constructor(capacity = 16,loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.size = 0;
        this.buckets = Array.from({ length: this.capacity}, () => []);
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode
    }

    set(key, value) {
        const index = this.hash(key);
        const bs = this.buckets[index];
        const entry = bs.find(e => e[0] === key);

        if (entry) {
            entry[1] = value;
            return
        }

        bs.push([key, value]);
        this.size++;

        if ((this.size / this.capacity) > this.loadFactor) { this.resize(); }
    }

    resize() {
        this.capacity *= 2;
        const newBuckets = Array.from({ length: this.capacity}, () => []);
        this.buckets.forEach(bs => {
            bs.forEach(([key, value]) => {
                const index = this.hash(key);
                newBuckets[index].push([key, value]); 
            })
        })
        this.buckets = newBuckets;
    }

    get(key) {
        // create the index for the key
        // look for the bucket with the index
        // look into the bucket for the key
        // if its exist return the value
        // if not return null
        const index = this.hash(key);
        const bs = this.buckets[index];
        const entry = bs.find(e => e[0] === key);

        if (entry) {
            return entry[1]
        }
        return null
    }

    has(key) {
        const index = this.hash(key);
        const bs = this.buckets[index];
        const entry = bs.find(e => e[0] === key);

        if (entry) {
            return true;
        }

        return false;
    }

    remove(key) {
        const index = this.hash(key);
        const bs = this.buckets[index];
        const entry = bs.find(e => e[0] === key);
        const arrIndex = bs.indexOf(entry);
        bs.splice(arrIndex, 1);
    }

    length() {
    // create length variable
    // iterate through each buket
    // add each bucket length to length variable 
    // return length after iteration
    let lengthBs = 0;
    this.buckets.forEach(bs => {
        lengthBs = lengthBs + bs.length
    });

    return lengthBs
    }

    clear() {
        this.buckets.forEach(bs => {
            bs.splice(0);
        });
    }

    keys() {
        const arrKeys = [];
        this.buckets.forEach(bs => {
            bs.forEach(([key, value]) => {
                arrKeys.push(key);
            })
        })
        return arrKeys;
    }

    values() {
        const arrVal = [];
        this.buckets.forEach(bs => {
            bs.forEach(([key, value]) => {
                arrVal.push(value);
            })
        })
        return arrVal;
    }

    entries() {
        const arrEnt = [];
        this.buckets.forEach(bs => {
            bs.forEach(([key, value]) => {
                arrEnt.push([key, value]);
            })
        })
        return arrEnt;
    }
}