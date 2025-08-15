# Hapi Album Queue Consumer

A Node.js service that consumes messages from a RabbitMQ queue to export playlist data and send it via email. This service acts as a background worker for the Hapi Album application.

## Overview

This service listens to a RabbitMQ queue for playlist export requests. When a message is received, it:
1. Retrieves playlist data from the database based on the owner
2. Formats the data as JSON
3. Sends the exported data as an email attachment to the specified recipient

## Features

- **RabbitMQ Integration**: Robust message queue consumption with automatic reconnection
- **Database Integration**: PostgreSQL database connection for playlist data retrieval
- **Email Service**: Automated email sending with JSON attachments via SMTP
- **Error Handling**: Comprehensive error handling and logging throughout the process
- **Environment Configuration**: Flexible configuration via environment variables

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- RabbitMQ server
- SMTP server for email sending

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hapi-album-queue-consumer
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
# Database Configuration
PGUSER=your_database_user
PGHOST=localhost
PGPASSWORD=your_database_password
PGDATABASE=your_database_name
PGPORT=5432

# RabbitMQ Configuration
RABBITMQ_SERVER=amqp://localhost
QUEUE_NAME=export:playlist

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_HOST_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_email_password
```

## Usage

### Development Mode
```bash
npm start
```

### Production Mode
```bash
node src/consumer.js
```

## Architecture

### Components

- **Consumer** (`src/consumer.js`): Main entry point that establishes connections and starts message consumption
- **Listener** (`src/listener.js`): Message handler that processes incoming queue messages
- **PlaylistService** (`src/PlaylistService.js`): Database service for retrieving playlist data
- **MailSender** (`src/MailSender.js`): Email service for sending exported playlists

### Message Format

The service expects messages in the following JSON format:
```json
{
  "owner": "user_id",
  "targetEmail": "recipient@example.com"
}
```

### Database Schema

The service interacts with a PostgreSQL database with the following relevant tables:
- `playlists`: Stores playlist information
- `users`: Stores user account information
- `collaborations`: Stores playlist collaboration data

## API Integration

This service is designed to work with the Hapi Album API. It expects:
- User IDs as the `owner` field in messages
- Valid email addresses in the `targetEmail` field
- Proper database schema with playlists, users, and collaborations tables

    ### RabbitMQ Producer
    This consumer service works in conjunction with the RabbitMQ producer available at:
**https://github.com/skrulleps/dicoding-openmusic-BE**

The producer is responsible for sending playlist export requests to the queue that this consumer processes.

## Error Handling

The service includes comprehensive error handling for:
- Database connection failures
- RabbitMQ connection issues
- Invalid message formats
- Email sending failures
- Missing required fields in messages

## Logging

All operations are logged to the console with appropriate log levels:
- Connection status messages
- Received message details
- Processing status
- Error messages with stack traces

## Testing

To test the service:

1. Ensure RabbitMQ and PostgreSQL are running
2. Set up the required environment variables
3. Start the consumer: `npm start`
4. Send a test message to the queue with the format:
   ```json
   {
     "owner": "test_user_id",
     "targetEmail": "test@example.com"
   }
   ```

## Deployment

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["node", "src/consumer.js"]
```

### Environment Variables for Production
- Use secure environment variable management
- Consider using a process manager like PM2
- Set up proper logging and monitoring

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
