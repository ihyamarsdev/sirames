# Database Schema Documentation

## Overview
This database schema supports a comprehensive training program management system with multi-role workflow management, dynamic program creation, and complete audit trails.

## Core Tables

### Users & Authentication
- **user**: Extended user table with role-based access control
  - Roles: admin, sales, academic, implementation, finance
  - Supports future role expansion via enum
- **session**: User session management
- **account**: Authentication provider accounts
- **verification**: Email verification and password reset tokens

### Core Entities
- **training_program**: Dynamic training programs with duration, cost, and metadata
- **school**: Institution information with contact details
- **program_registration**: Central workflow entity tracking each school's program enrollment
- **student**: Student records linked to program registrations

### Workflow Management
- **schedule**: Academic scheduling with recurring event support
- **schedule_participant**: Student attendance tracking for scheduled events
- **implementation_task**: Task management for implementation specialists
- **document**: Financial document generation (certificates, receipts, invoices)

### Audit & Monitoring
- **audit_log**: Complete audit trail of all system changes
- **user_session_activity**: User activity tracking for security

## Workflow States

The system supports a linear workflow with the following states:
1. **sales_pending** → **sales_completed**: Sales data entry
2. **academic_pending** → **academic_completed**: Schedule creation
3. **implementation_pending** → **implementation_completed**: Task completion
4. **finance_pending** → **finance_completed**: Document generation

## Key Features

### Role-Based Access Control
- Each user role has specific permissions and UI access
- Dynamic role system allows future role expansion
- Role-aware middleware for API protection

### Dynamic Programs
- Training programs can be added/removed dynamically
- JSONB metadata allows flexible program customization
- Support for various program types and requirements

### Comprehensive Scheduling
- Drag-and-drop calendar support with recurring events
- Conflict detection and rescheduling capabilities
- Student attendance tracking

### Document Generation
- Server-side document generation in .doc format
- Template-based system for certificates, receipts, invoices
- Print tracking and file management

### Audit & Security
- Complete audit trail of all data changes
- User activity monitoring
- IP address and user agent tracking

## Schema Relationships

```
user (many) → (one) program_registration → (many) student
user (many) → (one) schedule → (many) schedule_participant
user (many) → (one) implementation_task
user (many) → (one) document

school (many) → (one) program_registration
training_program (many) → (one) program_registration
```

## Performance Optimizations

- Strategic indexes on foreign keys and frequently queried columns
- JSONB fields for flexible metadata storage
- Proper cascade relationships for data integrity

## Future Expansion

The schema is designed to support:
- Additional user roles via enum modification
- Custom workflow states
- Extended document types
- Advanced scheduling features
- Multi-tenant support (school groups)

## Migration Strategy

1. Run `npm run db:generate` to create migration files
2. Run `npm run db:migrate` to apply migrations
3. Run `npm run db:seed` to populate initial data
4. Use `npm run db:studio` for database management

## Security Considerations

- All sensitive operations are logged
- Role-based access prevents unauthorized data access
- Cascade deletes maintain data integrity
- IP tracking for security monitoring