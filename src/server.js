const createApp = require('./app');

const port = process.env.PORT || 3000;
createApp().listen(port, () => console.log(`Cart API running on port ${port}`));
