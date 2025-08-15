require('dotenv').config();
const amqp = require('amqplib');
const PlaylistService = require('./PlaylistService');
const MailSender = require('./MailSender');
const Listener = require('./listener');

const init = async () => {
    const playlistService = new PlaylistService();
    const mailSender = new MailSender();
    const listener = new Listener(playlistService, mailSender);

    console.log('Connecting to RabbitMQ...');
    const connection = await amqp.connect(process.env.RABBITMQ_SERVER);
    console.log('Connected to RabbitMQ successfully');
    
    const channel = await connection.createChannel();
    console.log('Channel created successfully');

    const queueName = process.env.QUEUE_NAME || 'export:playlist';
    await channel.assertQueue(queueName, {
        durable: true,
    });
    console.log(`Queue "${queueName}" asserted successfully`);

    channel.consume(queueName, listener.listen, { noAck: true });
    console.log(`Consumer is now listening for messages on queue: ${queueName}`);
}

init().catch(console.error);