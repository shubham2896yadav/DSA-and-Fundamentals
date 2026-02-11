class TaskScheduler {
    constructor() {
        this.tasks = new Map();
        this.taskId = 0;
    }

    schedule(taskFn, intervalSeconds) {
        const id = ++this.taskId;
        let isCancelled = false;

        const run = async () => {
            if (isCancelled) return;

            const start = Date.now();
            await taskFn();
            const elapsed = Date.now() - start;

            const delay = Math.max(0, intervalSeconds * 1000 - elapsed);
            this.tasks.set(
                id,
                setTimeout(run, delay)
            );
        };

        run();

        return {
            cancel: () => {
                isCancelled = true;
                clearTimeout(this.tasks.get(id));
                this.tasks.delete(id);
            }
        };
    }
}
