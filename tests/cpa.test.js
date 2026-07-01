const request = require('supertest');
const app = require('../src/app');
const cpaService = require('../src/services/cpa.service');

jest.mock('../src/services/cpa.service');

describe('POST /api/cpa-lookup', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debería devolver el CPA para una dirección válida', async () => {
    const mockCPAData = {
      provincia: "BUENOS AIRES",
      localidad: "LA PLATA",
      calle: "GALARZA",
      altura: "825",
      cpa: "B1900ABC",
      recomendaciones: ["Ingresá la dirección sin acentos ni apóstrofes."],
      notas: ["El CPA está compuesto por un código alfanumérico..."]
    };

    cpaService.lookupCPA.mockResolvedValue(mockCPAData);

    const response = await request(app)
      .post('/api/cpa-lookup')
      .send({
        provincia: "BUENOS AIRES",
        localidad: "LA PLATA",
        calle: "GALARZA",
        altura: "825"
      })
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toEqual(mockCPAData);
    expect(cpaService.lookupCPA).toHaveBeenCalledWith("BUENOS AIRES", "LA PLATA", "GALARZA", "825");
  });

  it('debería devolver un error 400 si faltan parámetros', async () => {
    const response = await request(app)
      .post('/api/cpa-lookup')
      .send({
        provincia: "BUENOS AIRES",
        localidad: "LA PLATA",
        calle: "GALARZA"
        // Falta altura
      })
      .expect('Content-Type', /json/)
      .expect(400);

    expect(response.body).toEqual({ message: 'Provincia, localidad, calle y altura son campos requeridos.' });
    expect(cpaService.lookupCPA).not.toHaveBeenCalled();
  });

  it('debería devolver un error 404 si no se encuentra el CPA', async () => {
    const error = { status: 404, message: 'No se encontró el CPA para la dirección especificada.' };
    cpaService.lookupCPA.mockRejectedValue(error);

    const response = await request(app)
      .post('/api/cpa-lookup')
      .send({
        provincia: "PROVINCIA INEXISTENTE",
        localidad: "LOCALIDAD INEXISTENTE",
        calle: "CALLE INEXISTENTE",
        altura: "123"
      })
      .expect('Content-Type', /json/)
      .expect(404);

    expect(response.body).toEqual({ message: error.message });
  });

  it('debería devolver un error 500 si el servicio de scraping falla', async () => {
    const error = { status: 500, message: 'Error al contactar el servicio de Correo Argentino para la consulta de CPA.' };
    cpaService.lookupCPA.mockRejectedValue(error);

    const response = await request(app)
      .post('/api/cpa-lookup')
      .send({
        provincia: "BUENOS AIRES",
        localidad: "LA PLATA",
        calle: "GALARZA",
        altura: "825"
      })
      .expect('Content-Type', /json/)
      .expect(500);

    expect(response.body).toEqual({ message: error.message });
  });
});
