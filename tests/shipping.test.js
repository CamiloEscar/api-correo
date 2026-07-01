const request = require('supertest');
const app = require('../../src/app'); // Adjust path if necessary

describe('Shipping Cost API', () => {
    it('should calculate shipping cost successfully with valid parameters', async () => {
        const res = await request(app)
            .post('/api/shipping/calculate')
            .send({
                postalCode: 'C1000',
                weight: 2.5,
                dimensions: {
                    length: 30,
                    width: 20,
                    height: 15
                }
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('cost');
        expect(typeof res.body.cost).toBe('number');
        expect(res.body.cost).toBeGreaterThan(0);
    });

    it('should return 400 if postalCode is missing', async () => {
        const res = await request(app)
            .post('/api/shipping/calculate')
            .send({
                weight: 2.5,
                dimensions: {
                    length: 30,
                    width: 20,
                    height: 15
                }
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('message', 'Missing required shipping parameters: postalCode, weight, length, width, height');
    });

    it('should return 400 if weight is missing', async () => {
        const res = await request(app)
            .post('/api/shipping/calculate')
            .send({
                postalCode: 'C1000',
                dimensions: {
                    length: 30,
                    width: 20,
                    height: 15
                }
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('message', 'Missing required shipping parameters: postalCode, weight, length, width, height');
    });

    it('should return 400 if dimensions are missing', async () => {
        const res = await request(app)
            .post('/api/shipping/calculate')
            .send({
                postalCode: 'C1000',
                weight: 2.5
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('message', 'Missing required shipping parameters: postalCode, weight, length, width, height');
    });

    it('should return 400 if dimensions are incomplete (e.g., missing length)', async () => {
        const res = await request(app)
            .post('/api/shipping/calculate')
            .send({
                postalCode: 'C1000',
                weight: 2.5,
                dimensions: {
                    width: 20,
                    height: 15
                }
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('message', 'Missing required shipping parameters: postalCode, weight, length, width, height');
    });
});
