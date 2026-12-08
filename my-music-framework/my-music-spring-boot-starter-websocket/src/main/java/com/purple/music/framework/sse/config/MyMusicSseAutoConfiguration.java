package com.purple.music.framework.sse.config;

import com.purple.music.framework.sse.core.sender.kafka.KafkaSseMessageConsumer;
import com.purple.music.framework.sse.core.sender.kafka.KafkaSseMessageSender;
import com.purple.music.framework.sse.core.sender.local.LocalSseMessageSender;
import com.purple.music.framework.sse.core.sender.rabbitmq.RabbitMQSseMessageConsumer;
import com.purple.music.framework.sse.core.sender.rabbitmq.RabbitMQSseMessageSender;
import com.purple.music.framework.sse.core.sender.redis.RedisSseMessageConsumer;
import com.purple.music.framework.sse.core.sender.redis.RedisSseMessageSender;
import com.purple.music.framework.sse.core.sender.rocketmq.RocketMQSseMessageConsumer;
import com.purple.music.framework.sse.core.sender.rocketmq.RocketMQSseMessageSender;
import com.purple.music.framework.mq.redis.config.MyMusicRedisMQConsumerAutoConfiguration;
import com.purple.music.framework.mq.redis.core.RedisMQTemplate;
import com.purple.music.framework.sse.core.controller.SseController;
import com.purple.music.framework.sse.core.session.SseEmitterSessionManager;
import com.purple.music.framework.sse.core.scheduler.SseHeartbeatScheduler;
import org.apache.rocketmq.spring.core.RocketMQTemplate;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.util.Assert;

/**
 * SSE 自动配置，默认关闭，通过 my-music.sse.enable=true 开启
 *
 * 1. 消息发送器按 my-music.sse.sender-type 创建，MQ 使用 my-music.sse.sender-xxx 配置，与 WebSocket 的发送器、消息、Consumer 相互独立
 * 2. Bean 名称统一使用 myMusicSse 前缀，与 AI 等模块自有的 SSE 生成流隔离
 *
 * @author 芋道源码
 */
@AutoConfiguration(before = MyMusicRedisMQConsumerAutoConfiguration.class) // before MyMusicRedisMQConsumerAutoConfiguration 的原因是，需要保证 RedisSseMessageConsumer 先创建，才能创建 RedisMessageListenerContainer
@ConditionalOnProperty(prefix = "my-music.sse", name = "enable", havingValue = "true")
@EnableConfigurationProperties(SseProperties.class)
public class MyMusicSseAutoConfiguration {

    @Bean
    public SseEmitterSessionManager myMusicSseEmitterSessionManager(SseProperties sseProperties) {
        return new SseEmitterSessionManager(sseProperties.getSendTimeout().toMillis());
    }

    @Bean
    public SseHeartbeatScheduler myMusicSseHeartbeatScheduler(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                            SseProperties sseProperties) {
        return new SseHeartbeatScheduler(myMusicSseEmitterSessionManager,
                sseProperties.getHeartbeatInterval().toMillis(), sseProperties.getSendTimeout().toMillis());
    }

    @Bean
    public SseController myMusicSseController(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                            SseProperties sseProperties) {
        return new SseController(myMusicSseEmitterSessionManager, sseProperties);
    }

    // ==================== Sender 相关 ====================

    @Configuration(proxyBeanMethods = false)
    @ConditionalOnProperty(prefix = "my-music.sse", name = "sender-type", havingValue = "local", matchIfMissing = true)
    public static class LocalSseMessageSenderConfiguration {

        @Bean
        public LocalSseMessageSender myMusicSseMessageSender(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                           SseProperties sseProperties) {
            return new LocalSseMessageSender(myMusicSseEmitterSessionManager,
                    sseProperties.getSendTimeout().toMillis(), sseProperties.getMaxSendFailures());
        }

    }

    @Configuration(proxyBeanMethods = false)
    @ConditionalOnProperty(prefix = "my-music.sse", name = "sender-type", havingValue = "redis")
    public static class RedisSseMessageSenderConfiguration {

