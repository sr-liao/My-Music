package com.purple.music.framework.banner.core;

import cn.hutool.core.thread.ThreadUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.util.ClassUtils;

import java.util.concurrent.TimeUnit;

/**
 * 项目启动成功后，提供文档相关的地址
 *
 * @author 芋道源码
 */
@Slf4j
public class BannerApplicationRunner implements ApplicationRunner {

    @Override
    public void run(ApplicationArguments args) {
        ThreadUtil.execute(() -> {
            ThreadUtil.sleep(1, TimeUnit.SECONDS); // 延迟 1 秒，保证输出到结尾
            log.info("\n----------------------------------------------------------\n\t" +
                            "项目启动成功！\n\t" +
                            "接口文档: \t{} \n\t" +
                            "开发文档: \t{} \n\t" +
                            "视频教程: \t{} \n" +
                            "----------------------------------------------------------",
                    "https://doc.iocoder.cn/api-doc/",
                    "https://doc.iocoder.cn",
                    "https://t.zsxq.com/02Yf6M7Qn");

            // 工作流
            if (isNotPresent("com.purple.music.module.bpm.framework.flowable.config.BpmFlowableConfiguration")) {
                System.out.println("[工作流模块 my-music-module-bpm - 已禁用][参考 https://doc.iocoder.cn/bpm/ 开启]");
            }
            // 支付平台
            if (isNotPresent("com.purple.music.module.pay.framework.pay.config.PayConfiguration")) {
                System.out.println("[支付系统 my-music-module-pay - 已禁用][参考 https://doc.iocoder.cn/pay/build/ 开启]");
            }
            // 数据报表
            if (isNotPresent("com.purple.music.module.report.framework.security.config.SecurityConfiguration")) {
                System.out.println("[报表模块 my-music-module-report - 已禁用][参考 https://doc.iocoder.cn/report/ 开启]");
            }
            // 微信公众号
            if (isNotPresent("com.purple.music.module.mp.framework.mp.config.MpConfiguration")) {
                System.out.println("[微信公众号 my-music-module-mp - 已禁用][参考 https://doc.iocoder.cn/mp/build/ 开启]");
            }
            // 商城系统
            if (isNotPresent("com.purple.music.module.trade.framework.web.config.TradeWebConfiguration")) {
                System.out.println("[商城系统 my-music-module-mall - 已禁用][参考 https://doc.iocoder.cn/mall/build/ 开启]");
            }
            // ERP 系统
            if (isNotPresent("com.purple.music.module.erp.framework.web.config.ErpWebConfiguration")) {
                System.out.println("[ERP 系统 my-music-module-erp - 已禁用][参考 https://doc.iocoder.cn/erp/build/ 开启]");
            }
            // WMS 仓库管理系统
            if (isNotPresent("com.purple.music.module.wms.framework.web.config.WmsWebConfiguration")) {
                System.out.println("[WMS 仓库管理系统 my-music-module-wms - 已禁用][参考 https://doc.iocoder.cn/wms/build/ 开启]");
            }
            // CRM 系统
            if (isNotPresent("com.purple.music.module.crm.framework.web.config.CrmWebConfiguration")) {
                System.out.println("[CRM 系统 my-music-module-crm - 已禁用][参考 https://doc.iocoder.cn/crm/build/ 开启]");
            }
            // MES 系统
            if (isNotPresent("com.purple.music.module.mes.framework.web.config.MesWebConfiguration")) {
                System.out.println("[MES 系统 my-music-module-mes - 已禁用][参考 https://doc.iocoder.cn/mes/build/ 开启]");
            }
            // HRM 人力资源管理系统
            if (isNotPresent("com.purple.music.module.hrm.framework.web.config.HrmWebConfiguration")) {
                System.out.println("[HRM 人力资源管理系统 my-music-module-hrm - 已禁用][参考 https://doc.iocoder.cn/hrm/build/ 开启]");
            }
            // FMS 财务管理系统
            if (isNotPresent("com.purple.music.module.fms.framework.web.config.FmsWebConfiguration")) {
                System.out.println("[FMS 财务管理系统 my-music-module-fms - 已禁用][参考 https://doc.iocoder.cn/fms/build/ 开启]");
            }
            // PMS 系统
            if (isNotPresent("com.purple.music.module.pms.framework.web.config.PmsWebConfiguration")) {
                System.out.println("[PMS 项目管理系统 my-music-module-pms - 已禁用][参考 https://doc.iocoder.cn/pms/build/ 开启]");
            }
            // OA 办公自动化
            if (isNotPresent("com.purple.music.module.oa.framework.config.OaProperties")) {
                System.out.println("[OA 协同办公 my-music-module-oa - 已禁用][参考 https://doc.iocoder.cn/oa/build/ 开启]");
            }
            // AI 大模型
            if (isNotPresent("com.purple.music.module.ai1.framework.web.config.AiWebConfiguration")) {
                System.out.println("[AI Agent 平台（SpringAI） my-music-module-ai1-springai - 已禁用][参考 https://doc.iocoder.cn/ai/build/ 开启]");
            }
            // IoT 物联网
            if (isNotPresent("com.purple.music.module.iot.framework.web.config.IotWebConfiguration")) {
                System.out.println("[IoT 物联网 my-music-module-iot - 已禁用][参考 https://doc.iocoder.cn/iot/build/ 开启]");
            }
            // IM 即时通讯
            if (isNotPresent("com.purple.music.module.im.framework.web.config.ImWebConfiguration")) {
                System.out.println("[IM 即时通讯 my-music-module-im - 已禁用][参考 https://doc.iocoder.cn/im/build/ 开启]");
            }
        });
    }

    private static boolean isNotPresent(String className) {
        return !ClassUtils.isPresent(className, ClassUtils.getDefaultClassLoader());
    }

}
