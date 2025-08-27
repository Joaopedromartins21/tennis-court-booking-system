# Sistema de Agendamento de Quadra de Tênis

Um sistema completo para agendamento de quadras de tênis com cadastro de usuários e registro de raquetes.

## Funcionalidades

- **Cadastro de Usuários**: Registro completo com informações pessoais e dados da raquete
- **Autenticação**: Sistema de login seguro com JWT
- **Gestão de Quadras**: Visualização de quadras disponíveis com diferentes tipos (Saibro, Rápida, Grama)
- **Agendamento**: Sistema de reserva de quadras com seleção de oponentes
- **Histórico**: Visualização de agendamentos passados e futuros

## Tecnologias Utilizadas

### Backend
- **Java 11+**
- **Spring Boot 2.7.18**
- **Spring Security** (Autenticação JWT)
- **Spring Data JPA** (Persistência)
- **H2 Database** (Desenvolvimento)
- **Maven** (Gerenciamento de dependências)

### Frontend
- **React 18**
- **Vite** (Build tool)
- **Tailwind CSS** (Estilização)
- **Axios** (Requisições HTTP)
- **React Router** (Navegação)
- **Lucide React** (Ícones)

## Estrutura do Projeto

```
tennis-court-booking-system/
├── backend/
│   └── tennis-court-booking-api/
│       ├── src/main/java/com/tenniscourtbooking/
│       │   ├── config/          # Configurações (CORS, Security)
│       │   ├── controller/      # Controllers REST
│       │   ├── dto/            # Data Transfer Objects
│       │   ├── model/          # Entidades JPA
│       │   ├── repository/     # Repositórios
│       │   ├── security/       # Utilitários de segurança
│       │   └── service/        # Serviços de negócio
│       └── src/main/resources/
│           ├── application.properties
│           └── data.sql        # Dados iniciais
├── frontend/
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   ├── context/           # Context API
│   │   ├── pages/             # Páginas da aplicação
│   │   └── services/          # Serviços de API
│   └── public/
└── docs/                      # Documentação do projeto
```

## Como Executar

### Pré-requisitos
- Java 11 ou superior
- Node.js 16 ou superior
- Maven 3.6 ou superior

### Backend

1. Navegue até o diretório do backend:
```bash
cd backend/tennis-court-booking-api
```

2. Execute a aplicação:
```bash
mvn spring-boot:run
```

A API estará disponível em `http://localhost:8080`

### Frontend

1. Navegue até o diretório do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
# ou
pnpm install
```

3. Execute a aplicação:
```bash
npm run dev
# ou
pnpm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## API Endpoints

### Autenticação
- `POST /api/auth/register` - Cadastro de usuário
- `POST /api/auth/login` - Login

### Quadras
- `GET /api/courts` - Listar todas as quadras
- `GET /api/courts/{id}` - Obter quadra por ID

### Agendamentos
- `POST /api/bookings` - Criar agendamento
- `GET /api/bookings/user/{userId}` - Listar agendamentos do usuário
- `DELETE /api/bookings/{id}` - Cancelar agendamento

## Modelo de Dados

### Usuário
- ID, Nome Completo, Username, Email, Telefone, Senha

### Raquete
- ID, Marca, Modelo, Peso, Tamanho da Cabeça, Usuário

### Quadra
- ID, Nome, Tipo, Disponibilidade

### Agendamento
- ID, Usuário, Quadra, Oponente, Data/Hora Início, Data/Hora Fim, Status

## Funcionalidades Implementadas

✅ Cadastro de usuários com informações da raquete  
✅ Sistema de autenticação JWT  
✅ Listagem de quadras disponíveis  
✅ Agendamento de quadras  
✅ Seleção de oponentes  
✅ Visualização de agendamentos  
✅ Interface responsiva  
✅ Validação de formulários  
✅ Tratamento de erros  

## Próximas Funcionalidades

- [ ] Sistema de notificações
- [ ] Calendário visual para agendamentos
- [ ] Avaliação de partidas
- [ ] Ranking de jogadores
- [ ] Integração com pagamentos
- [ ] App mobile

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## Autor

Desenvolvido por João Pedro Aguiar Martins

---

**Sistema de Agendamento de Quadra de Tênis** - Uma solução completa para gestão de reservas esportivas.