        @Bean
        public RedisSseMessageSender myMusicSseMessageSender(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                           SseProperties sseProperties, RedisMQTemplate redisMQTemplate) {
            return new RedisSseMessageSender(myMusicSseEmitterSessionManager,
                    sseProperties.getSendTimeout().toMillis(), sseProperties.getMaxSendFailures(), redisMQTemplate);
        }

        @Bean
        public RedisSseMessageConsumer myMusicSseRedisMessageConsumer(RedisSseMessageSender myMusicSseMessageSender) {
            return new RedisSseMessageConsumer(myMusicSseMessageSender);
        }

    }

    @Configuration(proxyBeanMethods = false)
    @ConditionalOnProperty(prefix = "my-music.sse", name = "sender-type", havingValue = "rocketmq")
    public static class RocketMQSseMessageSenderConfiguration {

        @Bean
        public RocketMQSseMessageSender myMusicSseMessageSender(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                              SseProperties sseProperties, RocketMQTemplate rocketMQTemplate) {
            String topic = sseProperties.getSenderRocketmq().getTopic();
            Assert.hasText(topic, "my-music.sse.sender-rocketmq.topic 不能为空");
            return new RocketMQSseMessageSender(myMusicSseEmitterSessionManager,
                    sseProperties.getSendTimeout().toMillis(), sseProperties.getMaxSendFailures(), rocketMQTemplate, topic);
        }

        @Bean
        public RocketMQSseMessageConsumer myMusicSseRocketMQMessageConsumer(RocketMQSseMessageSender myMusicSseMessageSender) {
            return new RocketMQSseMessageConsumer(myMusicSseMessageSender);
        }

    }

    @Configuration(proxyBeanMethods = false)
    @ConditionalOnProperty(prefix = "my-music.sse", name = "sender-type", havingValue = "rabbitmq")
    public static class RabbitMQSseMessageSenderConfiguration {

        @Bean
        public RabbitMQSseMessageSender myMusicSseMessageSender(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                              SseProperties sseProperties, RabbitTemplate rabbitTemplate,
                                                              @Qualifier("myMusicSseTopicExchange") TopicExchange myMusicSseTopicExchange) {
            return new RabbitMQSseMessageSender(myMusicSseEmitterSessionManager,
                    sseProperties.getSendTimeout().toMillis(), sseProperties.getMaxSendFailures(), rabbitTemplate, myMusicSseTopicExchange);
        }

        @Bean
        public RabbitMQSseMessageConsumer myMusicSseRabbitMQMessageConsumer(RabbitMQSseMessageSender myMusicSseMessageSender) {
            return new RabbitMQSseMessageConsumer(myMusicSseMessageSender);
        }

        /**
         * 创建 SSE 使用的 Topic Exchange
         */
        @Bean
        public TopicExchange myMusicSseTopicExchange(SseProperties sseProperties) {
            String exchange = sseProperties.getSenderRabbitmq().getExchange();
            Assert.hasText(exchange, "my-music.sse.sender-rabbitmq.exchange 不能为空");
            return new TopicExchange(exchange,
                    true,  // durable: 是否持久化
                    false);  // exclusive: 是否排它
        }

    }

    @Configuration(proxyBeanMethods = false)
    @ConditionalOnProperty(prefix = "my-music.sse", name = "sender-type", havingValue = "kafka")
    public static class KafkaSseMessageSenderConfiguration {

        @Bean
        public KafkaSseMessageSender myMusicSseMessageSender(SseEmitterSessionManager myMusicSseEmitterSessionManager,
                                                           SseProperties sseProperties, KafkaTemplate<Object, Object> kafkaTemplate) {
            String topic = sseProperties.getSenderKafka().getTopic();
            Assert.hasText(topic, "my-music.sse.sender-kafka.topic 不能为空");
            return new KafkaSseMessageSender(myMusicSseEmitterSessionManager,
                    sseProperties.getSendTimeout().toMillis(), sseProperties.getMaxSendFailures(), kafkaTemplate, topic);
        }

        @Bean
        public KafkaSseMessageConsumer myMusicSseKafkaMessageConsumer(KafkaSseMessageSender myMusicSseMessageSender) {
            return new KafkaSseMessageConsumer(myMusicSseMessageSender);
        }

    }

}
