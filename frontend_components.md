## Componentes do Frontend (React)

### Páginas/Rotas Principais:
- `/`: Página inicial/Dashboard com visão geral dos agendamentos e quadras disponíveis.
- `/login`: Página de login de usuário.
- `/register`: Página de registro de novo usuário.
- `/profile`: Página de perfil do usuário para visualizar e editar informações, incluindo raquetes.
- `/courts`: Página para visualizar todas as quadras e seus status.
- `/book/:courtId`: Página para agendar uma quadra específica.
- `/my-bookings`: Página para visualizar os agendamentos do usuário.

### Componentes Reutilizáveis:
- **Header/Navbar**: Navegação principal, links para login/registro/perfil, etc.
- **Formulário de Login**: Campos para email/username e senha.
- **Formulário de Registro**: Campos para nome completo, email, username, senha, telefone, e dados da raquete (marca, modelo, peso, tamanho da cabeça).
- **Lista de Quadras**: Exibe o nome, tipo e status de disponibilidade de cada quadra.
- **Calendário/Seletor de Horário**: Para selecionar a data e hora do agendamento.
- **Detalhes do Agendamento**: Exibe informações de um agendamento (quadra, data/hora, oponente).
- **Formulário de Raquete**: Para adicionar/editar informações da raquete no perfil do usuário.
- **Card de Usuário/Perfil**: Exibe informações do usuário e suas raquetes.

### Interações:
- **Registro**: Usuário preenche o formulário, dados são enviados para `/api/auth/register`.
- **Login**: Usuário preenche o formulário, dados são enviados para `/api/auth/login`, token JWT é armazenado (e.g., em `localStorage`).
- **Visualização de Quadras**: Ao carregar a página `/courts`, faz-se uma requisição GET para `/api/courts`.
- **Agendamento**: Usuário seleciona quadra, data e hora, e opcionalmente um oponente. Dados são enviados para `/api/bookings`.
- **Visualização de Meus Agendamentos**: Ao carregar `/my-bookings`, faz-se uma requisição GET para `/api/bookings/user/{userId}` (usando o ID do usuário logado).
- **Gerenciamento de Perfil/Raquetes**: Requisições GET/PUT/POST/DELETE para `/api/users/{userId}` e `/api/users/{userId}/rackets`.

