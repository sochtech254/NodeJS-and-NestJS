import events from 'node:events';

export default class User extends events.EventEmitter {
    constructor() {
        super();
    }
}