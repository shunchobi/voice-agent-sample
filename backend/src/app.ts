import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import path from 'path'

const app = Fastify()
const PORT = Number(process.env.PORT) || 3000

// 静的ファイル配信
app.register(fastifyStatic, {
  root: path.join(__dirname, '../../frontend/dist'),
  prefix: '/'
})

app.listen({ port: PORT, host: '0.0.0.0' }, () => {
  console.log(`Server running on port ${PORT}`)
})