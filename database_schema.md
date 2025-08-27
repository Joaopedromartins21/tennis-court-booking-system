## Esquema do Banco de Dados

### Entidade: User
- `id` (PK, UUID)
- `username` (String, Unique)
- `password` (String)
- `email` (String, Unique)
- `full_name` (String)
- `phone_number` (String)

### Entidade: Racket
- `id` (PK, UUID)
- `user_id` (FK to User.id)
- `brand` (String)
- `model` (String)
- `weight_grams` (Integer)
- `head_size_sq_in` (Integer)

### Entidade: Court
- `id` (PK, UUID)
- `name` (String, Unique, e.g., 'Quadra 1', 'Quadra Central')
- `type` (String, e.g., 'Saibro', 'Rápida', 'Grama')
- `is_available` (Boolean)

### Entidade: Booking
- `id` (PK, UUID)
- `court_id` (FK to Court.id)
- `user_id` (FK to User.id - agendador)
- `opponent_user_id` (FK to User.id - oponente, pode ser nulo)
- `start_time` (DateTime)
- `end_time` (DateTime)
- `status` (String, e.g., 'CONFIRMED', 'CANCELLED')
ED')
'))

