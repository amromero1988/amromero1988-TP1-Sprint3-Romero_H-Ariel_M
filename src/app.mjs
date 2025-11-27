import express from 'express'; 
import { connectDB } from './config/dbConfig.mjs'; 
import superHeroRoutes from './routes/superHeroRoutes.mjs';
import { renderHomePage } from './renderHomePage/renderHomePage.mjs';


const app = express(); 
const PORT = process.env.PORT || 3000; 


// ------------------------------------------------------
// Ruta de inicio
// ------------------------------------------------------
app.get('/', (req, res) => {
  res.send(renderHomePage());
});

// ---------------------------------------------------
// Configuración para respuestas JSON con indentación
 app.set('json spaces', 2);
// -------------------------------------------


// Middleware para parsear JSON 
app.use(express.json()); 

// Conexión a MongoDB 
connectDB(); 

// Configuración de rutas 
app.use('/api', superHeroRoutes); 

// Manejo de errores para rutas no encontradas 
app.use((req, res) => { 
    
    console.log('request; ',req.url); //devuelve la ruta que se intento acceder
    res.status(404).send({ mensaje: "Ruta no encontrada" });

}); 
 
// Iniciar el servidor 
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`); 

}); 
