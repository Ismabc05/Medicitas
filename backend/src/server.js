const config = require('./config/config');
const app = require('./app');

app.listen(config.port, () => {
    console.log(`Servidor ejecutándose en el puerto ${config.port}`);
    console.log(`Entorno: ${config.environment}`);
});