-- H2 schema for the member module.

CREATE TABLE `member_user` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `mobile` varchar(20) DEFAULT NULL,
  `email` varchar(50) DEFAULT NULL,
  `password` varchar(100) NOT NULL DEFAULT '',
  `status` tinyint NOT NULL DEFAULT 0,
  `register_ip` varchar(45) NOT NULL DEFAULT '',
  `register_terminal` tinyint DEFAULT NULL,
  `login_ip` varchar(45) DEFAULT '',
  `login_date` datetime DEFAULT NULL,
  `nickname` varchar(30) NOT NULL DEFAULT '',
  `introduction` varchar(500) DEFAULT NULL,
  `avatar` varchar(255) NOT NULL DEFAULT '',
  `name` varchar(30) DEFAULT NULL,
  `sex` tinyint DEFAULT NULL,
  `birthday` datetime DEFAULT NULL,
  `area_id` int DEFAULT NULL,
  `mark` varchar(255) DEFAULT NULL,
  `point` int NOT NULL DEFAULT 0,
  `tag_ids` varchar(255) DEFAULT NULL,
  `level_id` bigint DEFAULT NULL,
  `experience` int NOT NULL DEFAULT 0,
  `group_id` bigint DEFAULT NULL,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员用户';

CREATE TABLE `member_address` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `name` varchar(30) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `area_id` bigint NOT NULL,
  `detail_address` varchar(250) NOT NULL,
  `default_status` bit(1) NOT NULL DEFAULT FALSE,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员收货地址';

CREATE TABLE `member_group` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `remark` varchar(255) DEFAULT NULL,
  `status` tinyint NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员分组';

CREATE TABLE `member_tag` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员标签';

CREATE TABLE `member_level` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `level` int NOT NULL,
  `experience` int NOT NULL DEFAULT 0,
  `discount_percent` int NOT NULL,
  `icon` varchar(255) DEFAULT '',
  `background_url` varchar(255) DEFAULT '',
  `status` tinyint NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员等级';

CREATE TABLE `member_level_record` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `level_id` bigint DEFAULT NULL,
  `level` int DEFAULT NULL,
  `discount_percent` int DEFAULT NULL,
  `experience` int NOT NULL DEFAULT 0,
  `user_experience` int NOT NULL DEFAULT 0,
  `remark` varchar(255) DEFAULT NULL,
  `description` text,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员等级变更记录';

CREATE TABLE `member_experience_record` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `biz_type` int NOT NULL,
  `biz_id` varchar(255) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `experience` int NOT NULL DEFAULT 0,
  `total_experience` int NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员经验记录';

CREATE TABLE `member_point_record` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `biz_type` int NOT NULL,
  `biz_id` varchar(255) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `point` int NOT NULL DEFAULT 0,
  `total_point` int NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员积分记录';

CREATE TABLE `member_sign_in_config` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `day` int NOT NULL,
  `point` int NOT NULL DEFAULT 0,
  `experience` int NOT NULL DEFAULT 0,
  `status` tinyint NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员签到规则';

CREATE TABLE `member_sign_in_record` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `day` int NOT NULL,
  `point` int NOT NULL DEFAULT 0,
  `experience` int NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员签到记录';

CREATE TABLE `member_config` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `point_trade_deduct_enable` bit(1) NOT NULL DEFAULT FALSE,
  `point_trade_deduct_unit_price` int DEFAULT NULL,
  `point_trade_deduct_max_price` int DEFAULT NULL,
  `point_trade_give_point` int NOT NULL DEFAULT 0,
  `creator` varchar(64) DEFAULT '',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updater` varchar(64) DEFAULT '',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` bit(1) NOT NULL DEFAULT FALSE,
  `tenant_id` bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) COMMENT '会员配置';

CREATE INDEX "member_user__idx_tenant_mobile" ON `member_user` (`tenant_id`, `mobile`);
CREATE INDEX "member_user__idx_tenant_email" ON `member_user` (`tenant_id`, `email`);
CREATE INDEX "member_user__idx_level_id" ON `member_user` (`level_id`);
CREATE INDEX "member_user__idx_group_id" ON `member_user` (`group_id`);
CREATE INDEX "member_address__idx_user_id" ON `member_address` (`user_id`);
CREATE INDEX "member_level_record__idx_user_id" ON `member_level_record` (`user_id`);
CREATE INDEX "member_experience_record__idx_user_id" ON `member_experience_record` (`user_id`);
CREATE INDEX "member_point_record__idx_user_id" ON `member_point_record` (`user_id`);
CREATE INDEX "member_sign_in_record__idx_user_create_time" ON `member_sign_in_record` (`user_id`, `create_time`);
