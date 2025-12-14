import { Hono } from 'hono';
import { boss } from './orchestrator/boss';



const app = new Hono();

app.post('/ask', async (c) => {
  const { query } = await c.req.json();
  console.log(query)
  const res = await boss(query)

  try {


    let jsonres = JSON.parse(res)
    if (jsonres.result) {
      return c.text(jsonres.result)
    }

  } catch (error) {

    return c.json(res)
  }



});

app.get('/', (c) => c.text('Jarvis Multi-Agent System is Running!'));

export default app;















