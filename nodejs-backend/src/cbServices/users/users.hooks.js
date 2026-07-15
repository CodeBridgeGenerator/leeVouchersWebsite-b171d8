// src/services/users/users.hooks.js
const { authenticate } = require('@feathersjs/authentication').hooks;
const { hashPassword, protect } =
    require('@feathersjs/authentication-local').hooks;
const { iff, isProvider } = require('feathers-hooks-common');

module.exports = {
    before: {
        all: [],
        find: [
            // Public endpoint for signup to check if user exists
            async (context) => {
                // If querying by email, allow public access (for signup)
                if (context.params.query && context.params.query.email) {
                    context.params.query = {
                        ...context.params.query,
                        $select: [
                            '_id',
                            'email',
                            'failedLoginAttempts',
                            'accountLockedUntil'
                        ]
                    };
                    return context;
                }
                // Otherwise require authentication
                if (!context.params.authentication) {
                    throw new Error('Not authenticated');
                }
                await authenticate('jwt')(context);
            }
        ],
        get: [authenticate('jwt')],
        create: [hashPassword('password')], // Public for signup
        update: [authenticate('jwt'), hashPassword('password')],
        patch: [
            iff(
                isProvider('external'),
                authenticate('jwt'),
                async (context) => {
                    // Allow updating failed attempts without requiring password
                    if (
                        context.data.failedLoginAttempts !== undefined ||
                        context.data.accountLockedUntil !== undefined
                    ) {
                        delete context.params.provider;
                        return context;
                    }
                    // Otherwise require password hashing
                    return hashPassword('password')(context);
                }
            )
        ],
        remove: [authenticate('jwt')]
    },

    after: {
        all: [protect('password')],
        find: [],
        get: [],
        create: [],
        update: [],
        patch: [],
        remove: []
    },

    error: {
        all: [],
        find: [],
        get: [],
        create: [],
        update: [],
        patch: [],
        remove: []
    }
};
