import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../users/user.entity';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const authService = app.get(AuthService);

  try {
    const adminUser = await authService.signUp({
      email: 'admin@admin.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
    });

    console.log('Admin user created successfully:', adminUser);
  } catch (error) {
    console.error('Failed to create admin user:', error.message);
  } finally {
    await app.close();
  }
}

bootstrap(); 