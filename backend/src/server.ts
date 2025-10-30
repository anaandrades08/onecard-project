import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Carrega variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Rotas de saúde da API
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'OneCard API está funcionando!',
    timestamp: new Date().toISOString()
  });
});

// Rota de autenticação (exemplo)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Simulação de autenticação
  if (email === 'admin@onecard.com' && password === '123456') {
    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      user: {
        id: 1,
        name: 'Administrador OneCard',
        email: 'admin@onecard.com'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Credenciais inválidas'
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor OneCard rodando na porta ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});