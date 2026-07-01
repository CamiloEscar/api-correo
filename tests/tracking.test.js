const request = require('supertest');
const app = require('../src/app');
const correoService = require('../src/services/correo.service');
const redisClient = require('../src/utils/redisClient');

// Mockear el servicio de correo para no hacer llamadas reales en los tests
jest.mock('../src/services/correo.service');

// Mockear redis para que no interfiera y poder simular su comportamiento
jest.mock('../src/utils/redisClient', () => ({
    isReady: true, // Simular que Redis está listo
    get: jest.fn(),
    set: jest.fn(),
    on: jest.fn(),
    connect: jest.fn(),
    quit: jest.fn(),
}));


describe('GET /api/tracking/:codigo', () => {
  
  beforeEach(() => {
    // Limpiar todos los mocks antes de cada test
    jest.clearAllMocks();
  });

  it('debería devolver la información de tracking desde el servicio si no está en cache', async () => {
    const mockTrackingData = {
      codigo: 'VALIDO123',
      estado: 'EN PODER DEL DISTRIBUIDOR',
      ultima_actualizacion: '2024-05-20T12:00:00.000Z',
      historial: [{ fecha: '20-05-2024 09:00', evento: 'EN PODER DEL DISTRIBUIDOR' }],
    };

    // Simular cache miss
    redisClient.get.mockResolvedValue(null);
    // Simular respuesta del servicio de scraping
    correoService.getTrackingInfo.mockResolvedValue(mockTrackingData);

    const response = await request(app)
      .get('/api/tracking/VALIDO123')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toEqual(mockTrackingData);
    expect(redisClient.get).toHaveBeenCalledWith('VALIDO123');
    expect(correoService.getTrackingInfo).toHaveBeenCalledWith('VALIDO123');
    expect(redisClient.set).toHaveBeenCalled(); // Verificar que se intenta guardar en cache
  });

  it('debería devolver la información de tracking desde la cache si está disponible', async () => {
    const cachedData = {
      codigo: 'CACHED456',
      estado: 'ENTREGADO',
      ultima_actualizacion: '2024-05-21T15:00:00.000Z',
      historial: [{ fecha: '21-05-2024 12:00', evento: 'ENTREGADO' }],
    };

    // Simular cache hit
    redisClient.get.mockResolvedValue(JSON.stringify(cachedData));

    const response = await request(app)
      .get('/api/tracking/CACHED456')
      .expect('Content-Type', /json/)
      .expect(200);
    
    expect(response.body).toEqual(cachedData);
    expect(redisClient.get).toHaveBeenCalledWith('CACHED456');
    // Verificar que el servicio de scraping NO fue llamado
    expect(correoService.getTrackingInfo).not.toHaveBeenCalled();
  });


  it('debería devolver un error 404 para un código no encontrado', async () => {
    const error = { status: 404, message: 'El código de seguimiento no fue encontrado o es inválido.' };
    redisClient.get.mockResolvedValue(null); // Cache miss
    correoService.getTrackingInfo.mockRejectedValue(error);

    const response = await request(app)
      .get('/api/tracking/INVALIDO456')
      .expect('Content-Type', /json/)
      .expect(404);

    expect(response.body).toEqual({ message: error.message });
  });

  it('debería devolver un error 404 si no se provee un código', async () => {
    // En Express, una ruta como /api/tracking/ sin nada después resulta en un 404
    // porque no matchea con /api/tracking/:codigo
    await request(app)
      .get('/api/tracking/')
      .expect(404);
  });

  it('debería devolver un error 500 si el servicio de scraping falla', async () => {
    const error = { status: 500, message: 'Error interno.' };
    redisClient.get.mockResolvedValue(null); // Cache miss
    correoService.getTrackingInfo.mockRejectedValue(error);

    const response = await request(app)
      .get('/api/tracking/FALLO789')
      .expect('Content-Type', /json/)
      .expect(500);

    expect(response.body).toEqual({ message: error.message });
  });
});
