import { DataSource } from 'typeorm';
import { Category } from '../../entities/category.entity';
import { SLAPolicy } from '../../entities/sla-policy.entity';
import { CategoryField, FieldType } from '../../entities/category-field.entity';
import { User, UserRole } from '../../entities/user.entity';

const TEST_PASSWORD = 'password123';

const MOCK_REQUESTER_ID = '00000000-0000-0000-0000-000000000001';
const MOCK_MANAGER_ID = '00000000-0000-0000-0000-000000000002';

export async function runInitialSeed(dataSource: DataSource) {
  console.log('--- Iniciando Seeder de Datos Iniciales ---');

  const categoryRepository = dataSource.getRepository(Category);
  const slaRepository = dataSource.getRepository(SLAPolicy);
  const fieldRepository = dataSource.getRepository(CategoryField);
  const userRepository = dataSource.getRepository(User);

  const existingRequester = await userRepository.findOneBy({
    id: MOCK_REQUESTER_ID,
  });
  if (!existingRequester) {
    await userRepository.save({
      id: MOCK_REQUESTER_ID,
      email: 'requester@prueba.com',
      firstName: 'Juan',
      lastName: 'Pérez',
      role: UserRole.REQUESTER,
      password: TEST_PASSWORD,
    });
    console.log('Usuario Requester Creado.');
  }

  const existingManager = await userRepository.findOneBy({
    id: MOCK_MANAGER_ID,
  });
  if (!existingManager) {
    await userRepository.save({
      id: MOCK_MANAGER_ID,
      email: 'manager@prueba.com',
      firstName: 'Andrea',
      lastName: 'García',
      role: UserRole.MANAGER,
      password: TEST_PASSWORD,
    });
    console.log('Usuario Manager Creado.');
  }

  const policyBug = slaRepository.create({
    name: 'SLA - Bug Crítico/Alto',
    firstResponseTargetMinutes: 60,
    resolutionTargetMinutes: 240,
  });
  await slaRepository.save(policyBug);
  console.log('SLA Bug Creado.');

  const policyFeature = slaRepository.create({
    name: 'SLA - Solicitud de Feature',
    firstResponseTargetMinutes: 480,
    resolutionTargetMinutes: 2400,
  });
  await slaRepository.save(policyFeature);
  console.log('SLA Feature Creado.');

  const catBug = categoryRepository.create({
    name: 'Reporte de Bug',
    description: 'Problemas o errores de funcionamiento en la aplicación.',
    slaPolicy: policyBug,
  });
  await categoryRepository.save(catBug);
  console.log('Categoría Bug Creada.');

  const catFeature = categoryRepository.create({
    name: 'Solicitud de Nueva Funcionalidad',
    description: 'Ideas o peticiones de mejoras y nuevas características.',
    slaPolicy: policyFeature,
  });
  await categoryRepository.save(catFeature);
  console.log('Categoría Feature Creada.');

  await fieldRepository.save([
    fieldRepository.create({
      category: catBug,
      name: 'browserType',
      label: 'Tipo de Navegador',
      type: FieldType.SELECT,
      isRequired: true,
      metadata: { options: ['Chrome', 'Firefox', 'Safari', 'Edge'] },
    }),
    fieldRepository.create({
      category: catBug,
      name: 'stepsToReproduce',
      label: 'Pasos para Reproducir',
      type: FieldType.TEXTAREA,
      isRequired: true,
    }),
    fieldRepository.create({
      category: catBug,
      name: 'severityLevel',
      label: 'Nivel de Severidad (1-5)',
      type: FieldType.NUMBER,
      isRequired: false,
    }),
  ]);
  console.log('Campos de Bug Creados.');

  await fieldRepository.save([
    fieldRepository.create({
      category: catFeature,
      name: 'businessImpact',
      label: 'Impacto de Negocio Estimado',
      type: FieldType.TEXTAREA,
      isRequired: true,
    }),
    fieldRepository.create({
      category: catFeature,
      name: 'targetDate',
      label: 'Fecha Sugerida de Implementación',
      type: FieldType.DATE,
      isRequired: false,
    }),
  ]);
  console.log('Campos de Feature Creados.');
  console.log('--- Seeder Completado Exitosamente ---');
}
