import { Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as amqp from 'amqplib';
import { INotificationService } from "../../application/ports/notification.service.interface";

export class RabbitMQNotificationService implements INotificationService, OnModuleInit, OnModuleDestroy {

  private connection: amqp.Connection;
  private channel: amqp.Channel;
  private readonly queueName = 'user_created_queue';
  private readonly logger = new Logger(RabbitMQNotificationService.name);

  async onModuleInit() {
    try {
      this.connection = await amqp.connect('amqp://guest:guest@localhost:5672');
      this.channel = await this.connection.createChannel();

      await this.channel.assertQueue(this.queueName, { durable: true });
      this.logger.log('✅ Conectado ao RabbitMQ');

      this.startConsumer();
    } catch (error) {
      this.logger.error('❌ Erro ao conectar no RabbitMQ', error);
    }
  }

  async notifyUserCreated(email: string, name: String): Promise<void> {
    const message = JSON.stringify({ email, name, date: new Date() });
    
    this.channel.sendToQueue(this.queueName, Buffer.from(message));
    this.logger.log(`📤 Mensagem enviada para fila: ${email}`);
  }

  private startConsumer() {
    this.channel.consume(this.queueName, (msg) => {
      if (msg) {
        const content = JSON.parse(msg.content.toString());
        this.logger.log(`📧 [WORKER] Enviando email de boas vindas para: ${content.name}`);
        
        this.channel.ack(msg);
      }
    });
  }

  async onModuleDestroy() {
    await this.connection?.close();
  }
}