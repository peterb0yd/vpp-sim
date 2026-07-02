import { Hono } from 'hono'

const app = new Hono()

app.get('/', async (c) => {
  // TODO: get from CSV file 
  // RETURN DATA AS JSON
  return c.json({
    message: 'VPP API',
  })
})

export default app