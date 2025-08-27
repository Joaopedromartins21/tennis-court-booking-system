import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { authService } from '../services/api';
import { Loader2 } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    fullName: '',
    phoneNumber: '',
    racketBrand: '',
    racketModel: '',
    racketWeightGrams: '',
    racketHeadSizeSqIn: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const submitData = {
        ...formData,
        racketWeightGrams: formData.racketWeightGrams ? parseInt(formData.racketWeightGrams) : null,
        racketHeadSizeSqIn: formData.racketHeadSizeSqIn ? parseInt(formData.racketHeadSizeSqIn) : null,
      };

      await authService.register(submitData);
      setSuccess('Usuário cadastrado com sucesso! Redirecionando para login...');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao cadastrar usuário');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Cadastrar</CardTitle>
          <CardDescription className="text-center">
            Crie sua conta para agendar quadras de tênis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {success && (
              <Alert>
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Nome Completo</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Digite seu nome completo"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="username">Usuário</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Digite seu usuário"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Digite seu email"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Telefone</Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Digite seu telefone"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Digite sua senha"
              />
            </div>
            
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">Informações da Raquete (Opcional)</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="racketBrand">Marca da Raquete</Label>
                  <Input
                    id="racketBrand"
                    name="racketBrand"
                    type="text"
                    value={formData.racketBrand}
                    onChange={handleChange}
                    placeholder="Ex: Wilson, Head, Babolat"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="racketModel">Modelo da Raquete</Label>
                  <Input
                    id="racketModel"
                    name="racketModel"
                    type="text"
                    value={formData.racketModel}
                    onChange={handleChange}
                    placeholder="Ex: Pro Staff, Speed, Pure Drive"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="racketWeightGrams">Peso (gramas)</Label>
                  <Input
                    id="racketWeightGrams"
                    name="racketWeightGrams"
                    type="number"
                    value={formData.racketWeightGrams}
                    onChange={handleChange}
                    placeholder="Ex: 300"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="racketHeadSizeSqIn">Tamanho da Cabeça (pol²)</Label>
                  <Input
                    id="racketHeadSizeSqIn"
                    name="racketHeadSizeSqIn"
                    type="number"
                    value={formData.racketHeadSizeSqIn}
                    onChange={handleChange}
                    placeholder="Ex: 100"
                  />
                </div>
              </div>
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Cadastrando...
                </>
              ) : (
                'Cadastrar'
              )}
            </Button>
          </form>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Já tem uma conta?{' '}
              <Link to="/login" className="text-blue-600 hover:underline">
                Entre aqui
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

