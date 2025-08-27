## Endpoints da API (Backend)

### Autenticação
- `POST /api/auth/register`: Registrar um novo usuário.
- `POST /api/auth/login`: Autenticar um usuário e retornar um token JWT.

### Usuários
- `GET /api/users/{id}`: Obter detalhes de um usuário por ID.
- `PUT /api/users/{id}`: Atualizar detalhes de um usuário.
- `DELETE /api/users/{id}`: Deletar um usuário.

### Raquetes
- `POST /api/users/{userId}/rackets`: Adicionar uma raquete para um usuário.
- `GET /api/users/{userId}/rackets`: Obter todas as raquetes de um usuário.
- `GET /api/rackets/{id}`: Obter detalhes de uma raquete por ID.
- `PUT /api/rackets/{id}`: Atualizar detalhes de uma raquete.
- `DELETE /api/rackets/{id}`: Deletar uma raquete.

### Quadras
- `POST /api/courts`: Criar uma nova quadra (Admin).
- `GET /api/courts`: Obter todas as quadras.
- `GET /api/courts/{id}`: Obter detalhes de uma quadra por ID.
- `PUT /api/courts/{id}`: Atualizar detalhes de uma quadra (Admin).
- `DELETE /api/courts/{id}`: Deletar uma quadra (Admin).

### Agendamentos
- `POST /api/bookings`: Criar um novo agendamento.
- `GET /api/bookings/user/{userId}`: Obter agendamentos de um usuário.
- `GET /api/bookings/court/{courtId}`: Obter agendamentos de uma quadra.
- `GET /api/bookings/{id}`: Obter detalhes de um agendamento por ID.
- `PUT /api/bookings/{id}`: Atualizar detalhes de um agendamento (e.g., adicionar oponente).
- `DELETE /api/bookings/{id}`: Cancelar um agendamento.

