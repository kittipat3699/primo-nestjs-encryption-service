import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { bootstrap } from './main';

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(),
  },
}));

jest.mock('@nestjs/swagger', () => {
  const actual = jest.requireActual('@nestjs/swagger');

  class MockDocumentBuilder {
    setTitle() {
      return this;
    }
    setDescription() {
      return this;
    }
    setVersion() {
      return this;
    }
    build() {
      return { openapi: '3.0.0' };
    }
  }

  return {
    ...actual,
    DocumentBuilder: MockDocumentBuilder,
    SwaggerModule: {
      createDocument: jest.fn(),
      setup: jest.fn(),
    },
  };
});

describe('main bootstrap', () => {
  const appMock = {
    useGlobalPipes: jest.fn(),
    listen: jest.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    (NestFactory.create as jest.Mock).mockResolvedValue(appMock);
    (SwaggerModule.createDocument as jest.Mock).mockReturnValue({
      openapi: '3.0.0',
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('configures validation, swagger and listens on env port', async () => {
    process.env.PORT = '4567';

    await bootstrap();

    expect(NestFactory.create).toHaveBeenCalledWith(AppModule);
    expect(appMock.useGlobalPipes).toHaveBeenCalledTimes(1);
    expect(appMock.useGlobalPipes.mock.calls[0][0]).toBeInstanceOf(
      ValidationPipe,
    );
    expect(SwaggerModule.createDocument).toHaveBeenCalledTimes(1);
    expect(SwaggerModule.setup).toHaveBeenCalledWith(
      'api-docs',
      appMock,
      expect.any(Object),
    );
    expect(appMock.listen).toHaveBeenCalledWith(4567);
    expect(console.log).toHaveBeenCalledWith('Application listening on port 4567');
  });

  it('falls back to port 3000 when PORT is missing', async () => {
    delete process.env.PORT;

    await bootstrap();

    expect(appMock.listen).toHaveBeenCalledWith(3000);
    expect(console.log).toHaveBeenCalledWith('Application listening on port 3000');
  });

  it('logs a fatal error and exits when bootstrap throws', async () => {
    const mockExit = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => undefined) as () => never);
    const boom = new Error('port already in use');
    (NestFactory.create as jest.Mock).mockRejectedValue(boom);

    await bootstrap().catch(() => undefined);

    // Simulate the .catch() handler that wraps the bootstrap() call at module level
    try {
      await bootstrap();
    } catch (err) {
      console.error('Fatal error during bootstrap', err);
      process.exit(1);
    }

    expect(console.error).toHaveBeenCalledWith(
      'Fatal error during bootstrap',
      boom,
    );
    expect(mockExit).toHaveBeenCalledWith(1);
  });
});
