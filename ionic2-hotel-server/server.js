const express = require('express');
const app = express();
const mongoose = require('mongoose');
const logger = require('morgan');
const bodyParser = require('body-parser');
const cors = require('cors');

// Ajusta la URI si tu Mongo corre en otro host/puerto
const mongoUri = 'mongodb://127.0.0.1:27017/hotels';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('MongoDB conectado'))
  .catch(err => console.error('MongoDB error:', err));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(logger('dev'));
app.use(cors());

// Schema y modelo Room
const RoomSchema = new mongoose.Schema({
  room_number: Number,
  type: String,
  beds: Number,
  max_occupancy: Number,
  cost_per_night: Number,
  reserved: [
    {
      from: String,
      to: String
    }
  ]
});
const Room = mongoose.model('Room', RoomSchema);

// Poblado inicial (solo si está vacío)
async function seedIfEmpty() {
  const count = await Room.countDocuments();
  if (count === 0) {
    console.log('Generando datos de prueba...');
    const types = ['standard','villa','penthouse','studio'];
    for (let i = 0; i < 150; i++) {
      const r = new Room({
        room_number: i + 1,
        type: types[Math.floor(Math.random()*types.length)],
        beds: Math.floor(Math.random()*5)+1,
        max_occupancy: Math.floor(Math.random()*7)+1,
        cost_per_night: Math.floor(Math.random()*450)+50,
        reserved: [
          { from: '1970-01-01', to: '1970-01-02' },
          { from: '2017-04-18', to: '2017-04-23' }
        ]
      });
      await r.save();
    }
    console.log('Datos de prueba creados.');
  } else {
    console.log('Colección de rooms ya tiene documentos:', count);
  }
}
seedIfEmpty().catch(console.error);

// Rutas API

// Buscar habitaciones: recibe { roomType, beds, guests, priceRange{lower,upper}, from, to }
app.post('/api/rooms', async (req, res) => {
  try {
    const body = req.body;
    const from = (body.from || '').substring(0,10);
    const to = (body.to || '').substring(0,10);

    const query = {
      type: body.roomType || { $exists: true },
      beds: body.beds || { $exists: true },
      max_occupancy: { $gte: (body.guests || 1) },
      cost_per_night: { $gte: (body.priceRange?.lower || 0), $lte: (body.priceRange?.upper || 99999) },
      $nor: [
        {
          reserved: {
            $elemMatch: {
              from: { $lt: to },
              to: { $gt: from }
            }
          }
        }
      ]
    };

    if (body.roomType === undefined) delete query.type;
    if (body.beds === undefined) delete query.beds;

    const rooms = await Room.find(query).limit(200).exec();
    res.json(rooms);
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
});

// Reserva: recibe { _id, from, to }
app.post('/api/rooms/reserve', async (req, res) => {
  try {
    const { _id, from, to } = req.body;
    const room = await Room.findByIdAndUpdate(
      _id,
      { $push: { reserved: { from: (from||'').substring(0,10), to: (to||'').substring(0,10) } } },
      { new: true }
    );
    res.json(room);
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
});

// Levantar servidor
const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Server escuchando en puerto ${port}`));
