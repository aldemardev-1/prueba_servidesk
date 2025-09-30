# 🌊 Diagrama de Entidades (Mermaid)

```mermaid
erDiagram
    USER ||--o{ TICKET : creates
    USER ||--o{ TICKET : assigned_to

    TICKET ||--o{ COMMENT : has
    TICKET }|--|| SLA_POLICY : applies
    TICKET }|--|| CATEGORY : belongs_to
    
    CATEGORY ||--o{ SLA_POLICY : has
    CATEGORY ||--o{ DYNAMIC_FIELD : uses

    USER {
        uuid id PK
        varchar firstName
        varchar lastName
        varchar email UK
        varchar password HASH
        enum role (AGENT, REQUESTER, MANAGER)
    }

    SLA_POLICY {
        uuid id PK
        varchar name
        int firstResponseTargetMinutes
        int resolutionTargetMinutes
    }

    CATEGORY {
        uuid id PK
        varchar name UK
        uuid slaPolicyId FK "Target SLA"
    }

    TICKET {
        uuid id PK
        varchar title
        text description
        jsonb dynamicFields
        uuid requesterId FK
        uuid assignedToId FK "Optional"
        uuid categoryId FK
        enum currentStatus
        enum priority
        timestamp createdAt
        timestamp firstResponseTargetAt "Calculated"
        timestamp resolutionTargetAt "Calculated"
    }
    
    COMMENT {
        uuid id PK
        uuid ticketId FK
        uuid userId FK
        text content
        enum type (PUBLIC, INTERNAL)
        timestamp createdAt
    }
    
    DYNAMIC_FIELD {
        uuid id PK
        uuid categoryId FK
        varchar name
        enum fieldType (TEXT, NUMBER, DATE, SELECT)
        boolean required
        jsonb options "For SELECT type"
    }