const context = require.context('..', true, /\.(spec|test)\.(js|jsx)$/);
context.keys().forEach(context);
