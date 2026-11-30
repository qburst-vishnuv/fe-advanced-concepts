const watcherStack = [];

function getCurrentWatcher() {
    return watcherStack[watcherStack.length - 1];
};


export function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();

    function read() {
        const currentWatcher = getCurrentWatcher();
        if(currentWatcher) {
            subscribers.add(currentWatcher);
        }
        return value;
    }
}