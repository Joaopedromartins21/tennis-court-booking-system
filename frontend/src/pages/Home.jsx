import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../context/AuthContext';
import { courtService, bookingService } from '../services/api';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const Home = () => {
  const { user, isAuthenticated } = useAuth();
  const [courts, setCourts] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const courtsResponse = await courtService.getAllCourts();
        setCourts(courtsResponse.data);

        if (isAuthenticated && user?.userId) {
          const bookingsResponse = await bookingService.getUserBookings(user.userId);
          setRecentBookings(bookingsResponse.data.slice(0, 3)); // Últimos 3 agendamentos
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, user]);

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Sistema de Agendamento de Quadra de Tênis
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Reserve sua quadra de tênis de forma rápida e fácil
            </p>
            {!isAuthenticated ? (
              <div className="space-x-4">
                <Link to="/register">
                  <Button size="lg" variant="secondary">
                    Cadastre-se Agora
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-green-600">
                    Entrar
                  </Button>
                </Link>
              </div>
            ) : (
              <Link to="/courts">
                <Button size="lg" variant="secondary">
                  Ver Quadras Disponíveis
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isAuthenticated && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Bem-vindo, {user?.fullName || user?.username}!
            </h2>
            
            {recentBookings.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Seus Próximos Agendamentos</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recentBookings.map((booking) => (
                    <Card key={booking.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <MapPin className="h-4 w-4 text-green-600" />
                          <span className="font-medium">{booking.court?.name}</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {new Date(booking.startTime).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {new Date(booking.startTime).toLocaleTimeString('pt-BR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })} - {new Date(booking.endTime).toLocaleTimeString('pt-BR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        {booking.opponentUser && (
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              vs {booking.opponentUser.fullName || booking.opponentUser.username}
                            </span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="mt-4">
                  <Link to="/my-bookings">
                    <Button variant="outline">Ver Todos os Agendamentos</Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quadras Disponíveis */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Quadras Disponíveis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      court.isAvailable 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {court.isAvailable ? 'Disponível' : 'Ocupada'}
                    </span>
                    {isAuthenticated && court.isAvailable && (
                      <Link to={`/book/${court.id}`}>
                        <Button size="sm">Agendar</Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-6 w-6 text-green-600" />
                <span>Agendamento Fácil</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Reserve sua quadra em poucos cliques. Sistema simples e intuitivo.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-green-600" />
                <span>Encontre Oponentes</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Adicione oponentes aos seus agendamentos e organize partidas.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-6 w-6 text-green-600" />
                <span>Múltiplas Quadras</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Escolha entre diferentes tipos de quadra: saibro, rápida e grama.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;

