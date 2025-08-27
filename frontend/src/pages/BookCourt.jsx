import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { courtService, bookingService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loader2, MapPin, Calendar, Clock } from 'lucide-react';

const BookCourt = () => {
  const { courtId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [court, setCourt] = useState(null);
  const [formData, setFormData] = useState({
    startDate: '',
    startTime: '',
    endTime: '',
    opponentUserId: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchCourt = async () => {
      try {
        const response = await courtService.getCourtById(courtId);
        setCourt(response.data);
      } catch (err) {
        setError('Erro ao carregar informações da quadra');
        console.error('Erro ao carregar quadra:', err);
      } finally {
        setLoading(false);
      }
    };

    if (courtId) {
      fetchCourt();
    }
  }, [courtId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      // Combinar data e hora para criar DateTime
      const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
      const endDateTime = new Date(`${formData.startDate}T${formData.endTime}`);

      // Validar se a hora de fim é depois da hora de início
      if (endDateTime <= startDateTime) {
        setError('A hora de fim deve ser posterior à hora de início');
        return;
      }

      // Validar se o agendamento é para o futuro
      if (startDateTime <= new Date()) {
        setError('O agendamento deve ser para uma data e hora futuras');
        return;
      }

      const bookingData = {
        courtId: courtId,
        startTime: startDateTime.toISOString(),
        endTime: endDateTime.toISOString(),
        opponentUserId: formData.opponentUserId || null,
      };

      await bookingService.createBooking(bookingData);
      setSuccess('Agendamento realizado com sucesso! Redirecionando...');
      
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao criar agendamento');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!court) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">Quadra não encontrada</p>
          <Button onClick={() => navigate('/courts')} className="mt-4">
            Voltar para Quadras
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate('/courts')}
            className="mb-4"
          >
            ← Voltar para Quadras
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Agendar Quadra</h1>
          <p className="text-gray-600">Preencha os dados para fazer seu agendamento</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-green-600" />
              <span>{court.name}</span>
            </CardTitle>
            <CardDescription>
              Tipo: {court.type} • Status: {court.isAvailable ? 'Disponível' : 'Indisponível'}
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dados do Agendamento</CardTitle>
            <CardDescription>
              Preencha as informações para reservar a quadra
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
              
              <div className="space-y-2">
                <Label htmlFor="startDate">Data</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Hora de Início</Label>
                  <Input
                    id="startTime"
                    name="startTime"
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="endTime">Hora de Fim</Label>
                  <Input
                    id="endTime"
                    name="endTime"
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={handleChange}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="opponentUserId">ID do Oponente (Opcional)</Label>
                <Input
                  id="opponentUserId"
                  name="opponentUserId"
                  type="text"
                  value={formData.opponentUserId}
                  onChange={handleChange}
                  placeholder="Digite o ID do usuário oponente (opcional)"
                />
                <p className="text-sm text-gray-500">
                  Deixe em branco se você não tem um oponente específico
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Resumo do Agendamento</h4>
                <div className="space-y-1 text-sm text-blue-800">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>Quadra: {court.name} ({court.type})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Data: {formData.startDate ? new Date(formData.startDate).toLocaleDateString('pt-BR') : 'Não selecionada'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>Horário: {formData.startTime || '--:--'} às {formData.endTime || '--:--'}</span>
                  </div>
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={submitting || !court.isAvailable}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Agendando...
                  </>
                ) : (
                  'Confirmar Agendamento'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookCourt;

