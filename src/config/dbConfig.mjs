// --------------------------------------------------
// Configuración de la Conexión a MongoDB
// ---------------------------------------------------
import mongoose from 'mongoose'; 
export async function connectDB() { 
try { 
    await mongoose.connect('mongodb+srv://maximo02_db_user:MlSI1o6uqkuM9vzc@cluster0.ccmldui.mongodb.net/'); 
    console.log('Conexión exitosa a MongoDB'); 
} catch (error) { 
console.error('Error al conectar a MongoDB:', error); 
process.exit(1); 
} 
} 
