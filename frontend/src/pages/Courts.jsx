import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { courtService } from '../services/api';
import { MapPin, Calendar } from 'lucide-react';

const Courts = () => {
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const response = await courtService.getAllCourts();
        setCourts(response.data);
      } catch (err) {
        setError('Erro ao carregar quadras');
        console.error('Erro ao carregar quadras:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando quadras...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Tentar Novamente
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quadras de Tênis</h1>
          <p className="text-gray-600">Escolha uma quadra para fazer seu agendamento</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courts.map((court) => (
            <Card key={court.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <span>{court.name}</span>
                </CardTitle>
                <CardDescription>
                  Tipo: {court.type}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Status:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      court.isAvailable 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {court.isAvailable ? 'Disponível' : 'Ocupada'}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      {court.type === 'Saibro' && 'Quadra de saibro - ideal para jogos mais lentos e com mais efeito.'}
                      {court.type === 'Rápida' && 'Quadra rápida - superfície que favorece jogos mais rápidos.'}
                      {court.type === 'Grama' && 'Quadra de grama - superfície tradicional e elegante.'}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2">
                    {court.isAvailable ? (
                      <Link to={`/book/${court.id}`} className="flex-1">
                        <Button className="w-full flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Agendar</span>
                        </Button>
                      </Link>
                    ) : (
                      <Button disabled className="w-full">
                        Indisponível
                      </Button>
                    )}
                    <Link to={`/court-schedule/${court.id}`}>
                      <Button variant="outline" size="sm">
                        Ver Agenda
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {courts.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma quadra encontrada</h3>
            <p className="text-gray-600">Não há quadras cadastradas no sistema no momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courts;

