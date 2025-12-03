src/
├── core/                   # Coisas globais (Filters, Interceptors, Abstract Classes)
├── infra/                  # Conexões de infra (Prisma, RabbitMQ, EnvConfig)
├── modules/
│   └── users/
│       ├── domain/         # O Coração (Entidades puras, Interfaces de Repositório)
│       │   ├── entities/
│       │   └── repositories/
│       ├── application/    # Regras de Negócio (UseCases)
│       │   ├── use-cases/
│       │   └── dtos/
│       ├── infra/          # Implementações (Prisma, Mappers)
│       │   └── persistence/
│       └── presentation/   # Pontos de entrada (Controllers, Resolvers)
│           └── http/
└── app.module.ts